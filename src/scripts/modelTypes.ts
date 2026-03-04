import type {RangeInfoListItem} from "./useCanvasTools.ts";

/**
 * 模型字段
 */
export interface ModelField {
    fieldName: string;
    field: string;
    minSub: string
    subName: string;
    direction: string;
    offset: number;
    maxOffset: number;
    fieldType: string;
    rangeInfo: RangeInfoListItem;
}
