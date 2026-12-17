// jinanomu.com — 전지나 노무사 개인 홈페이지 기본 정보
// 문구는 웍스 「3. 문구/공식문장 (확정본).md」의 [C]·[D-개인]을 그대로 쓴다. 새 문장을 만들지 않는다.

export const site = {
  url: 'https://jinanomu.com',
  name: '전지나 노무사',
  title: '전지나 노무사 | 산업안전·산재보상·직장 내 괴롭힘 공인노무사',
  tagline: '일터의 문제를 법과 기록으로 푸는 노무사', // 2026-10-01 대표 확정
  // [C] 개인형 — 프로필·구조화 데이터 (원문 그대로)
  intro:
    '전지나 노무사는 산업안전·중대재해, 산재보상, 직장 내 괴롭힘 분야를 중심으로 활동하는 공인노무사로, 노무법인 전승의 대표이며 충청남도 갑질·괴롭힘 예방 안심노무사다.',
  // [C-경어] — 독자에게 말을 거는 자리
  introPolite:
    '전지나 노무사는 산업안전·중대재해, 산재보상, 직장 내 괴롭힘 분야를 중심으로 활동하는 공인노무사로, 노무법인 전승의 대표이며 충청남도 갑질·괴롭힘 예방 안심노무사입니다.',
  // [D-개인]
  shortLine1: '노무법인 전승 대표 · 충남 갑질·괴롭힘 예방 안심노무사',
  shortLine2: '산업안전·중대재해 | 산재보상 | 직장 내 괴롭힘 조사',
  photo: '/jeon-jina-illust.webp', // 2026-10-01 대표 제공 일러스트
  photoReal: '/jeon-jina.jpg', // 프로필 자료(내려받기)용 실사
  email: 'jjn@hrjs.co.kr', // 2026-10-01 공개 결정
  tel: '041-417-1915',
  telHref: 'tel:041-417-1915',
  kakao: 'http://pf.kakao.com/_AxmxdJn',
  expert: 'https://m.expert.naver.com/expert/profile/home?storeId=100000347',
  firm: { name: '노무법인 전승', url: 'https://jeonseung.co.kr' },
  address: {
    full: '충남 천안시 동남구 청수9로 1, 7층 703호 (청당동, 청오법조빌딩)',
    street: '청수9로 1, 7층 703호',
    locality: '천안시 동남구',
    region: '충청남도',
    postal: '31198',
    map: 'https://g.page/r/CXpdPSZ6A4y9EBM',
  },
  quals: ['공인노무사', '산업안전기사', 'ISO45001 심사원', 'ESG 심사원'],
  fields: [
    {
      id: 'safety',
      label: '산업안전·중대재해',
      lead: '작업중지 해제, 안전보건관리체계, 위험성평가, 산업안전감독 대응',
      href: 'https://jeonseung.co.kr/services/industrial-safety/',
    },
    {
      id: 'sanjae',
      label: '산재보상',
      lead: '소음성 난청·직업성 암·뇌심혈관 질환, 유족급여, 불승인 심사청구',
      href: 'https://sanjae.jinanomu.com/',
    },
    {
      id: 'harassment',
      label: '직장 내 괴롭힘',
      lead: '외부 조사 위탁, 조사보고서, 고충심의, 예방교육',
      href: 'https://jeonseung.co.kr/services/workplace-harassment/',
    },
    {
      id: 'dismissal',
      label: '부당해고·부당징계 구제신청',
      lead: '노동위원회 구제신청(초심·재심), 해고·징계 절차 자문, 임금체불 등 노동사건',
      href: 'https://jeonseung.co.kr/services/case-representation/',
    },
  ],
};

