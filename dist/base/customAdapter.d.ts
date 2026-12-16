import { Data } from "../types/data.js";
import { VQueryT } from "../types/query.js";
import { AdapterBase } from "./adapter.js";
import { CustomFileCpu } from "./customFileCpu.js";
export declare abstract class CustomAdapterBase extends AdapterBase {
    fileCpu: CustomFileCpu;
    /**
     * Add a new entry to the specified database.
     */
    add(query: VQueryT.Add): Promise<import("../types/utils.js").FieldsOf<import("../types/utils.js").WithId<Data>>>;
    /**
     * Add multiple entries to the specified database in a single write.
     */
    bulkAdd(query: VQueryT.BulkAdd): Promise<import("../types/utils.js").FieldsOf<import("../types/utils.js").WithId<Data>>[]>;
    /**
     * Find entries in the specified database based on search criteria.
     */
    find(query: VQueryT.Find): Promise<Data[]>;
    /**
     * Find the first matching entry in the specified database based on search criteria.
     */
    findOne(query: VQueryT.FindOne): Promise<Data>;
    /**
     * Update entries in the specified database based on search criteria and an updater function or object.
     */
    update(query: VQueryT.Update): Promise<import("../types/data.js").DataInternal[]>;
    /**
     * Update the first matching entry in the specified database based on search criteria and an updater function or object.
     */
    updateOne(query: VQueryT.Update): Promise<import("../types/data.js").DataInternal | null>;
    /**
     * Remove entries from the specified database based on search criteria.
     */
    remove(query: VQueryT.Remove): Promise<import("../types/data.js").DataInternal[]>;
    /**
     * Remove the first matching entry from the specified database based on search criteria.
     */
    removeOne(query: VQueryT.Remove): Promise<import("../types/data.js").DataInternal | null>;
}
