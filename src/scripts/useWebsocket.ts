import {onUnmounted, ref} from "vue";

/**
 * 使用webSocket
 * @version 1.0.3
 * @return
 * - connect 连接方法
 * - send 发送消息
 * - messageList 消息列表
 * - disConnect 断开连接
 * - isConnected 连接状态
 */
export function useWebSocket() {
    // 连接客户端
    const client = ref();
    // 是否开启Debug模式
    const DEBUG = ref(true);

    /**
     * 接受到的消息
     */
    interface MessageEvent {
        data: unknown

        [key: string]: unknown
    }

    /**
     * 消息列表中的消息
     */
    interface Message {
        from: "client" | "server",
        content: string
    }

    /**
     * 错误消息
     */
    interface ErrorEvent {
        message: string

        [key: string]: unknown
    }

    // 连接状态标识
    const isConnected = ref<boolean>(false);

    // 消息列表
    const messageList = ref<Message[]>([])

    /**
     * 连接
     * @param errCallback
     * @param location
     * @param callback
     */
    function connect(callback: (message: MessageEvent) => void, errCallback: (message: string) => void = () => {
    }, location: string = "wss://www.yizong.vip/ws") {
        client.value = new WebSocket(location);

        // 连接成功
        client.value.onopen = () => {
            if (DEBUG.value) {
                console.log('WebSocket 连接已打开')
            }
            isConnected.value = true;
            messageList.value.push({from: "client", content: "成功连接到服务器"})
            if (DEBUG.value) {
                console.log("成功连接到服务器！")
            }

        }
        // 连接断开
        client.value.onclose = () => {
            if (DEBUG.value) {
                console.log('WebSocket 连接已关闭:')
            }
            isConnected.value = false;
            messageList.value.push({from: "client", content: "连接已关闭"})
            errCallback("连接已关闭")
        }
        // 监听消息接收事件
        client.value.onmessage = (event: MessageEvent) => {
            if (DEBUG.value) {
                console.log('收到消息:', event.data);
            }
            callback(event)
            messageList.value.push({from: "server", content: String(event.data)})
        };
        // 监听到错误
        client.value.onerror = (err: ErrorEvent) => {
            console.error(err)
            messageList.value.push({from: "server", content: String(err.message)})
            errCallback(err.message)
        }
    }

    /**
     * 发送信息
     * @param message
     */
    function send(message: string) {
        if (!isConnected.value) {
            throw Error("连接已断开,请重新连接!")
        }
        client.value.send(message)
        messageList.value.push({from: "client", content: String(message)})
    }

    /**
     * 断开链接
     */
    function disConnect() {
        if (isConnected.value) {
            client.value.close(1000, "客户端主动断开")
            isConnected.value = false
            messageList.value.push({from: "client", content: "客户端主动断开"})
        }
    }

    onUnmounted(() => {
        disConnect()
    })

    return {
        connect,
        send,
        messageList,
        disConnect,
        isConnected,
        DEBUG
    }
}
