/**
 * 字典
 * @version 1.0.0
 */


/**
 * 主子表
 */
export enum MinSub {
    min = "1",
    sub = "2",
}

/**
 * 主子表 文本映射
 */
export const MinSubMap = {
    [MinSub.min]: "主表",
    [MinSub.sub]: "子表"
}

/**
 * 方向
 */
export enum Direction {
    no = "1",
    up = "2",
    down = "3",
    left = "4",
    right = "5",
}

/**
 * 方向 文本映射
 */
export const DirectionMap = {
    [Direction.no]: "无",
    [Direction.up]: "上",
    [Direction.down]: "下",
    [Direction.left]: "左",
    [Direction.right]: "右"
}

/*
 * 字段类型
 */
export enum FieldType {
    txm = "1",
    ewm = "2",
    text = "3",
    number = "4",
    switch = "5",
    radio = "6",
    checkbox = "7",
    image = "8"
}

/**
 * 字段类型 文本映射
 */
export const FieldTypeMap = {
    [FieldType.txm]: "条形码",
    [FieldType.ewm]: "二维码",
    [FieldType.text]: "文本",
    [FieldType.number]: "数值",
    [FieldType.switch]: "开关",
    [FieldType.radio]: "单选",
    [FieldType.checkbox]: "多选",
    [FieldType.image]: "图片"
}

/**
 * 将字典转为列表
 * @param dictionary
 * @param map
 */
export function dictionaryToList(dictionary: object, map: any): object[] {
    let result: any[];
    result = [];
    Object.entries(dictionary).forEach(([key, value]) => {
        result.push({
            key,
            value,
            label: map[value]
        })
    })
    return result
}
