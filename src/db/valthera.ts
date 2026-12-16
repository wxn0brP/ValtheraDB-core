import { VEE } from "@wxn0brp/event-emitter";
import { AdapterBase } from "../base/adapter";
import * as errors from "../errors";
import { Collection, resolveCollection } from "../helpers/collection";
import { ExecutorInterface, SmartExecutor } from "../helpers/executor";
import { genId } from "../helpers/idGen";
import { ResultPromise } from "../helpers/resultPromise";
import * as queryDefaults from "../helpers/queryDefaults";
import { rewriteOp } from "../helpers/rewriteOp";
import { AdapterCapabilities } from "../types/adapter";
import { Data } from "../types/data";
import { IndexDefinition, IndexOpts } from "../types/indexes";
import { DbOpts } from "../types/options";
import { PluginContext, ValtheraPlugin } from "../types/plugin";
import { VQuery, VQueryT } from "../types/query";
import { TransactionHandle } from "../types/transaction";
import { ValtheraCompatible } from "../types/valthera";
import { getOpKind, isKnownOp, type DbOp } from "../utils/opKind";
import { validateQuery } from "../utils/validateQuery";
import { version } from "../version";
import { Transaction } from "./transaction";

/**
 * Represents a database management class for performing CRUD operations.
 * @class
 */
export class ValtheraClass implements ValtheraCompatible {
	adapter: AdapterBase;
	executor: ExecutorInterface;
	emitter: VEE<
		{
			[K in DbOp]: (
				query: VQuery,
				result: Awaited<ReturnType<ValtheraClass[K]>>,
				collection?: string,
			) => void;
		} & {
			"*": (
				name: DbOp,
				query: VQuery,
				result: any,
				collection?: string,
			) => void;
		}
	> = new VEE();
	version = version;

	_plugins: ValtheraPlugin[] = [];
	_collections: Map<string, Collection<any>> = new Map();

	plugin(p: ValtheraPlugin, collections?: string[] | string) {
		if (collections) {
			p.collections = Array.isArray(collections)
				? collections
				: [
						collections,
					];
		}
		p.init?.(this);
		this._plugins.push(p);
		return () => {
			const i = this._plugins.indexOf(p);
			if (i !== -1) this._plugins.splice(i, 1);
		};
	}

	constructor(public options: DbOpts) {
		this.executor = options.executor || new SmartExecutor(undefined, false);

		options.executorAware ??= true;
		options.validateQueries ??= true;

		if (typeof options.adapter !== "function") {
			this.adapter = options.adapter as AdapterBase;
			if (options.adapterOpts) {
				this.adapter.adapterOpts = options.adapterOpts;
			}
		}
	}

	async init(...args: any[]) {
		if (this.adapter?._inited) return;

		const self = this;
		const failInit = (err: unknown): never => {
			if (errors.isValtheraError(err)) throw err;
			throw new errors.AdapterInitError(err, {
				adapter: self.adapter?.version,
			});
		};

		return await this.executor.addOp(async () => {
			if (self.adapter?._inited) return;

			if (typeof self.options.adapter === "function") {
				try {
					self.adapter = await (self.options.adapter as any)();
				} catch (err) {
					failInit(err);
				}
			}

			// if the executor is not set, and the adapter wants a smart executor
			if (
				!self.options.executor &&
				self.options.executorAware &&
				self.adapter.smartExecutor &&
				self.executor instanceof SmartExecutor
			)
				self.executor.aware = true;

			if (self.options.adapterOpts) {
				self.adapter.adapterOpts = {
					...self.adapter.adapterOpts,
					...self.options.adapterOpts,
				};
			}

			try {
				await self.adapter.init(...args);
			} catch (err) {
				failInit(err);
			}

			self.adapter._inited = true;
		});
	}

	async close(...args: any[]) {
		if (!this.adapter?._inited) return;
		const self = this;
		return await this.executor.addOp(async () => {
			if (!self.adapter?._inited) return;
			try {
				await self.adapter.close(...args);
			} catch (err) {
				if (errors.isValtheraError(err)) throw err;
				throw new errors.AdapterCloseError(err, {
					adapter: self.adapter?.version,
				});
			}
			self.adapter._inited = false;
		});
	}

