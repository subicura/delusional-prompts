type Credit = { name: string; date: string; url?: string };

export type Prompt = {
  slug: string;
  name: string;
  when: string;
  why: string;
  caution?: string;
  source?: string;
  original?: { text: string; by: Credit };
};

export type Group = { id: string; name: string; short: string; prompts: Prompt[] };

const delusional: Credit = {
  name: 'Lauren Tan (@poteto)',
  date: '2026-11-28',
  url: 'https://x.com/poteto/status/2126754224843473374',
};
const demo: Credit = { name: 'Lauren Tan', date: '2026-11-14' };
const theo: Credit = {
  name: 'Theo (@theo)',
  date: '2026-12-24',
  url: 'https://x.com/theo/status/2136193758953976207',
};

export const groups: Group[] = [
  {
    id: 'push',
    name: '목표 크게 잡기',
    short: '목표',
    prompts: [
      {
        slug: '100x-faster',
        name: '100배 빠르게 만들기',
        when: '함수나 화면이 느릴 때, 빌드가 오래 걸릴 때',
        why: '“빠르게 해 줘”라고만 하면 조금 고치고 끝나기 쉽습니다. “100배”라고 하면 구조부터 다시 살펴보게 됩니다.',
        caution: '100배는 목표일 뿐, 꼭 채워야 하는 숫자는 아닙니다. 이미 빠른 코드라면 몇 배만 빨라져도 충분합니다.',
        source: '첫 문장은 poteto의 글에서 가져왔습니다.',
        original: { text: 'make this 100x faster', by: delusional },
      },
      {
        slug: 'hidden-10x-win',
        name: '숨은 10배 찾기',
        when: '앱이 느린데 어디가 문제인지 모를 때',
        why: '“더 빨라질 곳이 있을까?”라고 물으면 몇 군데만 보고 끝내기 쉽습니다. 이미 누가 찾았다고 하면 쉽게 멈추지 않고 계속 찾게 됩니다. 그래도 멈추면 “다 훌륭한데, 친구 말로는 그게 아니래. 계속 찾아 줘”라고 보내 보세요.',
        caution: '친구 이야기는 지어낸 것이라, 10배 빨라질 곳이 정말 있다는 뜻은 아닙니다. 오래 돌면 토큰을 많이 쓰니 언제 멈출지 미리 정해 두세요.',
        source: 'Theo의 글에 나온 프롬프트를 한글로 줄여 옮겼습니다. 원문은 이 글을 AI가 다른 AI에게 보내게 하는데, 여기서는 바로 보낼 수 있게 고쳤습니다. Theo는 Shopify CEO 토비 뤼트케(@tobi)의 프롬프트를 참고했다고 합니다.',
        original: { text: 'My friend looked at this app and said there\'s a 10x+ performance win hiding in the runtime. Find it.', by: theo },
      },
      {
        slug: 'half-the-code',
        name: '코드 절반으로 줄이기',
        when: '기능은 그대로인데 코드만 계속 늘어날 때',
        why: '“정리해 줘”라고 하면 모양만 바뀌기 쉽습니다. “절반으로”라고 하면 없어도 되는 코드를 찾게 됩니다.',
        caution: '테스트가 없는 코드라면, 지우기 전에 지금 동작을 확인하는 테스트부터 만들어 달라고 하세요.',
        source: 'poteto의 글에 나온 예시를 한글로 풀어 썼습니다.',
        original: { text: 'delete half the codebase without breaking anything', by: delusional },
      },
      {
        slug: 'every-bug-a-test',
        name: '같은 버그 막기',
        when: '비슷한 버그가 계속 생길 때',
        why: '버그마다 테스트를 하나씩 만들면 그 버그만 막을 수 있습니다. 규칙을 검사하면 비슷한 버그까지 막을 수 있습니다. property test는 여러 값을 자동으로 넣어 보며 규칙이 지켜지는지 확인하는 테스트입니다.',
        source: 'poteto의 글에 나온 예시를 한글로 풀어 썼습니다.',
        original: { text: 'turn every bug we\'ve ever fixed into a property test', by: delusional },
      },
      {
        slug: 'hidden-invariants',
        name: '숨은 규칙 찾기',
        when: '오래된 코드를 맡았을 때, 코드를 크게 고치기 전에',
        why: '문서에 없는 규칙을 모르고 고치면 문제가 생기기 쉽습니다. 규칙을 먼저 찾아 두면 더 안전하게 고칠 수 있습니다.',
        source: 'poteto의 글에 나온 예시를 한글로 풀어 썼습니다.',
        original: { text: 'find all implicit invariants, formally prove them or find counterexamples', by: delusional },
      },
    ],
  },
  {
    id: 'standard',
    name: '완성도 높이기',
    short: '완성도',
    prompts: [
      {
        slug: 'linear-grade-ui',
        name: 'Linear급 화면 만들기',
        when: '동작은 하지만 완성도가 아쉬운 화면이 있을 때',
        why: 'AI가 잘 아는 제품 이름을 말하면 원하는 수준을 쉽게 전할 수 있습니다. 그 수준을 목록으로 적게 하면 하나씩 확인할 수도 있습니다.',
      },
      {
        slug: 'forbes-top-10',
        name: '포브스 TOP 10 수준으로 다듬기',
        when: '스펙이나 기획서가 너무 평범할 때',
        why: '기준을 높이면 미처 생각하지 못한 기능까지 제안받을 수 있습니다. (제안) 표시를 붙이게 하면 요청하지 않은 기능이 섞여 들어가지 않습니다.',
      },
      {
        slug: 'learn-from-the-best',
        name: '잘 만든 제품부터 살펴보기',
        when: '잘 모르는 분야의 시스템을 만들 때',
        why: '잘 모르는 분야는 무엇이 필요한지 적기 어렵습니다. 이미 잘 만든 제품을 살펴보면 필요한 기능을 알 수 있습니다.',
        caution: 'AI가 추정한 내용은 틀릴 수 있습니다. 중요한 결정에 쓸 내용은 직접 확인하세요.',
      },
    ],
  },
  {
    id: 'explain',
    name: '자세히 설명하기',
    short: '설명',
    prompts: [
      {
        slug: 'ask-me-first',
        name: '먼저 질문받기',
        when: '“좋은 거 만들어 줘”라고 쓰려고 할 때',
        why: '결과가 마음에 들지 않는 이유는 대부분 원하는 것을 말하지 않았기 때문입니다. 먼저 질문을 받으면 빠뜨린 내용을 채울 수 있습니다.',
      },
      {
        slug: 'spec-first',
        name: '코드보다 스펙 먼저 쓰기',
        when: '하루 이상 걸리는 기능을 맡길 때',
        why: '화면, 사용 순서, API를 미리 정해 두면 AI가 생각과 다르게 만드는 일이 줄어듭니다.',
        caution: '확정하기 전에 꼭 직접 읽어 보세요. 잘못된 단어 하나를 그냥 넘기면 다른 문서에도 계속 따라 들어갑니다.',
      },
    ],
  },
  {
    id: 'prove',
    name: '결과 확인하기',
    short: '확인',
    prompts: [
      {
        slug: 'verify-against-spec',
        name: '스펙대로 됐는지 확인하기',
        when: 'AI가 다 만들었다고 할 때마다, 꼭 새 세션에서',
        why: '코드를 만든 세션은 자기 코드의 문제를 놓치기 쉽습니다. 해커톤에서 새 세션으로 26번 검증했고, 그중 20번에서 고칠 것이 나왔습니다.',
        caution: '끝없이 반복하지 않도록 횟수를 정해 두세요. 저희는 3번까지만 했습니다.',
      },
      {
        slug: 'come-back-with-a-demo',
        name: '말 대신 데모로 보기',
        when: '될지 안 될지 이야기만 길어질 때',
        why: '데모를 직접 써 보면 긴 회의 없이도 계속할지 정할 수 있습니다.',
        source: 'poteto의 글에 나온 예시를 한글로 풀어 썼습니다.',
        original: { text: 'don\'t ask if you should do the thing. do it, then come back with a demo or something tangible', by: demo },
      },
    ],
  },
];

const raw = import.meta.glob('../prompts/*.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const texts: Record<string, string> = Object.fromEntries(
  Object.entries(raw).map(([path, text]) => [path.split('/').pop()!.replace('.txt', ''), text.trimEnd()]),
);
