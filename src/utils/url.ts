/**
 * URL 编解码模块
 * 提供 URL 编码和解码功能
 */

/**
 * 对输入文本进行 URL 编码
 * 使用 encodeURIComponent 实现
 * @param input 待编码的文本
 * @returns URL 编码后的文本
 */
export function urlEncode(input: string): string {
  return encodeURIComponent(input);
}

/**
 * 对输入文本进行 URL 解码
 * 使用 decodeURIComponent 实现
 * @param input 待解码的 URL 编码文本
 * @returns 解码后的文本
 * @throws Error 如果输入不是有效的 URL 编码字符串
 */
export function urlDecode(input: string): string {
  try {
    return decodeURIComponent(input);
  } catch {
    throw new Error("无效的 URL 编码字符串");
  }
}