	private async _invoke(
		name: DbOp,
		query: VQuery<any> | string,
		txHandle?: TransactionHandle,
	) {
		if (!isKnownOp(name))
			throw new errors.QueryValidationError(
				`Unknown operation "${String(name)}"`,
				{
					op: name,
				},
			);

		if (this.options.validateQueries) validateQuery(query, name);

		const method = (this.adapter as any)[name];
		try {
			if (txHandle) return await method.call(this.adapter, query, txHandle);

			return await this.executor.addOp(
				method.bind(this.adapter),
				query,
				typeof query === "string" ? query : query.collection,
			);
		} catch (err) {
			throw errors.wrapAdapterError(err, {
				op: name,
				collection: typeof query === "string" ? query : query?.collection,
				adapter: this.adapter?.version,
			});
		}
	}

	async execute<T>(
		name: DbOp,
		query: VQuery<any> | string,
		txHandle?: TransactionHandle,
	) {
		if (!this.adapter?._inited) await this.init();

		const collection =
			typeof query === "string" ? query : (query?.collection as string);

		if (!collection && name !== "getCollections")
			throw new errors.QueryValidationError(
				`Missing "collection" for operation "${String(name)}"`,
				{
					op: name,
				},
			);

		if (txHandle && query && typeof query === "object")
			query.transaction = txHandle;

		let result: any;
		let emittedOp: DbOp = name;
		let emittedQuery = query;

		if (this._plugins.length === 0) {
			result = await this._invoke(name, query, txHandle);
		} else {
			const plugins = this._plugins.filter(
				p => !p.collections || p.collections.includes(collection),
			);
			let idx = 0;

			const ctx: PluginContext = {
				op: name as string,
				kind: getOpKind(name as string),
				collection,
				query,
				next: async () => {
					if (idx < plugins.length) return plugins[idx++].execute(ctx);
					if (txHandle && ctx.query && typeof ctx.query === "object")
						ctx.query.transaction = txHandle;

					return this._invoke(ctx.op as DbOp, ctx.query, txHandle);
				},
				setOp(op: string, q?: any) {
					rewriteOp(ctx, op, q);
				},
				setQuery(q: any) {
					rewriteOp(ctx, ctx.op, q);
				},
			};

			result = await ctx.next();
			emittedOp = ctx.op as DbOp;
			emittedQuery = ctx.query;
		}

		const emittedCollection =
			typeof emittedQuery === "string"
				? emittedQuery
				: emittedQuery?.collection;
		this.emitter.emit(emittedOp, emittedQuery, result, emittedCollection);
		return result as T;
	}

	/**
	 * Create a new instance of a Collection class.
	 */
	c<T = Data>(collection: string): Collection<T> {
		if (this._collections.has(collection))
			return this._collections.get(collection)!;
		const col = new Collection<T>(this, collection);
		this._collections.set(collection, col);
		return col;
	}

	/**
	 * Get the names of all available databases.
	 */
	async getCollections() {
		return await this.execute<string[]>("getCollections", {});
	}

	/**
	 * Check and create the specified collection if it doesn't exist.
	 */
	async ensureCollection(collection: string | VQueryT.Collection) {
		return await this.execute<boolean>(
			"ensureCollection",
			resolveCollection(collection),
		);
	}

	/**
	 * Check if a collection exists.
	 */
	async issetCollection(collection: string | VQueryT.Collection) {
		return await this.execute<boolean>(
			"issetCollection",
			resolveCollection(collection),
		);
	}

	/**
	 * Add data to a database.
	 */
	add<T = Data>(query: VQueryT.Add<T>) {
		queryDefaults.applyAddDefaults(query);
		return this.execute<T>("add", query);
	}

	bulkAdd<T = Data>(query: VQueryT.BulkAdd<T>) {
		queryDefaults.applyBulkAddDefaults(query);
		return this.execute<T[]>("bulkAdd", query);
	}

	/**
	 * Find data in a database.
	 */
	find<T = Data>(query: VQueryT.Find<T>) {
		queryDefaults.applyFindDefaults(query);
		return this.execute<T[]>("find", query);
	}

	/**
	 * Find one data entry in a database.
	 */
	findOne<T = Data>(query: VQueryT.FindOne<T>) {
		queryDefaults.applyFindOneDefaults(query);
		return this.execute<T | null>("findOne", query);
	}

	/**
	 * Update data in a database.
	 */
	update<T = Data>(query: VQueryT.Update<T>) {
		queryDefaults.applyUpdateDefaults(query);
		return this.execute<T[]>("update", query);
	}

	/**
	 * Update one data entry in a database.
	 */
	updateOne<T = Data>(query: VQueryT.Update<T>) {
		queryDefaults.applyUpdateDefaults(query);
		return this.execute<T | null>("updateOne", query);
	}

