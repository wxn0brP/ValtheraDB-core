import { Id } from "../types/Id";
export declare function getIdData(): {
    usedIds: Map<string, number>;
    lastId: Id | undefined;
    lastTimeStr: string;
    lastCounter: number;
    recentIdsTimestamps: number[];
    startIndex: number;
    lastGeneratedMs: number;
    lastRandomValue: number;
};
export type IdData = ReturnType<typeof getIdData>;
export declare function genId(parts?: number[] | null, idData?: {
    usedIds: Map<string, number>;
    lastId: Id | undefined;
    lastTimeStr: string;
    lastCounter: number;
    recentIdsTimestamps: number[];
    startIndex: number;
    lastGeneratedMs: number;
    lastRandomValue: number;
}): Id;
