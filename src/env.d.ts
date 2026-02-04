// src/env.d.ts
declare module '*.png' {
    const src: string
    export default src
}

// 可选：如果项目还有 jpg/jpeg/svg 等其他图片格式，也一并声明
declare module '*.jpg'
declare module '*.jpeg'
declare module '*.svg'
