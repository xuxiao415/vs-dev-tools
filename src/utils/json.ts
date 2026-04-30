/**
 * JSON 处理模块
 * 提供 JSON 格式化、压缩、转义和去转义功能
 */

/**
 * 将 JSON 字符串格式化为 2 空格缩进的可读格式
 * @param input 待格式化的 JSON 字符串
 * @returns 格式化后的 JSON 字符串
 * @throws Error 如果输入不是有效的 JSON 字符串
 */
export function jsonFormat(input: string): string {
  try {
    return JSON.stringify(JSON.parse(input), null, 2);
  } catch {
    throw new Error("无效的 JSON 字符串");
  }
}

/**
 * 将 JSON 字符串压缩为无多余空白的单行
 * @param input 待压缩的 JSON 字符串
 * @returns 压缩后的 JSON 字符串
 * @throws Error 如果输入不是有效的 JSON 字符串
 */
export function jsonMinify(input: string): string {
  try {
    return JSON.stringify(JSON.parse(input));
  } catch {
    throw new Error("无效的 JSON 字符串");
  }
}

/**
 * 对字符串中的特殊字符进行 JSON 转义
 * 转义字符包括：反斜杠 \、双引号 "、换行符 \n、回车符 \r、制表符 \t
 * 注意：反斜杠必须最先转义，避免双重转义
 * @param input 待转义的字符串
 * @returns 转义后的字符串
 */
export function jsonEscape(input: string): string {
  return input
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\n/g, "\\n")
    .replace(/\r/g, "\\r")
    .replace(/\t/g, "\\t");
}

/**
 * 对字符串中的 JSON 转义序列进行去转义
 * @param input 待去转义的字符串
 * @returns 去转义后的字符串
 * @throws Error 如果输入不包含有效的转义序列
 */
export function jsonUnescape(input: string): string {
  // 检查是否包含有效的转义序列（作为字面两字符序列）
  const hasEscapeSequences = /\\"|\\\\|\\n|\\r|\\t/.test(input);
  if (!hasEscapeSequences) {
    throw new Error("未找到有效的转义序列");
  }

  let result = input;

  // 如果首尾被双引号包裹，去掉外层引号
  if (result.startsWith('"') && result.endsWith('"') && result.length >= 2) {
    result = result.slice(1, -1);
  }

  // 去转义：反斜杠最后处理
  return result
    .replace(/\\"/g, '"')
    .replace(/\\n/g, "\n")
    .replace(/\\r/g, "\r")
    .replace(/\\t/g, "\t")
    .replace(/\\\\/g, "\\");
}
