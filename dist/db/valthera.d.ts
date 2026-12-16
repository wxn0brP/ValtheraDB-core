import { VEE } from "@wxn0brp/event-emitter";
import { AdapterBase } from "../base/adapter.js";
import { Collection } from "../helpers/collection.js";
import { ExecutorInterface } from "../helpers/executor.js";
import { ResultPromise } from "../helpers/resultPromise.js";
import { AdapterCapabilities } from "../types/adapter.js";
import { Data } from "../types/data.js";
import { IndexOpts } from "../types/indexes.js";
import { DbOpts } from "../types/options.js";
import { ValtheraPlugin } from "../types/plugin.js";
import { VQuery, VQueryT } from "../types/query.js";
import { TransactionHandle } from "../types/transaction.js";
import { ValtheraCompatible } from "../types/valthera.js";
import { type DbOp } from "../utils/opKind.js";
import { Transaction } from "./transaction.js";
/**
 * Represents a database management class for performing CRUD operations.
 * @class
 */
export declare class ValtheraClass implements ValtheraCompatible {
    options: DbOpts;
    adapter: AdapterBase;
    executor: ExecutorInterface;
    emitter: VEE<{
        [K in DbOp]: (query: VQuery, result: Awaited<ReturnType<ValtheraClass[K]>>, collection?: string) => void;
    } & {
        "*": (name: DbOp, query: VQuery, result: any, collection?: string) => void;
    }>;
    version: string;
    _plugins: ValtheraPlugin[];
    _collections: Map<string, Collection<any>>;
    plugin(p: ValtheraPlugin, collections?: string[] | string): () => void;
    constructor(options: DbOpts);
    init(...args: any[]): Promise<any>;
    close(...args: any[]): Promise<any>;
    private _invoke;
    execute<T>(name: DbOp, query: VQuery<any> | string, txHandle?: TransactionHandle): Promise<T>;
    /**
     * Create a new instance of a Collection class.
     */
    c<T = Data>(collection: string): Collection<T>;
    /**
     * Get the names of all available databases.
     */
    getCollections(): Promise<string[]>;
    /**
     * Check and create the specified collection if it doesn't exist.
     */
    ensureCollection(collection: string | VQueryT.Collection): Promise<boolean>;
    /**
     * Check if a collection exists.
     */
    issetCollection(collection: string | VQueryT.Collection): Promise<boolean>;
    /**
     * Add data to a database.
     */
    add<T = Data>(query: VQueryT.Add<T>): Promise<T>;
    bulkAdd<T = Data>(query: VQueryT.BulkAdd<T>): Promise<T[]>;
    /**
     * Find data in a database.
     */
    find<T = Data>(query: VQueryT.Find<T>): Promise<T[]>;
    /**
     * Find one data entry in a database.
     */
    findOne<T = Data>(query: VQueryT.FindOne<T>): Promise<T | null>;
    /**
     * Update data in a database.
     */
    update<T = Data>(query: VQueryT.Update<T>): Promise<T[]>;
    /**
     * Update one data entry in a database.
     */
    updateOne<T = Data>(query: VQueryT.Update<T>): Promise<T | null>;
    /**
     * Remove data from a database.
     */
    remove<T = Data>(query: VQueryT.Remove<T>): Promise<T[]>;
    /**
     * Remove one data entry from a database.
     */
    removeOne<T = Data>(query: VQueryT.Remove<T>): Promise<T | null>;
    /**
     * Asynchronously updates one entry in a database or adds a new one if it doesn't exist.
     */
    updateOneOrAdd<T = Data>(query: VQueryT.UpdateOneOrAdd<T>): ResultPromise<VQueryT.UpdateOneOrAddResult<T>>;
    /**
     * Asynchronously removes one entry in a database or adds a new one if it doesn't exist. Usage e.g. for toggling a flag.
     */
    toggleOne<T = Data>(query: VQueryT.ToggleOne<T>): ResultPromise<VQueryT.ToggleOneResult<T>>;
    /**
     * Removes a database collection from the database.
     */
    removeCollection(target: string | VQueryT.Collection): Promise<boolean>;
    /**
     * Create an index on a collection.
     */
    createIndex(collection: string, fields: string[], opts?: IndexOpts): Promise<void>;
    /**
     * Remove an index from a collection. Adapter-dependent.
     */
    removeIndex(collection: string, fields: string[]): Promise<void>;
    count(query: VQueryT.Count): Promise<number>;
    /**
     * Describe what the underlying adapter supports.
     */
    capabilities(): Promise<AdapterCapabilities>;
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
    transaction<T>(collections: string[], fn: (tx: Transaction) => Promise<T>): Promise<T>;
}