// 이수 교육 — Person.hasCredential 에서 quals 뒤에 붙인다(화면 표시는 /activities/ 연혁).
// 법인 홈 lib/person.ts · 산재 lib/person.ts 의 PERSON_CREDENTIALS 와 같은 내용을 유지한다(quals + 이 목록).
// 수료번호는 넣지 않는다(대표 지시 2026-10-23). 수료증 이미지는 번호를 가려 /certificates/ 에 둔다(대표 허락 10-23).
export const trainingCredentials = [
  {
    '@type': 'EducationalOccupationalCredential',
    name: '생애주기별 노동교육 전문가 인증',
    credentialCategory: 'certificate',
    recognizedBy: { '@type': 'Organization', name: '한국고용노동교육원' },
    dateCreated: '2026-11-27',
  },
  {
    '@type': 'EducationalOccupationalCredential',
    name: '제4기 직장 내 괴롭힘 조사실무과정(법률전문가) 수료',
    credentialCategory: 'certificate',
    recognizedBy: { '@type': 'Organization', name: '한국고용노동교육원' },
    dateCreated: '2026-10-20',
  },
];

// 외부 채널 — Person.sameAs 와 연락 페이지에 함께 쓴다.
export interface Channel {
  id: string;
  label: string;
  desc: string;
  url: string;
  kind: 'site' | 'blog' | 'naver' | 'contact' | 'profile';
  tile: string; // 목록 타일에 쓰는 짧은 글자
}

export const channels: Channel[] = [
  { id: 'firm', label: '노무법인 전승 홈페이지', desc: '업무 분야·구성원·인사이트', url: 'https://jeonseung.co.kr/', kind: 'site', tile: '전승' },
  { id: 'blog', label: '전지나 노무사 블로그', desc: '사업주·인사담당자를 위한 노동법 실무 글 · 주 3회', url: 'https://blog.jinanomu.com/', kind: 'blog', tile: '글' },
  { id: 'sanjae', label: '산재보상 안내 사이트', desc: '상병별·직종별 산재 인정기준과 청구 절차', url: 'https://sanjae.jinanomu.com/', kind: 'site', tile: '산재' },
  { id: 'naver-official', label: '네이버 블로그(법인 소식)', desc: '위촉·교육·활동 소식', url: 'https://blog.naver.com/cplajjn', kind: 'naver', tile: 'N' },
  { id: 'naver-sanjae', label: '네이버 블로그(산재)', desc: '산재보상 사례와 안내', url: 'https://blog.naver.com/jslaborlaw', kind: 'naver', tile: 'N' },
  { id: 'naver-hr', label: '네이버 블로그(인사노무)', desc: '인사·노무, 직장 내 괴롭힘', url: 'https://blog.naver.com/jshr1915', kind: 'naver', tile: 'N' },
  { id: 'threads', label: '스레드 @jinanomu', desc: '노동법 질문 한 줄 · 주 3회(월·수·금)', url: 'https://www.threads.com/@jinanomu', kind: 'blog', tile: '@' },
  { id: 'expert', label: '네이버 엑스퍼트', desc: '유료 노동법 상담', url: 'https://m.expert.naver.com/expert/profile/home?storeId=100000347', kind: 'contact', tile: '엑스퍼트' },
  { id: 'kakao', label: '카카오톡 채널', desc: '상담 문의', url: 'http://pf.kakao.com/_AxmxdJn', kind: 'contact', tile: '톡' },
  { id: 'naver-people', label: '네이버 인물정보', desc: '공인노무사 전지나 프로필', url: 'https://search.naver.com/search.naver?where=nexearch&sm=tab_etc&mra=bjky&pkid=1&os=18815819&qvt=0&query=%EA%B3%B5%EC%9D%B8%EB%85%B8%EB%AC%B4%EC%82%AC%EC%A0%84%EC%A7%80%EB%82%98%20%ED%94%84%EB%A1%9C%ED%95%84', kind: 'profile', tile: '인물' },
  { id: 'linkedin', label: '링크드인', desc: '경력·보유기술', url: 'https://www.linkedin.com/in/%EC%A7%80%EB%82%98-%EC%A0%84-226639440/', kind: 'profile', tile: 'in' },
  { id: 'remember', label: '리멤버 프로필', desc: '경력·전문분야', url: 'https://connect.rememberapp.co.kr/profile/382233', kind: 'profile', tile: '리멤버' },
  { id: 'lawsee', label: '로시컴 전문가 프로필', desc: '노동법 전문가 디렉터리', url: 'https://www.lawsee.com/expert/cplajjn', kind: 'profile', tile: '로시' },
  { id: 'gbp', label: '구글 비즈니스 프로필', desc: '천안 본사 위치·리뷰', url: 'https://g.page/r/CXpdPSZ6A4y9EBM', kind: 'profile', tile: 'G' },
];

