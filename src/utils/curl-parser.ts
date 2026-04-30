/**
 * Curl 命令解析模块
 * 提供 curl 命令检测和多行命令合并功能
 */

/**
 * Curl 命令的位置信息
 */
export interface CurlCommandInfo {
  /** 命令起始行号（0-based） */
  startLine: number;
  /** 命令结束行号（0-based） */
  endLine: number;
  /** 完整的 curl 命令文本（可能包含续行反斜杠） */
  command: string;
}

/** 匹配以 curl 开头的行（允许前导空白） */
const CURL_START_PATTERN = /^\s*curl\s+/;

/** 匹配以反斜杠结尾的续行（允许尾部空白） */
const LINE_CONTINUATION_PATTERN = /\\\s*$/;

/**
 * 检查一行文本结束后是否处于未闭合的引号中
 * 跟踪单引号和双引号的开闭状态（考虑反斜杠转义）
 * @param line 当前行文本
 * @param currentQuote 当前的引号状态（null 表示不在引号中）
 * @returns 行结束后的引号状态
 */
function getQuoteState(line: string, currentQuote: string | null): string | null {
  let quote = currentQuote;
  for (let j = 0; j < line.length; j++) {
    const ch = line[j];
    if (quote === null) {
      if (ch === "'" || ch === '"') {
        quote = ch;
      }
    } else if (ch === quote) {
      // 双引号内的反斜杠转义
      if (quote === '"' && j > 0 && line[j - 1] === "\\") {
        continue;
      }
      quote = null;
    }
  }
  return quote;
}

/**
 * 扫描文档文本，找出所有 curl 命令的位置
 * 支持：
 * 1. 单行 curl 命令
 * 2. 反斜杠续行的多行 curl 命令
 * 3. 未闭合引号（单引号/双引号）跨行的 curl 命令
 * @param text 文档全文
 * @returns curl 命令信息数组
 */
export function parseCurlCommands(text: string): CurlCommandInfo[] {
  const lines = text.split("\n");
  const commands: CurlCommandInfo[] = [];
  let i = 0;

  while (i < lines.length) {
    if (CURL_START_PATTERN.test(lines[i])) {
      const startLine = i;
      const commandLines: string[] = [lines[i]];

      // 跟踪引号状态
      let quoteState = getQuoteState(lines[i], null);

      // 继续收集行：反斜杠续行 或 未闭合引号
      while (
        i < lines.length &&
        (LINE_CONTINUATION_PATTERN.test(lines[i]) || quoteState !== null)
      ) {
        i++;
        if (i < lines.length) {
          commandLines.push(lines[i]);
          quoteState = getQuoteState(lines[i], quoteState);
        }
      }

      const endLine = i;
      const command = commandLines.join("\n");

      commands.push({ startLine, endLine, command });
    }

    i++;
  }

  return commands;
}

/**
 * 将多行 curl 命令合并为单行
 * 移除反斜杠续行符，将多行合并为一行
 * 对于引号内的多行内容，保留为一行（用空格连接）
 * @param command 可能包含反斜杠续行或多行引号的 curl 命令文本
 * @returns 合并后的单行命令字符串
 */
export function mergeCurlCommand(command: string): string {
  return command
    .split("\n")
    .map((line) => line.replace(LINE_CONTINUATION_PATTERN, "").trim())
    .filter((line) => line.length > 0)
    .join(" ");
}
