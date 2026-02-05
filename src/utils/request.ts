import axios from "axios"

const service = axios.create({
    baseURL: "/api",
})

service.interceptors.request.use(
    (config) => {
        return config
    }, err => {
        console.error("请求发送失败", err)
    }
)

service.interceptors.response.use(
    response => {
        const {code, data, message} = response.data
        switch (code){
            case 100001:
                return data
            default:
                return data
        }
    }, err => {
        console.error("响应错误", err)
    }
)


export default service

