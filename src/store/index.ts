import {defineStore} from "pinia";
import {User} from "./types";

export const useUserStore = defineStore("user", {
    state: () => {
        return {
            username: "",
            password: "",
            name: ""
        }
    },
    getters: {
        /**
         * 用户信息
         * @param state
         */
        userInfo: (state) => {
            const userInfoStr = localStorage.getItem("userInfo")
            if (userInfoStr !== null) {
                const userInfo = JSON.parse(userInfoStr)
                state.setUserInfo(userInfo)
            }
            return {
                username: state.username,
                name: state.name,
            }
        },
    },
    actions: {
        /**
         * 登录
         * @param user
         */
        setUserInfo(user: User) {
            this.username = user.username
            this.password = user.password
            this.name = user.username
            localStorage.setItem("userInfo", JSON.stringify({
                username: this.username,
                name: this.name
            }));

        },
        /**
         * 清空
         */
        logout() {
            this.username = ""
            this.password = ""
            this.name = ""
            localStorage.removeItem("userInfo")
        }
    }
})
