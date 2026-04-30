import * as vscode from "vscode";
import { urlEncode, urlDecode } from "./utils/url";
import { base64Encode, base64Decode } from "./utils/base64";
import { md5Hash } from "./utils/md5";
import {
  jsonFormat,
  jsonMinify,
  jsonEscape,
  jsonUnescape,
} from "./utils/json";
import { timestampToDate, dateToTimestamp } from "./utils/timestamp";
import { getSelectedText, replaceSelectedText } from "./editor-utils";

/**
 * 文本转换函数类型
 * @param input 输入文本
 * @returns 转换后的文本，如果转换失败则抛出 Error
 */
export type TextTransformFn = (input: string) => string;

/**
 * 创建文本处理命令的处理函数
 * 统一处理：获取选中文本 → 调用转换函数 → 替换选中文本 → 错误提示
 * @param transformFn 文本转换函数
 * @returns 异步命令处理函数
 */
export function createTextCommand(
  transformFn: TextTransformFn
): () => Promise<void> {
  return async () => {
    const selected = getSelectedText();
    if (!selected) {
      return;
    }

    const { text, selection, editor } = selected;

    try {
      const result = transformFn(text);
      await replaceSelectedText(editor, selection, result);
    } catch (error) {
      if (error instanceof Error) {
        vscode.window.showErrorMessage(`DevTools: ${error.message}`);
      }
    }
  };
}

/**
 * 注册所有文本处理命令到 VS Code
 * @param context 扩展上下文，用于管理命令的生命周期
 */
export function registerAllCommands(
  context: vscode.ExtensionContext
): void {
  const commands: Array<{ id: string; handler: () => Promise<void> }> = [
    { id: "devtools.urlEncode", handler: createTextCommand(urlEncode) },
    { id: "devtools.urlDecode", handler: createTextCommand(urlDecode) },
    { id: "devtools.base64Encode", handler: createTextCommand(base64Encode) },
    { id: "devtools.base64Decode", handler: createTextCommand(base64Decode) },
    { id: "devtools.md5Hash", handler: createTextCommand(md5Hash) },
    { id: "devtools.jsonFormat", handler: createTextCommand(jsonFormat) },
    { id: "devtools.jsonMinify", handler: createTextCommand(jsonMinify) },
    { id: "devtools.jsonEscape", handler: createTextCommand(jsonEscape) },
    { id: "devtools.jsonUnescape", handler: createTextCommand(jsonUnescape) },
    {
      id: "devtools.timestampToDate",
      handler: createTextCommand(timestampToDate),
    },
    {
      id: "devtools.dateToTimestamp",
      handler: createTextCommand(dateToTimestamp),
    },
  ];

  for (const { id, handler } of commands) {
    const disposable = vscode.commands.registerCommand(id, handler);
    context.subscriptions.push(disposable);
  }
}
