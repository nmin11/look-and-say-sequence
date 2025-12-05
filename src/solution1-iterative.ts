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
    let next = "";
    let j = 0;

    while (j < current.length) {
      const digit = current[j];
      let count = 1;

      while (j + count < current.length && current[j + count] === digit) {
        count++;
      }

      next += count.toString() + digit;
      j += count;
    }

    current = next;
  }

  return current;
}

/**
 * @param n - 몇 번째 수열인지 (3 < n < 50)
 * @returns n번째 수열의 가운데 두 자리 숫자
 *
 * @example
 * solution1(5) // 12
 * solution1(8) // 21
 */
export function solution1(n: number): number {
  const nthTerm = generateNthTerm(n);
  return getMiddleTwoDigits(nthTerm);
}
