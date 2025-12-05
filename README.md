# Look-and-Say Sequence (개미 수열)

## 문제 이해

개미 수열은 이전 항을 "읽는" 방식으로 다음 항을 생성하는 수열입니다.

```
1번째: 1
2번째: 11        (1을 "1개의 1"로 읽음)
3번째: 21        (11을 "2개의 1"로 읽음)
4번째: 1211      (21을 "1개의 2, 1개의 1"로 읽음)
5번째: 111221    (1211을 "1개의 1, 1개의 2, 2개의 1"로 읽음)
6번째: 312211    (111221을 "3개의 1, 2개의 2, 1개의 1"로 읽음)
...
```

**과제**: n번째 개미 수열의 가운데 두 자리를 구하기 (3 < n < 50)

## 풀이 과정

### 1. 문제 분석

문제를 해결하기 위해서는 핵심적으로 2가지가 필요하다고 생각했습니다.

1. n번째 개미 수열을 생성하는 알고리즘
2. 생성된 문자열의 가운데 두 자리를 추출하는 로직

### 2. 접근 방법

3가지 접근법을 구상해서 풀었습니다.

#### Solution 1: 반복문 기반 (Iterative Loop)

가장 직관적인 방법입니다. 문자열을 순회하면서 연속된 같은 숫자를 카운트하는 방식으로 작동합니다.

```typescript
while (j < current.length) {
  const digit = current[j];
  let count = 1;

  // 같은 숫자가 연속되는 동안 카운트
  while (j + count < current.length && current[j + count] === digit) {
    count++;
  }

  next += count.toString() + digit;
  j += count;
}
```

**장점**

- 빠른 성능
- 로직이 명확하고 이해하기 쉬움

**시간 복잡도**: O(n × L) - n은 항 번호, L은 각 항의 길이

#### Solution 2: 정규표현식 기반 (Regex-based)

정규표현식을 활용해서 코드 양을 단축할 수 있는 접근법입니다.

```typescript
current = current.replace(/(.)\1*/g, (match, digit) => {
  return match.length + digit;
});
```

**REGEX 패턴**

- `(.)`: 어떤 문자든 하나를 캡처
- `\1*`: 첫 번째 캡처 그룹과 같은 문자가 0번 이상 반복
- `g`: 전역 검색

**장점**

- 코드 양이 대폭 줄어듬
- 정규표현식 패턴 자체가 "연속된 같은 문자" 개념을 표현

**단점**

- 정규표현식의 오버헤드로 다소 느린 성능
- 정규표현식에 익숙하지 않으면 코드를 이해하기 어려움

#### Solution 3: RLE 명시적 구현 (Run-Length Encoding)

Run-Length Encoding을 명시적인 데이터 구조로 표현한 방법입니다.

```typescript
// 1단계: 문자열을 RLE 배열로 변환
// "111221" → [{count: 3, digit: "1"}, {count: 2, digit: "2"}, {count: 1, digit: "1"}]
const rleArray = encodeRLE(current);

// 2단계: RLE 배열을 "개수+숫자" 문자열로 변환
// [{count: 3, digit: "1"}] → "31"
current = decodeRLE(rleArray);
```

**장점**

- 각 단계의 명확한 분리
- 중간 단계를 확인하기 쉬워서 디버깅이 용이해짐
- 확장 가능한 구조 (예: 압축률 계산, 통계 수집 등)

**단점**:

- 중간 배열 생성으로 메모리 사용량 증가
- 코드가 길어짐

## 기술 스택

- **TypeScript** - 타입 안전성을 보장하는 언어 선택
- **Jest** - 가장 대중적인 TypeScript 테스트 프레임워크

## 프로젝트 구조

```
src/
├── index.ts                 # 개미 수열 출력 유틸리티 (4~49번째 항)
├── solutions.ts             # 솔루션 모듈 export
├── solution1-iterative.ts   # Solution 1: 반복문 기반
├── solution2-regex.ts       # Solution 2: 정규표현식 기반
├── solution3-rle.ts         # Solution 3: RLE 명시적 구현
└── utils.ts                 # 공통 유틸리티 (getMiddleTwoDigits)

test/
├── lookAndSay.test.ts       # 솔루션 검증 테스트
└── helper.ts                # 테스트 헬퍼
```

## 실행 방법

### 설치

```bash
npm install
```

### 개발 모드 실행 (4~49번째 항 출력)

```bash
npm run dev
```

### 테스트 실행

```bash
npm test                # 모든 테스트 실행
npm run test:watch      # watch 모드
npm run test:coverage   # 커버리지 확인
```
