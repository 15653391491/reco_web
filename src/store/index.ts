import {defineStore} from "pinia";
import {User} from "./types";

export const useUserStore = defineStore("user", {
    state: (): User => {
        return {
            username: "",
            password: "",
            name: ""
        }
    },
    getters: {
        userInfo: (state: User) => {
            return {
                username: state.username,
                name: state.name
            }
        }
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
        },
        /**
         * 清空
         */
        logout() {
            this.username = ""
            this.password = ""
            this.name = ""
        }
    }
})
