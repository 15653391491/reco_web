/**
 * canvas常用绘制函数封装
 */
import {onMounted, ref, type Ref} from "vue";

export function useCanvasTools() {


    const defaultStyle: StyleInfo = {
        strokeStyle: "#09288c",
        fillStyle: 'rgba(240, 248, 255, 0.5)',
        lineDash: true,
        lineDashOption: [10, 5],
    }

    /**
     * 绘制矩形区域
     * @description 给定左上角坐标 和宽高 绘制一个矩形区域
     * @param rangeInfo 区域信息
     * @param ctx
     * @param styleInfo 样式信息 有默认值
     */
    function drawRange(rangeInfo: RangeInfo, ctx: CanvasRenderingContext2D, styleInfo: StyleInfo = defaultStyle) {
        ctx.strokeStyle = styleInfo.strokeStyle
        ctx.fillStyle = styleInfo.fillStyle
        if (styleInfo.lineDash) {
            ctx.setLineDash(styleInfo.lineDashOption)
        }
        ctx.beginPath()
        ctx.rect(rangeInfo.x, rangeInfo.y, rangeInfo.width, rangeInfo.height)
        ctx.stroke()
    }

    // 当前绘制的图片
    const currImg = ref()

    /**
     * 绘制图片
     * @param img
     * @param ctx
     * @param clear
     */
    function drawImg(img: HTMLImageElement, ctx: CanvasRenderingContext2D, clear: boolean = true) {
        if (clear) {
            ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
        }
        // --- 计算宽高缩放比例 ---
        const scaleX = ctx.canvas.width / img.width
        const scaleY = ctx.canvas.height / img.height
        // 缩放比 取较小缩放比
        const scale = Math.min(scaleX, scaleY)
        // 计算缩放后宽高
        const finalWidth = img.width * scale
        const finalHeight = img.height * scale
        // --- 绘制图片 在画布左上角绘制 ---
        ctx.drawImage(img, 0, 0, finalWidth, finalHeight)
        // 记录图片信息便于下一次绘制
        currImg.value = img
    }

    return {
        drawRange,
        drawImg,
        currImg
    }
}


/**
 * 区域信息
 */
export interface RangeInfo {
    x: number
    y: number
    width: number
    height: number
}

/**
 * 区域绘制样式信息
 */
export interface StyleInfo {
    // 线框颜色
    strokeStyle: string
    // 填充颜色
    fillStyle: string
    // 虚线
    lineDash: boolean
    // 虚线配置
    lineDashOption: Array<number>
}
