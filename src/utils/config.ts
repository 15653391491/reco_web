import {ref} from "vue";

/**
 * 系统配置
 * @return
 * - DEBUG 是否开启DEBUG模式
 */
export function getConfig() {
    const DEBUG = ref<boolean>(true)
    return {
        DEBUG,
    }
}