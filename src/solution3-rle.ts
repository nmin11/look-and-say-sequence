import { getMiddleTwoDigits } from "./utils.js";

interface RLEElement {
  count: number;
  digit: string;
}

/**
 * @param str - 인코딩할 문자열
 * @returns RLE 요소 배열
 *
 * @example
 * encodeRLE("111221") // [{count: 3, digit: "1"}, {count: 2, digit: "2"}, {count: 1, digit: "1"}]
 */
function encodeRLE(str: string): RLEElement[] {
  if (str.length === 0) return [];

  const result: RLEElement[] = [];
  let i = 0;

  while (i < str.length) {
    const digit = str[i] as string;
    let count = 1;

    while (i + count < str.length && str[i + count] === digit) {
      count++;
    }

    result.push({ count, digit });
    i += count;
  }

  return result;
}

/**
 * @param rleArray - RLE 요소 배열
 * @returns 디코딩된 문자열
 *
 * @example
 * decodeRLE([{count: 3, digit: "1"}]) // "31"
 * decodeRLE([{count: 2, digit: "2"}, {count: 1, digit: "1"}]) // "2211"
 */
function decodeRLE(rleArray: RLEElement[]): string {
  return rleArray.map(({ count, digit }) => count + digit).join("");
}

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
    const rleArray = encodeRLE(current);
    current = decodeRLE(rleArray);
  }

  return current;
}

/**
 * @param n - 몇 번째 수열인지 (3 < n < 50)
 * @returns n번째 수열의 가운데 두 자리 숫자
 *
 * @example
 * solution3(5) // 12
 * solution3(8) // 21
 */
export function solution3(n: number): number {
  const nthTerm = generateNthTerm(n);
  return getMiddleTwoDigits(nthTerm);
}
