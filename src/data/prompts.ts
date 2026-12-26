type Credit = { name: string; date: string; url?: string };

export type Prompt = {
  slug: string;
  name: string;
  when: string;
  why: string;
  caution?: string;
  source: string;
  original?: { text: string; by: Credit };
};

export type Group = { id: string; name: string; prompts: Prompt[] };

const delusional: Credit = {
  name: 'Lauren Tan (@poteto)',
  date: '2026-11-28',
  url: 'https://x.com/poteto/status/2126754224843473374',
};
const demo: Credit = { name: 'Lauren Tan', date: '2026-11-14' };

export const groups: Group[] = [
  {
    id: 'push',
    name: '끝까지 밀어붙이기',
    prompts: [
      {
        slug: '100x-faster',
        name: '100배 빠르게',
        when: '느린 함수, 느린 화면, 오래 걸리는 빌드',
        why: '"빠르게"는 한 줄 고치고 끝나기 쉽다. "100배"는 구조부터 다시 보게 한다.',
        caution: '100배는 방향이지 합격선이 아니다. 이미 빠른 코드라면 몇 배에서 멈추는 게 정상이다.',
        source: '직접 쓴 것, 첫 문장은 poteto 글에서',
        original: { text: 'make this 100x faster', by: delusional },
      },
      {
        slug: 'half-the-code',
        name: '코드 절반으로',
        when: '기능은 그대로인데 코드만 불어난 저장소',
        why: '"정리해 줘"는 포맷만 바뀐다. 절반이라고 하면 없어도 되는 것을 찾는다.',
        caution: '테스트가 없는 곳은 3번 전에 지금 동작을 고정하는 테스트부터 쓰게 한다.',
        source: 'poteto 글에서',
        original: { text: 'delete half the codebase without breaking anything', by: delusional },
      },
      {
        slug: 'every-bug-a-test',
        name: '고친 버그 다시는 안 보기',
        when: '비슷한 버그가 자꾸 돌아올 때',
        why: '버그 하나에 테스트 하나는 그 버그만 막는다. 규칙을 검사하면 사촌까지 막는다.',
        source: 'poteto 글에서',
        original: { text: 'turn every bug we\'ve ever fixed into a property test', by: delusional },
      },
      {
        slug: 'hidden-invariants',
        name: '숨은 규칙 찾기',
        when: '오래된 코드를 이어받았을 때, 크게 고치기 전에',
        why: '크게 고칠 때 사고는 문서에 없는 규칙에서 난다.',
        source: 'poteto 글에서',
        original: { text: 'find all implicit invariants, formally prove them or find counterexamples', by: delusional },
      },
    ],
  },
  {
    id: 'standard',
    name: '기준 끌어올리기',
    prompts: [
      {
        slug: 'linear-grade-ui',
        name: 'Linear급 화면',
        when: '동작은 하는데 어딘가 허술한 화면',
        why: '이름만 대면 AI가 아는 기준을 꺼내 오고, 항목으로 번역시키면 확인할 수 있는 기준이 된다.',
        source: '직접 쓴 것 (해커톤에서 쓴 스킬의 품질 기준)',
      },
      {
        slug: 'forbes-top-10',
        name: '포브스 TOP 10에 납품',
        when: '스펙이나 기획서가 뻔한 CRUD로 끝날 때',
        why: '높은 기준은 몰라서 못 적은 기능을 꺼내 준다. (제안) 표시가 없으면 스펙이 멋대로 불어난다.',
        source: '직접 쓴 것 (해커톤에서 쓴 스킬의 품질 기준)',
      },
      {
        slug: 'learn-from-the-best',
        name: '잘 만든 것부터 읽히기',
        when: '내가 잘 모르는 분야의 시스템을 만들 때',
        why: '모르는 건 요구사항에 못 적는다. 이미 풀어 본 제품들이 대신 적어 준다.',
        caution: '1번 표의 추정은 AI가 그럴듯하게 쓴 말일 수 있다. 결정에 쓰는 칸은 직접 확인한다.',
        source: '새로 씀 (HR 시스템을 만들 때의 방식)',
      },
    ],
  },
  {
    id: 'explain',
    name: '빈틈없이 설명하기',
    prompts: [
      {
        slug: 'ask-me-first',
        name: '좋은 게 뭔지 되묻기',
        when: '"좋은 거 만들어 줘"라고 쓰려던 순간',
        why: '맘에 안 드는 결과는 대부분 말해 주지 않은 결정에서 나온다.',
        source: '새로 씀',
      },
      {
        slug: 'spec-first',
        name: '스펙부터, 코드는 나중에',
        when: '하루 이상 걸릴 기능을 맡길 때',
        why: '화면, 흐름, API가 정해지면 AI가 벗어날 곳이 없다.',
        caution: '확정 전에 진짜 읽는다. 안 읽고 넘긴 한 단어가 문서 전체로 퍼진다.',
        source: '직접 쓴 것 (해커톤에서 쓴 스킬을 한 장으로 줄임)',
      },
    ],
  },
  {
    id: 'prove',
    name: '증명시키기',
    prompts: [
      {
        slug: 'verify-against-spec',
        name: '새 눈으로 대조하기',
        when: '구현이 끝났다고 할 때마다, 반드시 새 세션에서',
        why: '만든 세션은 자기 코드에 후하다. 해커톤에서 새 세션 검증 26번 중 20번에서 고칠 것이 나왔다.',
        caution: '끝없이 돌지 않게 횟수를 정한다. 우리는 3번까지만 돌렸다.',
        source: '직접 쓴 것 (해커톤에서 쓴 스킬을 한 장으로 줄임)',
      },
      {
        slug: 'come-back-with-a-demo',
        name: '물어보지 말고 데모로',
        when: '될지 안 될지 회의만 길어질 때',
        why: '데모 하나가 한 시간짜리 토론을 끝낸다.',
        source: 'poteto 글에서',
        original: { text: 'don\'t ask if you should do the thing. do it, then come back with a demo or something tangible', by: demo },
      },
    ],
  },
  {
    id: 'win',
    name: '1등 하기',
    prompts: [
      {
        slug: 'win-the-pitch',
        name: '나는 1등을 할 건데',
        when: '발표, 제안, 공모전',
        why: '"발표 자료 만들어 줘"는 요약이 나온다. 기준표를 주면 점수를 받으러 간다.',
        caution: '"내가 준 자료에 있는 것만"이라는 조건을 빼면 있지도 않은 시장 규모와 기술이 들어간다. 우리는 겪었다.',
        source: '새로 씀 (해커톤 발표 자료를 만든 방식)',
      },
    ],
  },
];

const raw = import.meta.glob('../prompts/*.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const texts: Record<string, string> = Object.fromEntries(
  Object.entries(raw).map(([path, text]) => [path.split('/').pop()!.replace('.txt', ''), text.trimEnd()]),
);
