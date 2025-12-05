/**
 * @param str - 대상 문자열 (길이는 짝수여야 함)
 * @returns 가운데 두 자리 숫자
 *
 * @example
 * getMiddleTwoDigits("1211") // 21
 * getMiddleTwoDigits("111221") // 12
 */
export function getMiddleTwoDigits(str: string): number {
  const len = str.length;
  const mid = Math.floor(len / 2);

  const twoDigits = str.substring(mid - 1, mid + 1);

  return parseInt(twoDigits, 10);
}
