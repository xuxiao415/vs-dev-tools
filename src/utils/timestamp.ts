/**
 * 时间戳转换模块
 * 提供 Unix 时间戳与日期字符串之间的转换功能
 * 所有转换使用 UTC+8（东八区）时区
 */

const UTC8_OFFSET_MS = 8 * 60 * 60 * 1000;

/**
 * 将数字补零到指定位数
 */
function pad(value: number, length: number = 2): string {
  return String(value).padStart(length, "0");
}

/**
 * 将 Unix 时间戳转换为日期字符串
 * 自动识别秒级（10 位）和毫秒级（13 位）时间戳
 * 输出格式：YYYY-MM-DD HH:mm:ss（UTC+8）
 * @param input 时间戳字符串
 * @returns 格式化的日期字符串
 * @throws Error 如果输入不是有效的时间戳
 */
export function timestampToDate(input: string): string {
  const trimmed = input.trim();

  if (!/^\d+$/.test(trimmed)) {
    throw new Error("无效的时间戳");
  }

  if (trimmed.length !== 10 && trimmed.length !== 13) {
    throw new Error("无效的时间戳");
  }

  let ms: number;
  if (trimmed.length === 10) {
    ms = parseInt(trimmed, 10) * 1000;
  } else {
    ms = parseInt(trimmed, 10);
  }

  // Add UTC+8 offset, then use UTC methods to format
  const utc8Date = new Date(ms + UTC8_OFFSET_MS);

  const year = utc8Date.getUTCFullYear();
  const month = pad(utc8Date.getUTCMonth() + 1);
  const day = pad(utc8Date.getUTCDate());
  const hours = pad(utc8Date.getUTCHours());
  const minutes = pad(utc8Date.getUTCMinutes());
  const seconds = pad(utc8Date.getUTCSeconds());

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

/**
 * 将日期字符串转换为秒级 Unix 时间戳
 * 输入格式：YYYY-MM-DD HH:mm:ss（UTC+8）
 * @param input 日期字符串
 * @returns 秒级时间戳字符串
 * @throws Error 如果输入不是有效的日期字符串格式
 */
export function dateToTimestamp(input: string): string {
  const trimmed = input.trim();
  const match = trimmed.match(
    /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/
  );

  if (!match) {
    throw new Error("无效的日期格式，请使用 YYYY-MM-DD HH:mm:ss");
  }

  const year = parseInt(match[1], 10);
  const month = parseInt(match[2], 10) - 1; // Date.UTC months are 0-based
  const day = parseInt(match[3], 10);
  const hours = parseInt(match[4], 10);
  const minutes = parseInt(match[5], 10);
  const seconds = parseInt(match[6], 10);

  // Create UTC date from the parsed components, then subtract UTC+8 offset
  const utcMs = Date.UTC(year, month, day, hours, minutes, seconds);
  const timestampMs = utcMs - UTC8_OFFSET_MS;

  // Validate the parsed date is valid (not NaN) and components match
  const checkDate = new Date(utcMs);
  if (
    isNaN(checkDate.getTime()) ||
    checkDate.getUTCFullYear() !== year ||
    checkDate.getUTCMonth() !== month ||
    checkDate.getUTCDate() !== day ||
    checkDate.getUTCHours() !== hours ||
    checkDate.getUTCMinutes() !== minutes ||
    checkDate.getUTCSeconds() !== seconds
  ) {
    throw new Error("无效的日期格式，请使用 YYYY-MM-DD HH:mm:ss");
  }

  return String(Math.floor(timestampMs / 1000));
}
