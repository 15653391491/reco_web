import request from "@/utiils/request"


export function loginRequest() {
    return request({
        url: "/login",
        method: "POST",
        data:{}
    })
}
