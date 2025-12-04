/**
 * n번째 개미 수열 생성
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
 * 문자열 가운데 두 자리를 숫자로 반환
 */
function getMiddleTwoDigits(str: string): number {
  const len = str.length;
  const mid = Math.floor(len / 2);
  const twoDigits = str.substring(mid - 1, mid + 1);
  return parseInt(twoDigits, 10);
}

/**
 * 주어진 범위의 개미 수열 출력
 *
 * @param start - 시작 번호
 * @param end - 종료 번호
 */
export function printLookAndSaySequence(start: number, end: number): void {
  console.log(
    `\n개미 수열 (Look-and-Say Sequence): ${start}번째 ~ ${end}번째 항\n`
  );
  console.log("=".repeat(80));

  for (let n = start; n <= end; n++) {
    const term = generateNthTerm(n);
    const middleTwo = getMiddleTwoDigits(term);
    const length = term.length;

    // 짧은 항은 전체를 출력, 긴 항은 앞뒤만 표시
    let displayTerm = term;
    if (length > 60) {
      displayTerm = `${term.substring(0, 30)}...${term.substring(length - 30)}`;
    }

    console.log(
      `${n.toString().padStart(2)}: [가운데: ${middleTwo
        .toString()
        .padStart(2)}] (길이: ${length.toString().padStart(6)}) ${displayTerm}`
    );
  }

  console.log("=".repeat(80));
}

/**
 * 4번째부터 49번째까지의 개미 수열 출력
 */
export function printSequence4To49(): void {
  printLookAndSaySequence(4, 49);
}

printSequence4To49();
