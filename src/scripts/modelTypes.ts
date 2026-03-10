import type {RangeInfoListItem} from "./useCanvasTools.ts";
import type {MinSub, Direction, FieldType} from "./dictionary.ts";

/**
 * 模型字段
 * @props
 * - fieldName 字段名
 * - field 字段编码
 * - minSub 主子表
 * - subName 子表名
 * - direction 方向
 * - offset 偏移量
 * - maxOffset 最大偏移量
 * - fieldType 字段类型
 * - rangeInfo 区域类型
 */
export interface ModelField {
    fieldName: string;
    field: string;
    minSub: MinSub
    subName: string;
    direction: Direction;
    offset: number;
    maxOffset: number;
    fieldType: FieldType;
    rangeInfo: RangeInfoListItem;
}
