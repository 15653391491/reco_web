/**
 * 各种工具封装
 */

export function useTools() {
    /**
     * 获取一个唯一id
     * @param prefix
     */
    function generateId(prefix: string = "range"): string {
        const timeStamp = Date.now().toString()
        const randomStr = Math.random().toString(36).slice(2, 7)
        return `${prefix}-${timeStamp}-${randomStr}`
    }

    return {
        generateId
    }
}
