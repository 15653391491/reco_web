/**
 * 指令
 */
export interface Command {
    command: string;

    [key: string]: any;
}

/**
 * 指令类型
 */
export enum CommandType {
    add,
    del,
    edit,
    close
}