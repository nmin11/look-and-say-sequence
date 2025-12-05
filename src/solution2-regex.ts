import { getMiddleTwoDigits } from "./utils.js";

/**
 * @param n - 몇 번째 수열인지
 * @returns n번째 수열의 문자열
 *
 * @example
 * generateNthTerm(1) // "1"
 * generateNthTerm(2) // "11"
 * generateNthTerm(3) // "21"
 */
function generateNthTerm(n: number): string {
  let current = "1";

  for (let i = 1; i < n; i++) {
    current = current.replace(/(.)\1*/g, (match, digit) => {
      return match.length + digit;
    });
  }

  return current;
}

/**
 * @param n - 몇 번째 수열인지 (3 < n < 50)
 * @returns n번째 수열의 가운데 두 자리 숫자
 *
 * @example
 * solution2(5) // 12
 * solution2(8) // 21
 */
export function solution2(n: number): number {
  const nthTerm = generateNthTerm(n);
  return getMiddleTwoDigits(nthTerm);
}
