/**
 * 개미 수열(Look-and-Say Sequence) 테스트 케이스
 *
 * n번째 항의 가운데 두 자리 수를 검증합니다.
 * (3 < n < 50)
 */

export interface TestCase {
  n: number;
  expected: number;
  category: "boundary" | "example" | "distribution";
  description?: string;
}

export const TEST_CASES: TestCase[] = [
  // 경계값 케이스
  { n: 4, expected: 21, category: "boundary", description: "lower boundary" },
  { n: 49, expected: 21, category: "boundary", description: "upper boundary" },

  // 예시 케이스 (문제에서 제공)
  { n: 5, expected: 12, category: "example", description: "example 1" },
  { n: 8, expected: 21, category: "example", description: "example 2" },

  // 균등 분포 케이스
  { n: 10, expected: 23, category: "distribution" },
  { n: 15, expected: 21, category: "distribution" },
  { n: 20, expected: 31, category: "distribution" },
  { n: 25, expected: 32, category: "distribution" },
  { n: 30, expected: 21, category: "distribution" },
  { n: 35, expected: 12, category: "distribution" },
  { n: 40, expected: 23, category: "distribution" },
  { n: 45, expected: 11, category: "distribution" },
];

// 카테고리별로 필터링하는 헬퍼 함수
export const getTestCasesByCategory = (category: TestCase["category"]) => {
  return TEST_CASES.filter((tc) => tc.category === category);
};

// 총 테스트 케이스 수
export const TOTAL_TEST_CASES = TEST_CASES.length;
