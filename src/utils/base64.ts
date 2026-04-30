/**
 * Base64 编解码模块
 * 提供 Base64 编码和解码功能
 */

/**
 * 有效 Base64 字符串的正则模式
 * 只允许 A-Za-z0-9+/= 字符，且填充符 = 只能出现在末尾（最多 2 个）
 */
const BASE64_PATTERN = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

/**
 * 对输入文本进行 Base64 编码
 * 使用 Buffer.from(input, 'utf-8').toString('base64') 实现
 * @param input 待编码的文本
 * @returns Base64 编码后的文本
 */
export function base64Encode(input: string): string {
  return Buffer.from(input, 'utf-8').toString('base64');
}

/**
 * 对输入文本进行 Base64 解码
 * 使用 Buffer.from(input, 'base64').toString('utf-8') 实现
 * @param input 待解码的 Base64 编码文本
 * @returns 解码后的文本
 * @throws Error 如果输入不是有效的 Base64 编码字符串
 */
export function base64Decode(input: string): string {
  if (!input || !BASE64_PATTERN.test(input)) {
    throw new Error('无效的 Base64 编码字符串');
  }
  return Buffer.from(input, 'base64').toString('utf-8');
}