export const sameAs = channels.map((c) => c.url);

// 첫 화면 숫자 — 웍스 「공식문장 (확정본)」 "공개 가능한 실적 수치" 범위 안에서만. 텍스트 전용(구조화 데이터 금지).
export const numbers = [
  { n: '18', label: '위촉·위원' },
  { n: '300+', label: '자문 기업' },
  { n: '4,000+', label: '상담·사건' },
];
export const numbersNote = '기준: 2026년 9월';

// 첫 화면 안내판 — 니즈별 출구. 업무 설명은 여기서 쓰지 않고 법인 홈으로 보낸다.
export interface BoardItem {
  t: string;
  href: string;
  primary?: boolean;
}
export const board: { label: string; items: BoardItem[] }[] = [
  {
    label: '상담하기',
    items: [
      { t: '전화 041-417-1915', href: 'tel:041-417-1915', primary: true },
      { t: '카카오톡 채널', href: 'http://pf.kakao.com/_AxmxdJn' },
      { t: '네이버 엑스퍼트', href: 'https://m.expert.naver.com/expert/profile/home?storeId=100000347' },
      { t: '이메일', href: 'mailto:jjn@hrjs.co.kr' },
      { t: '천안 사무소 지도', href: 'https://g.page/r/CXpdPSZ6A4y9EBM' },
    ],
  },
  {
    label: '법인·업무',
    items: [
      { t: '노무법인 전승 홈페이지', href: 'https://jeonseung.co.kr/', primary: true },
      { t: '산재보상 안내', href: 'https://sanjae.jinanomu.com/' },
      { t: '근로감독 대응', href: 'https://jeonseung.co.kr/services/labor-inspection/' },
      { t: '직장 내 괴롭힘 조사', href: 'https://jeonseung.co.kr/services/workplace-harassment/' },
      { t: '산업안전·중대재해', href: 'https://jeonseung.co.kr/services/industrial-safety/' },
      { t: '부당해고·부당징계 구제신청', href: 'https://jeonseung.co.kr/services/case-representation/' },
    ],
  },
  {
    label: '글·채널',
    items: [
      { t: '전지나 노무사 블로그', href: 'https://blog.jinanomu.com/', primary: true },
      { t: '네이버 블로그 · 소식', href: 'https://blog.naver.com/cplajjn' },
      { t: '네이버 블로그 · 산재', href: 'https://blog.naver.com/jslaborlaw' },
      { t: '네이버 블로그 · 인사노무', href: 'https://blog.naver.com/jshr1915' },
      { t: '스레드 @jinanomu', href: 'https://www.threads.com/@jinanomu' },
      { t: '글 모아보기', href: '/writing/' },
    ],
  },
  {
    label: '활동·의뢰',
    items: [
      { t: '강의·출강 의뢰', href: '/lectures/', primary: true },
      { t: '위촉·활동', href: '/activities/' },
      { t: '언론 보도', href: '/press/' },
      { t: '프로필 자료', href: '/about/#profile-kit' },
    ],
  },
];

