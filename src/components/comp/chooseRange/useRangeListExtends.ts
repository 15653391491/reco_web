import {type Ref, type UnwrapRef} from "vue";
import type {RangeInfoListItem} from "@/scripts/useCanvasTools.ts";

/**
 * 框选组件关于框选列表的扩展
 */
export function useRangeListExtends(rangeList: Ref<UnwrapRef<RangeInfoListItem[]>, UnwrapRef<RangeInfoListItem[]> | RangeInfoListItem[]>, reDraw: Function
) {

    /**
     * 获取框选区域列表长度
     */
    function getRangeInfoListLength() {
        return rangeList.value.length
    }

    /**
     * 处理框选失败 框选列表回退
     */
    function handleFailed() {
        rangeList.value.splice(rangeList.value.length - 1, 1)
        reDraw()
    }

    /**
     * 删除一个框选范围
     * @param id
     */
    function delRange(id: string) {
        let targetIndex = 0
        rangeList.value.forEach((range, index) => {
            if (range.id === id) {
                targetIndex = index
            }
        })
        rangeList.value.splice(targetIndex, 1)
        reDraw()
    }

    /**
     * 加载区域信息列表
     * @param rangeInfoList
     */
    function loadRangeInfo(rangeInfoList: RangeInfoListItem[]) {
        rangeList.value = rangeInfoList
    }

    return {
        getRangeInfoListLength,
        handleFailed,
        delRange,
        loadRangeInfo,
    }
}