/**
 * 导出json文件
 */

export function useExportJson() {
    /**
     * 导出json文件
     * @param json
     */
    function exportJson(json: any) {
        const jsonString = JSON.stringify(json);
        const blob = new Blob([jsonString], {type: "application/json;charset=utf-8"})
        const url = URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.href = url
        link.download = "model.json"
        link.style.display = "none"
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
    }

    return {
        exportJson,
    }
}
