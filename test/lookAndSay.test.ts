import { solution1, solution2, solution3 } from "../src/lookAndSay.js";
import { TEST_CASES, getTestCasesByCategory } from "./helper.js";

/**
 * 여러 풀이 방법을 테스트하는 헬퍼 함수
 */
function testSolution(solutionName: string, solutionFn: (n: number) => number) {
  describe(solutionName, () => {
    describe("경계값 케이스", () => {
      const boundaryTests = getTestCasesByCategory("boundary");
      boundaryTests.forEach(({ n, expected, description }) => {
        it(`n=${n} (${description})일 때 가운데 두 자리는 ${expected}`, () => {
          expect(solutionFn(n)).toBe(expected);
        });
      });
    });

    describe("예시 케이스", () => {
      const exampleTests = getTestCasesByCategory("example");
      exampleTests.forEach(({ n, expected, description }) => {
        it(`n=${n} (${description})일 때 가운데 두 자리는 ${expected}`, () => {
          expect(solutionFn(n)).toBe(expected);
        });
      });
    });

    describe("균등 분포 케이스", () => {
      const distributionTests = getTestCasesByCategory("distribution");
      distributionTests.forEach(({ n, expected }) => {
        it(`n=${n}일 때 가운데 두 자리는 ${expected}`, () => {
          expect(solutionFn(n)).toBe(expected);
        });
      });
    });

    describe("전체 케이스 통합", () => {
      TEST_CASES.forEach(({ n, expected }) => {
        it(`n=${n} → ${expected}`, () => {
          expect(solutionFn(n)).toBe(expected);
        });
      });
    });
  });
}

/**
 * Look-and-Say Sequence 테스트
 *
 * 여러 가지 풀이 방법을 동일한 테스트 케이스로 검증
 */
describe("Look-and-Say Sequence - 가운데 두 자리 추출", () => {
  testSolution("Solution 1: 반복문 기반", solution1);
  testSolution("Solution 2: 문자열 처리 최적화", solution2);
  testSolution("Solution 3: 정규식 활용", solution3);
});
