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


/**
 * 物品表格
 */
export interface ThingsTableItem {
    /**
     * 类型名称
     */
    typeName: string;

    /**
     * 计划数
     */
    planNumber: number | string;

    /**
     * 实际数
     */
    actualNumber: number | string;

    /**
     * 序列号
     */
    serialNumber: string | number;

    /**
     * 库位
     */
    warehouseLocation: string;
}

/**
 * 识别结果项
 */
export interface DetectResultItem {
    center_x: number;
    center_y: number;
    cls_name: string;
    conf: number;
    height: number;
    type: number;
    width: number;
}