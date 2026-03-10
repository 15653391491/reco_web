import {type Ref, ref} from "vue";
import {type RangeInfoListItem, type StyleInfo} from "@/scripts/useCanvasTools.ts";
import {useTools} from "@/scripts/useTools.ts";
import type {ModelField} from "@/scripts/modelTypes.ts";
import {Direction} from "@/scripts/dictionary.ts";
import {MinSub} from "../../../scripts/dictionary.ts";

/**
 * 子表相关组件
 */
export function useSubRangeExtends(drawRangeCallback: Function) {
    // 偏移指示框
    const offsetRangeList: Ref<OffsetRange[]> = ref<OffsetRange[]>([])
    // 创建id工具
    const {generateId} = useTools()

    /**
     * 偏移指示框
     */
    interface OffsetRange {
        maxOffsetRange: RangeInfoListItem,
        offsetRange: RangeInfoListItem,
        id: string,
        source_id: string,
    }

    /**
     * 绘制最大偏移量指示框
     * @param rangeInfo
     * @param callback
     */
    function drawMaxOffsetRange(rangeInfo: RangeInfoListItem, callback: Function) {
        const currMaxOffsetRange: RangeInfoListItem = {
            x: rangeInfo.x - 2,
            y: rangeInfo.y - 2,
            width: rangeInfo.width + 4,
            height: rangeInfo.height + 4,
            id: rangeInfo.id
        }
        const rangeStyle: StyleInfo = {
            strokeStyle: "rgba(243,224,10,0.95)",
            fillStyle: "rgba(69,243,10,0)",
            lineDash: true,
            lineDashOption: [5, 5]
        }
        callback(currMaxOffsetRange, rangeStyle)
    }

    /**
     * 绘制普通偏移指示框
     * @param rangeInfo
     * @param callback
     */
    function drawOffsetRange(rangeInfo: RangeInfoListItem, callback: Function) {
        const rangeStyle: StyleInfo = {
            strokeStyle: "rgb(56,251,42)",
            fillStyle: "rgba(56,251,42,0.31)",
            lineDash: true,
            lineDashOption: [10, 5]
        }
        callback(rangeInfo, rangeStyle)
    }


    /**
     * 生成竖向区域标识
     * @param modelField
     */
    function makeDownOffsetRange(modelField: ModelField) {
        const maxX: number = modelField.rangeInfo.x
        const maxY: number = modelField.rangeInfo.y
        const maxWidth: number = modelField.rangeInfo.width
        const maxHeight: number = modelField.rangeInfo.height + modelField.maxOffset
        const maxId = generateId("maxOffset")
        const maxOffsetRange: RangeInfoListItem = {
            x: maxX,
            y: maxY,
            width: maxWidth,
            height: maxHeight,
            id: maxId
        }
        const offsetX: number = modelField.rangeInfo.x
        const offsetY: number = modelField.rangeInfo.y + modelField.offset
        const offsetWidth: number = modelField.rangeInfo.width
        const offsetHeight: number = modelField.rangeInfo.height
        const offsetId: string = generateId("offset")
        const offsetRange: RangeInfoListItem = {
            x: offsetX,
            y: offsetY,
            width: offsetWidth,
            height: offsetHeight,
            id: offsetId
        }
        const addOffsetRange: OffsetRange = {
            maxOffsetRange: maxOffsetRange,
            offsetRange: offsetRange,
            id: generateId("offset"),
            source_id: modelField.rangeInfo.id,
        }
        offsetRangeList.value.push(addOffsetRange)
        reDrawOffsetRange()
    }


    /**
     * 生成向上区域标识
     * @param modelField
     */
    function makeUpOffsetRange(modelField: ModelField) {
        const maxX: number = modelField.rangeInfo.x
        const maxY: number = modelField.rangeInfo.y - modelField.maxOffset
        const maxWidth: number = modelField.rangeInfo.width
        const maxHeight: number = modelField.rangeInfo.height + modelField.maxOffset
        const maxId = generateId("maxOffset")
        const maxOffsetRange: RangeInfoListItem = {
            x: maxX,
            y: maxY,
            width: maxWidth,
            height: maxHeight,
            id: maxId
        }
        const offsetX: number = modelField.rangeInfo.x
        const offsetY: number = modelField.rangeInfo.y - modelField.offset
        const offsetWidth: number = modelField.rangeInfo.width
        const offsetHeight: number = modelField.rangeInfo.height
        const offsetId: string = generateId("offset")
        const offsetRange: RangeInfoListItem = {
            x: offsetX,
            y: offsetY,
            width: offsetWidth,
            height: offsetHeight,
            id: offsetId
        }
        const addOffsetRange: OffsetRange = {
            maxOffsetRange: maxOffsetRange,
            offsetRange: offsetRange,
            id: generateId("offset"),
            source_id: modelField.rangeInfo.id,
        }
        offsetRangeList.value.push(addOffsetRange)
        reDrawOffsetRange()
    }

    /**
     * 生成向左区域标识
     * @param modelField
     */
    function makeLeftOffsetRange(modelField: ModelField) {
        const maxX: number = modelField.rangeInfo.x - modelField.maxOffset
        const maxY: number = modelField.rangeInfo.y
        const maxWidth: number = modelField.rangeInfo.width + modelField.maxOffset
        const maxHeight: number = modelField.rangeInfo.height
        const maxId = generateId("maxOffset")
        const maxOffsetRange: RangeInfoListItem = {
            x: maxX,
            y: maxY,
            width: maxWidth,
            height: maxHeight,
            id: maxId
        }
        const offsetX: number = modelField.rangeInfo.x - modelField.offset
        const offsetY: number = modelField.rangeInfo.y
        const offsetWidth: number = modelField.rangeInfo.width
        const offsetHeight: number = modelField.rangeInfo.height
        const offsetId: string = generateId("offset")
        const offsetRange: RangeInfoListItem = {
            x: offsetX,
            y: offsetY,
            width: offsetWidth,
            height: offsetHeight,
            id: offsetId
        }
        const addOffsetRange: OffsetRange = {
            maxOffsetRange: maxOffsetRange,
            offsetRange: offsetRange,
            id: generateId("offset"),
            source_id: modelField.rangeInfo.id,
        }
        offsetRangeList.value.push(addOffsetRange)
        reDrawOffsetRange()
    }

    /**
     * 生成向右区域标识
     * @param modelField
     */
    function makeRightOffsetRange(modelField: ModelField) {
        const maxX: number = modelField.rangeInfo.x
        const maxY: number = modelField.rangeInfo.y
        const maxWidth: number = modelField.rangeInfo.width + modelField.maxOffset
        const maxHeight: number = modelField.rangeInfo.height
        const maxId = generateId("maxOffset")
        const maxOffsetRange: RangeInfoListItem = {
            x: maxX,
            y: maxY,
            width: maxWidth,
            height: maxHeight,
            id: maxId
        }
        const offsetX: number = modelField.rangeInfo.x + modelField.offset
        const offsetY: number = modelField.rangeInfo.y
        const offsetWidth: number = modelField.rangeInfo.width
        const offsetHeight: number = modelField.rangeInfo.height
        const offsetId: string = generateId("offset")
        const offsetRange: RangeInfoListItem = {
            x: offsetX,
            y: offsetY,
            width: offsetWidth,
            height: offsetHeight,
            id: offsetId
        }
        const addOffsetRange: OffsetRange = {
            maxOffsetRange: maxOffsetRange,
            offsetRange: offsetRange,
            id: generateId("offset"),
            source_id: modelField.rangeInfo.id,
        }
        offsetRangeList.value.push(addOffsetRange)
        reDrawOffsetRange()
    }

    /**
     * 重新绘制偏移指示框
     */
    function reDrawOffsetRange() {
        offsetRangeList.value.forEach((offsetRange: OffsetRange) => {
            drawMaxOffsetRange(offsetRange.maxOffsetRange, drawRangeCallback)
            drawOffsetRange(offsetRange.offsetRange, drawRangeCallback)
        })
    }

    /**
     * 生成子表提示框
     * @param modelField
     */
    function makeOffsetRange(modelField: ModelField) {
        if (modelField.minSub === MinSub.sub) {
            switch (modelField.direction) {
                case Direction.down:
                    makeDownOffsetRange(modelField)
                    break;
                case Direction.up:
                    makeUpOffsetRange(modelField)
                    break;
                case Direction.left:
                    makeLeftOffsetRange(modelField)
                    break;
                case Direction.right:
                    makeRightOffsetRange(modelField)
                    break;
                default:
                    break;
            }
        }
    }

    /**
     * 处理指示框变化
     */
    function handleRangeChange(modelField: ModelField) {
        let subRangeIndex: number = 0
        const subRange: OffsetRange | undefined = offsetRangeList.value.find((range, index) => {
            if (range.source_id === modelField.rangeInfo.id) {
                subRangeIndex = index
                return range
            }
        })
        if (subRange !== undefined) {
            offsetRangeList.value.splice(subRangeIndex, 1)
        }
        makeOffsetRange(modelField)
    }

    /**
     * 根据当前区域列表绘制偏移量指示区域
     */
    function drawOffsetRangeFromModelField(modelFieldList: ModelField[]) {
        offsetRangeList.value = []
        modelFieldList.forEach((modelField: ModelField) => {
            handleRangeChange(modelField)
        })
    }

    return {
        drawMaxOffsetRange,
        drawOffsetRange,
        handleRangeChange,
        makeOffsetRange,
        reDrawOffsetRange,
        drawOffsetRangeFromModelField,
    }
}