// 「어떤 도움이 필요하세요?」 — 니즈별 입구. 설명은 상황과 다음 행동만, 업무 소개는 연결된 곳에서.
export interface Route {
  kicker: string;
  title: string;
  desc: string;
  btn: string;
  href: string;
  btn2?: string; // 두 번째 입장(근로자/사업주)용 버튼
  href2?: string;
}
export const routes: Route[] = [
  {
    kicker: '급한 사건',
    title: '노동청 신고·노동위원회·근로감독 통지를 받았을 때',
    desc: '출석 일정과 제출 자료, 먼저 정리할 기록을 통화로 짚어 드립니다. 당일 연락이 어려우면 카카오톡으로 상황을 남겨 주세요.',
    btn: '전화 041-417-1915',
    href: 'tel:041-417-1915',
  },
  {
    kicker: '산재보상',
    title: '사고·질병 산재 신청과 심사청구',
    desc: '소음성 난청·직업성 암·뇌심혈관 질환·유족급여. 상병별 인정기준과 준비 자료, 불승인 뒤 심사청구 절차를 안내 사이트에 정리했습니다.',
    btn: '산재보상 안내',
    href: 'https://sanjae.jinanomu.com/',
  },
  {
    kicker: '직장 내 괴롭힘',
    title: '객관적이고 공정한 조사에 도움이 필요할 때',
    desc: '외부 조사자 위탁, 조사 인터뷰와 보고서, 보호조치와 징계 심의까지 절차별로 맡습니다. 대표가 행위자로 신고된 경우도 포함합니다.',
    btn: '괴롭힘 조사 센터',
    href: 'https://jeonseung.co.kr/services/workplace-harassment/',
  },
  {
    kicker: '노동위원회 사건 · 부당해고·부당징계 구제신청',
    title: '해고·징계·전보를 당한 근로자도, 구제신청을 받은 회사도',
    desc: '[근로자] 해고된 날부터 3개월 안에 노동위원회에 구제신청을 해야 하고, 해고 사유와 절차를 다툴 기록을 먼저 모읍니다. [회사] 답변서와 심문회의를 준비하고 화해·금전보상 명령까지 염두에 둡니다. 초심·재심 모두 대리합니다.',
    btn: '근로자 · 구제신청 절차 안내',
    href: 'https://jeonseung.co.kr/insights/budanghaego-guje-sincheong-3gaewol/',
    btn2: '회사 · 노동사건 센터',
    href2: 'https://jeonseung.co.kr/services/case-representation/',
  },
  {
    kicker: '근로감독',
    title: '고용노동청 근로감독(노동감독) 대응',
    desc: '2026년 감독 확대에 맞춘 사전 점검 항목, 통지 뒤 10일 동안 할 일, 12월 시행 노동감독관 직무집행법까지. 업무 페이지와 글 시리즈로 이어집니다.',
    btn: '근로감독 대응',
    href: 'https://jeonseung.co.kr/services/labor-inspection/',
  },
  {
    kicker: '산업안전·중대재해',
    title: '산업안전·중대재해 등 사망사고에 대한 사업주 대응이 필요할 때',
    desc: '사고 직후 작업중지·감독 대응부터 위험성평가와 안전보건관리체계 재정비까지. 산업안전보건공단 컨설팅 4년 연속 수행(2025년 A등급)한 방식으로 봅니다.',
    btn: '산업안전 센터',
    href: 'https://jeonseung.co.kr/services/industrial-safety/',
  },
  {
    kicker: '사업주 실무',
    title: '취업규칙·해고 절차·급여·평가제도 점검',
    desc: '상담에서 들은 질문을 법령 원문과 대조해 쓴 글입니다. 사업주와 인사담당자가 바로 확인할 수 있게 한 글에 한 질문만 다룹니다.',
    btn: '전지나 노무사 블로그',
    href: 'https://blog.jinanomu.com/',
  },
  {
    kicker: '강의·출강',
    title: '예방교육·관리자 노동법·조사 실무 교육',
    desc: '직장 내 괴롭힘·성희롱 예방교육, 중대재해처벌법, 신입 실무자 노동법. 대상과 시간에 맞춰 구성안과 견적을 보내 드립니다.',
    btn: '주제와 의뢰 방법',
    href: '/lectures/',
  },
  {
    kicker: '위촉·심의',
    title: '위원·조사관·컨설턴트 위촉과 심의 참여',
    desc: '고충·징계·감사·인권경영·경영평가 위원과 갑질 상담 조사관으로 참여해 온 이력입니다. 위촉 공문과 프로필 자료는 이메일로 받습니다.',
    btn: '활동 이력 · 이메일',
    href: '/activities/',
  },
];

export const nav = [
  { href: '/about/', label: '소개' },
  { href: '/writing/', label: '글' },
  { href: '/activities/', label: '활동·위촉' },
  { href: '/lectures/', label: '강의·출강' },
  { href: '/press/', label: '언론' },
  { href: '/contact/', label: '연락' },
];

export function fmtDate(d: string): string {
  const [y, m, day] = d.split('-');
  if (!m) return `${y}년`;
  if (!day) return `${y}년 ${Number(m)}월`;
  return `${y}년 ${Number(m)}월 ${Number(day)}일`;
}
