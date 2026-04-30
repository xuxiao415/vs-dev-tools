/**
 * MD5 哈希模块
 * 提供 MD5 哈希计算功能，使用 Node.js 内置 crypto 模块
 */

import * as crypto from "crypto";

/**
 * 计算输入文本的 MD5 哈希值
 * 返回 32 位小写十六进制字符串
 * @param input 待计算哈希的文本
 * @returns 32 字符的小写十六进制 MD5 哈希字符串
 */
export function md5Hash(input: string): string {
  return crypto.createHash("md5").update(input).digest("hex");
}
