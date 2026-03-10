import {ref} from "vue";

/**
 * canvas常用绘制函数封装
 * @version 1.0.1
 * @date 2026-03-06
 * @return
 * - drawRange 绘制矩形框 Fun
 * - drawImg 绘制图片 Fun
 * - currImg 当前绘制的图片 Ref
 * - scale 缩放比 Ref
 * - imgToBase64 图片转base64 Fun
 * - getCurrImg 获取当前图片的base64格式 Fun
 */
export function useCanvasTools() {


    // 默认方法
    const defaultStyle: StyleInfo = {
        strokeStyle: "#8c091d",
        fillStyle: 'rgba(240,248,255,0.28)',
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
        ctx.fillRect(rangeInfo.x, rangeInfo.y, rangeInfo.width, rangeInfo.height)
    }

    // 当前绘制的图片 Ref
    const currImg = ref<HTMLImageElement>()

    // 缩放比
    const scale = ref(1)

    /**
     * 绘制图片
     * @description 原图等比缩放 尽量放大
     * @param img 要绘制的图片
     * @param ctx 画板
     * @param clear 是否在绘制前清空画板
     */
    function drawImg(img: HTMLImageElement, ctx: CanvasRenderingContext2D, clear: boolean = true) {
        if (clear) {
            ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
        }
        // --- 计算宽高缩放比例 ---
        const scaleX = ctx.canvas.width / img.width
        const scaleY = ctx.canvas.height / img.height
        // 缩放比 取较小缩放比
        scale.value = Math.min(scaleX, scaleY)
        // 计算缩放后宽高
        const finalWidth = img.width * scale.value
        const finalHeight = img.height * scale.value
        // --- 绘制图片 在画布左上角绘制 ---
        ctx.drawImage(img, 0, 0, finalWidth, finalHeight)
        // 记录图片信息便于下一次绘制
        currImg.value = img
    }

    /**
     * 图片转base64
     * @param image 传入一个HTMLImageElement元素
     * @
     */
    function imgToBase64(image: HTMLImageElement): string {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        canvas.width = image.width
        canvas.height = image.height
        ctx?.drawImage(image, 0, 0, image.width, image.height)
        return canvas.toDataURL('image/png')
    }

    /**
     * 获取当前图片的base64格式
     */
    function getCurrImg() {
        if (currImg.value) {
            return currImg.value
        } else {
            throw Error("Can't get curr img")
        }
    }

    return {
        drawRange,
        drawImg,
        currImg,
        scale,
        imgToBase64,
        getCurrImg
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

/**
 * 框选区域列表项
 */
export interface RangeInfoListItem extends RangeInfo {
    id: string
}
