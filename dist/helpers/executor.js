const defaultCollection = "__default__";
/**
 * A simple executor for queuing and executing asynchronous operations sequentially.
 */
export class Executor {
    queue = [];
    head = 0;
    isExecuting = false;
    onDrain;
    /**
     * Add an asynchronous operation to the execution queue.
     */
    async addOp(func, query) {
        return await new Promise((resolve, reject) => {
            this.queue.push({
                func,
                query,
                resolve,
                reject,
            });
            this.execute();
        });
    }
    /**
     * Execute the queued asynchronous operations sequentially.
     */
    async execute() {
        if (this.isExecuting)
            return;
        this.isExecuting = true;
        while (this.head < this.queue.length) {
            const q = this.queue[this.head++];
            await q.func(q.query).then(q.resolve).catch(q.reject);
        }
        this.queue.length = 0;
        this.head = 0;
        this.isExecuting = false;
        this.onDrain?.();
    }
}
/**
 * A smart executor for queuing and executing asynchronous operations with a TTL.
 */
export class SmartExecutor {
    ttl;
    aware;
    collections = new Map();
    constructor(ttl = 5 * 60 * 1000, aware = true) {
        this.ttl = ttl;
        this.aware = aware;
    }
    async addOp(func, query, collection) {
        const key = this.aware
            ? (collection ?? defaultCollection)
            : defaultCollection;
        let entry = this.collections.get(key);
        if (!entry) {
            const executor = new Executor();
            const newEntry = {
                executor,
                interval: null,
            };
            executor.onDrain = () => {
                if (this.collections.get(key) !== newEntry)
                    return;
                if (newEntry.interval)
                    clearTimeout(newEntry.interval);
                newEntry.interval = this.scheduleCleanup(key, newEntry);
            };
            this.collections.set(key, newEntry);
            entry = newEntry;
        }
        return entry.executor.addOp(func, query);
    }
    scheduleCleanup(key, entry) {
        const interval = setTimeout(() => {
            const current = this.collections.get(key);
            if (!current || current !== entry)
                return;
            if (current.executor.isExecuting) {
                current.interval = this.scheduleCleanup(key, current);
            }
            else {
                this.collections.delete(key);
            }
        }, this.ttl);
        if (typeof interval === "object" && "unref" in interval)
            interval.unref();
        return interval;
    }
}
