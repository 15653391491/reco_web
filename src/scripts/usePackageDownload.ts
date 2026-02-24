import JSZip from 'jszip';
import {saveAs} from 'file-saver';

/**
 * 待打包的 Blob 文件元信息
 * @property path 压缩包内的路径+文件名（如：images/photo.png、docs/info.json）
 * @property blob 待打包的 Blob 对象
 * @property remark 可选备注（仅用于日志，不参与打包）
 */
export interface BlobToZipItem {
    path: string;
    blob: Blob;
    remark?: string;
}

/**
 * ZIP 打包配置项
 */
export interface BlobZipOptions {
    // 压缩包文件名（默认：bundle_时间戳.zip）
    zipFileName?: string;
    // 压缩级别 1-9（1=最快/最低压缩，9=最慢/最高压缩，6=平衡）
    compressionLevel?: number;
    // 是否打印打包日志（默认：true）
    enableLog?: boolean;
}

export function usePackageDownload() {
    /**
     * 批量打包 Blob 对象为 ZIP 压缩包并触发下载
     * @param blobItems 待打包的 Blob 列表
     * @param options 打包配置
     * @returns Promise<boolean> 打包下载是否成功
     */
    async function packBlobsToZip(
        blobItems: BlobToZipItem[],
        options: BlobZipOptions = {}
    ): Promise<boolean> {
        // 默认配置
        const {
            zipFileName = `bundle_${new Date().getTime()}.zip`,
            compressionLevel = 6,
            enableLog = true
        } = options;

        // 校验入参
        if (!Array.isArray(blobItems) || blobItems.length === 0) {
            console.error('打包失败：待打包的 Blob 列表为空');
            return false;
        }

        const zip = new JSZip();
        let successCount = 0;

        try {
            // 批量添加 Blob 到 ZIP 包
            for (const [index, item] of blobItems.entries()) {
                try {
                    if (!item.blob || !(item.blob instanceof Blob)) {
                        throw new Error('非合法的 Blob 对象');
                    }
                    if (!item.path) {
                        throw new Error('未指定压缩包内的文件路径');
                    }

                    // 添加 Blob 到 ZIP（指定压缩配置）
                    zip.file(item.path, item.blob, {
                        compression: 'DEFLATE', // 开启压缩
                        compressionOptions: {level: compressionLevel}
                    });

                    successCount++;
                    enableLog && console.log(`[ZIP打包] 第${index + 1}个文件添加成功：${item.path}`);
                } catch (error) {
                    enableLog && console.error(`[ZIP打包] 第${index + 1}个文件添加失败：${item.path}，原因：`, error);
                    // 跳过失败文件，继续打包其他文件
                    continue;
                }
            }

            // 生成 ZIP 压缩包 Blob
            enableLog && console.log('[ZIP打包] 开始生成压缩包...');
            const zipBlob = await zip.generateAsync({
                type: 'blob',
                compression: 'DEFLATE',
                compressionOptions: {level: compressionLevel}
            });

            // 触发浏览器下载
            saveAs(zipBlob, zipFileName);
            enableLog && console.log(`[ZIP打包] 压缩包下载成功：${zipFileName}，成功打包${successCount}/${blobItems.length}个文件`);

            return true;
        } catch (error) {
            console.error('[ZIP打包] 整体打包失败：', error);
            return false;
        }
    }

    // ------------------------------
    // 常用辅助函数（快速创建不同类型的 Blob）
    // ------------------------------

    /**
     * 创建 JSON 类型的 Blob
     * @param data JSON 数据
     * @returns Blob
     */
    function createJsonBlob(data: any): Blob {
        const jsonStr = JSON.stringify(data, null, 2);
        return new Blob([jsonStr], {type: 'application/json;charset=utf-8'});
    }

    /**
     * 创建文本类型的 Blob
     * @param text 文本内容
     * @returns Blob
     */
    function createTextBlob(text: string): Blob {
        return new Blob([text], {type: 'text/plain;charset=utf-8'});
    }

    /**
     * 创建图片类型的 Blob（从 HTMLImageElement 转换）
     * @param imgElement 图片元素
     * @param format 图片格式（png/jpeg/webp）
     * @param quality 质量（0-1，仅 jpeg/webp 有效）
     * @returns Promise<Blob>
     */
    async function createImageBlobFromImgElement(
        imgElement: HTMLImageElement,
        format: 'png' | 'jpeg' | 'webp' = 'png',
        quality: number = 1.0
    ): Promise<Blob> {
        return new Promise((resolve, reject) => {
            if (!imgElement || !imgElement.complete) {
                reject(new Error('图片元素无效或未加载完成'));
                return;
            }

            const canvas = document.createElement('canvas');
            canvas.width = imgElement.naturalWidth;
            canvas.height = imgElement.naturalHeight;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                reject(new Error('获取 Canvas 上下文失败'));
                return;
            }

            ctx.drawImage(imgElement, 0, 0);
            // 转换为指定格式的 Blob
            canvas.toBlob(
                (blob) => blob ? resolve(blob) : reject(new Error('图片转 Blob 失败')),
                `image/${format}`,
                quality
            );
        });
    }

    return {
        packBlobsToZip,
        createJsonBlob,
        createTextBlob,
        createImageBlobFromImgElement
    }
}