	/**
	 * Remove data from a database.
	 */
	remove<T = Data>(query: VQueryT.Remove<T>) {
		queryDefaults.applyRemoveDefaults(query);
		return this.execute<T[]>("remove", query);
	}

	/**
	 * Remove one data entry from a database.
	 */
	removeOne<T = Data>(query: VQueryT.Remove<T>) {
		queryDefaults.applyRemoveDefaults(query);
		return this.execute<T | null>("removeOne", query);
	}

	/**
	 * Asynchronously updates one entry in a database or adds a new one if it doesn't exist.
	 */
	updateOneOrAdd<T = Data>(query: VQueryT.UpdateOneOrAdd<T>) {
		queryDefaults.applyUpdateOneOrAddDefaults(query);
		return ResultPromise.wrap(
			this.execute<VQueryT.UpdateOneOrAddResult<T>>("updateOneOrAdd", query),
		);
	}

	/**
	 * Asynchronously removes one entry in a database or adds a new one if it doesn't exist. Usage e.g. for toggling a flag.
	 */
	toggleOne<T = Data>(query: VQueryT.ToggleOne<T>) {
		queryDefaults.applyToggleOneDefaults(query);
		return ResultPromise.wrap(
			this.execute<VQueryT.ToggleOneResult<T>>("toggleOne", query),
		);
	}

	/**
	 * Removes a database collection from the database.
	 */
	removeCollection(target: string | VQueryT.Collection) {
		const collection = resolveCollection(target);
		this._collections.delete(collection);
		return this.execute<boolean>("removeCollection", collection);
	}

	/**
	 * Create an index on a collection.
	 */
	async createIndex(collection: string, fields: string[], opts?: IndexOpts) {
		const index: IndexDefinition = {
			collection,
			fields,
			opts,
		};
		await this.execute("createIndex", {
			collection,
			index,
		});
	}

	/**
	 * Remove an index from a collection. Adapter-dependent.
	 */
	async removeIndex(collection: string, fields: string[]) {
		const index: IndexDefinition = {
			collection,
			fields,
		};
		await this.execute("removeIndex", {
			collection,
			index,
		});
	}

	count(query: VQueryT.Count) {
		queryDefaults.applyCountDefaults(query);
		return this.execute<number>("count", query);
	}

	/**
	 * Describe what the underlying adapter supports.
	 */
	async capabilities(): Promise<AdapterCapabilities> {
		await this.init();
		return {
			...this.adapter.capabilities,
		};
	}

	/**
	 * @experimental
	 *
	 * Executes operations within a transaction. Automatically rolls back on error.
	 *
	 * Receives a transaction-scoped object (`tx`) whose operations are executed
	 * within the transaction context.
	 *
	 * This feature is highly experimental and may change or be removed at any time.
	 *
	 * - Transaction support depends on the adapter implementation.
	 * - Collections must be declared upfront to ensure proper locking.
	 * - Operations invoked via the original `db` reference are NOT part of the transaction.
	 */
	async transaction<T>(
		collections: string[],
		fn: (tx: Transaction) => Promise<T>,
	): Promise<T> {
		if (!this.adapter?._inited) await this.init();

		const releases: Array<() => void> = [];

		const keys: Array<string | undefined> =
			this.executor instanceof SmartExecutor && this.executor.aware
				? [
						...new Set(collections),
					]
				: [
						undefined,
					];
		if (!keys.length) keys.push(undefined);

		const acquire = (collection?: string) =>
			new Promise<void>((resolve, reject) =>
				this.executor
					.addOp(
						async () => {
							resolve();
							await new Promise<void>(release => releases.push(release));
						},
						undefined,
						collection,
					)
					.catch(reject),
			);

		try {
			await Promise.all(keys.map(acquire));

			let handle: TransactionHandle;
			try {
				handle = await this.adapter.beginTransaction(genId(), collections);
			} catch (err) {
				throw errors.wrapAdapterError(err, {
					op: "beginTransaction",
					adapter: this.adapter?.version,
				});
			}
			const tx = new Transaction(handle, this);

			try {
				const result = await fn(tx);
				await tx.commit();
				return result;
			} catch (err) {
				try {
					await tx.rollback();
				} catch (rollbackErr) {
					throw new errors.TransactionError(
						"Transaction failed and rollback failed",
						{
							code: errors.ErrorCodes.TRANSACTION_ROLLBACK_FAILED,
							cause: new AggregateError(
								[
									err,
									rollbackErr,
								],
								"Transaction failed and rollback failed",
							),
							context: {
								collections,
							},
						},
					);
				}
				throw err;
			}
		} finally {
			releases.forEach(release => release());
		}
	}
}
