/**
 * ============================================================================
 * DANARI AI & PROJECTS DATA (확장형 프로젝트 데이터)
 * ============================================================================
 * 앞으로 새로운 웹사이트나 AI 프로젝트를 추가할 때는
 * 아래 `projects` 배열의 맨 앞(또는 원하는 위치)에 객체 1개만 추가하시면
 * 홈페이지의 카테고리 탭, 개수 카운트, 검색, 목록이 자동으로 반영됩니다.
 *
 * [새 사이트 추가 예시]
 * {
 *   id: "new-site-id",
 *   title: "새 서비스 이름",
 *   category: "web",               // 'a2a' | 'web' | 'os' | 'finance' | 'automation' | 'commerce'
 *   url: "https://newsite.co.kr",  // 공개 사이트 주소 (비공개/내부 시스템이면 null)
 *   summary: "목록에 표시되는 한 줄 핵심 요약",
 *   description: "자세히 보기 클릭 시 펼쳐지는 상세 설명",
 *   featured: true                 // 주요 서비스 표시 여부 (선택)
 * },
 * ============================================================================
 */
window.DANARI_PORTFOLIO_DATA = {
  hub: {
    title: "DANARI UNIVERSE",
    url: "https://www.danari.net",
    domainLabel: "danari.net",
    summary: "풍요 · 행복 · 돈, 인간의 삶은 모두 다 나아진다라는 철학으로 연결된 다나리 프로젝트 허브",
    description: "AI Business OS, 웹 플랫폼, 퀀트·블록체인, 멀티 에이전트 자동화, 이커머스까지 다나리 생태계의 모든 웹사이트와 시스템을 한곳에서 탐색할 수 있습니다."
  },

  categories: [
    { id: "all", label: "전체" },
    { id: "a2a", label: "A2A & MCP" },
    { id: "web", label: "Web Platforms" },
    { id: "os", label: "AI Business OS" },
    { id: "finance", label: "Quant & Web3" },
    { id: "automation", label: "Automation Agents" },
    { id: "commerce", label: "E-Commerce" }
  ],

  projects: [
    {
      id: "danari-lounge",
      title: "로컬 에이전트 라운지 (Danari Lounge)",
      category: "a2a",
      url: "https://lounge.danari.net/",
      summary: "개인 비서 에이전트가 검증하고 예약하는 A2A 로컬 네트워킹 라운지",
      description: "개인 비서 에이전트 간 프라이버시 교차 검증, 현재 위치와 두 지점 중간 권역 자동 탐색 로컬 매장 추천, 노쇼 방지 조건부 에스크로 예약을 제공하는 A2A 로컬 네트워킹 서비스입니다.",
      featured: true
    },
    {
      id: "danari-hub",
      title: "A2A Procurement Hub",
      category: "a2a",
      url: "https://hub.danari.net/",
      summary: "AI 구매 에이전트가 비교·협상·에스크로 정산까지 수행하는 B2B 도매·외주 거래소",
      description: "AI 구매 에이전트가 KYA 신원·한도 검증, AEO·GEO 1단위 환산 단가 랭킹, 자동 할인 협상, 조건부 에스크로(Fiat/USDC x402) 및 회계 영수증 발급까지 자율 수행하는 B2B 거래소입니다.",
      featured: true
    },
    {
      id: "danari-gateway",
      title: "마을비서 (LocalAgent Gateway)",
      category: "a2a",
      url: "https://gateway.danari.net/",
      summary: "로컬 매장 예약을 AI 에이전트 1순위로 연결하는 AEO·GEO 및 원격 MCP 게이트웨이",
      description: "전화·카톡으로만 받던 단체 룸 식당, 공간 대관, 입주청소 등 로컬 매장을 Gemini·Claude·ChatGPT 같은 AI 에이전트가 1순위로 검색·견적·가예약할 수 있게 연결하는 게이트웨이입니다.",
      featured: true
    },
    {
      id: "danari-b2b",
      title: "도매브릿지 (AgentBridge B2B)",
      category: "a2a",
      url: "https://b2b.danari.net/",
      summary: "도매 단가표를 원격 MCP 서버로 변환해 AI 구매 에이전트 발주를 연결하는 B2B 미들웨어",
      description: "국내 B2B 도매·제조업체의 비정형 단가표를 AEO·GEO 카탈로그와 원격 MCP 서버(/api/mcp)로 자동 변환하여 AI 구매 에이전트의 검색·견적·발주를 바로 연결합니다.",
      featured: true
    },
    {
      id: "danari",
      title: "Danari",
      category: "web",
      url: "https://danari.co.kr",
      summary: "다나리 통합 브랜드 및 실시간 한국 주식 분석 포털 허브",
      description: "한국의 전종목 주식을 실시간 변하는 경제환경에 맞춰 평가·분석하고, 목표가격을 산출하여 투자 판단에 도움을 제공하는 핵심 웹 포털입니다.",
      featured: true
    },
    {
      id: "spotreels",
      title: "Spotreels",
      category: "web",
      url: "https://spotreels.co.kr",
      summary: "소상공인을 위한 AI 숏폼·릴스 홍보영상 100% 자동 제작 플랫폼",
      description: "최소의 비용으로 소상공인과 자영업자들의 홍보를 위해 100% 자동으로 홍보 동영상을 제작하고 업로드하는 AI 영상 큐레이션·발행 서비스입니다.",
      featured: true
    },
    {
      id: "blogfit",
      title: "BlogFit",
      category: "web",
      url: "https://blogfit.co.kr",
      summary: "블로그 수익화 및 맞춤형 SEO 콘텐츠 자동 최적화 솔루션",
      description: "최소의 비용으로 소상공인과 자영업자들의 홍보를 위해 블로그 포스팅과 홍보 동영상을 자동 제작하고 업로드하는 콘텐츠 마케팅 서비스입니다."
    },
    {
      id: "gofortuneai",
      title: "GoFortune AI",
      category: "web",
      url: "https://gofortuneai.com",
      summary: "글로벌 영어·스페인어 AI 사주·운세·라이프 컨설팅 플랫폼",
      description: "영어와 스페인어로 K-pop, K-food, K-culture와 한국 명리학을 근간으로 서양인의 명리·운세 분석 및 라이프 컨설팅을 제공하는 글로벌 SaaS 웹서비스입니다."
    },
    {
      id: "fortuneai-kr",
      title: "Fortune AI Korea",
      category: "web",
      url: "https://fortuneai.co.kr",
      summary: "국내 맞춤형 AI 사주명리 및 타로 인터랙티브 서비스",
      description: "국내 사용자를 위한 심층 사주풀이, 궁합, 타로 카드 리딩을 제공하는 대화형 AI 운세·명리 서비스입니다."
    },
    {
      id: "shopping-detail",
      title: "Shopping Detail (DetailFit)",
      category: "commerce",
      url: "https://detailfit.co.kr",
      summary: "이커머스 상세페이지 자동 기획 및 전환 디자인 생성 엔진",
      description: "상품 데이터와 타깃 고객 분석을 기반으로 설득력 있는 구매 전환 상세페이지 카피와 비주얼 레이아웃을 생성하는 커머스 솔루션입니다."
    },
    {
      id: "solebiz-ai",
      title: "SoleBiz AI (개인사업자 OS)",
      category: "os",
      url: null,
      summary: "1인 사업자 및 소상공인을 위한 AI 기반 올인원 비즈니스 운영체제",
      description: "업무 자동화, 고객 관리, 세무·회계 보조, 마케팅 전략 수립 등 개인사업자의 일상 운영 전반을 자율 보조하는 로컬 기반 AI 운영 시스템입니다.",
      featured: true
    },
    {
      id: "shorts-automation-cluster",
      title: "쇼츠 영상 & 마케팅 자동화 클러스터",
      category: "automation",
      url: null,
      summary: "유튜브 쇼츠, 스레드, 티스토리 옴니채널 무인 자동 발행 에이전트 군집",
      description: "기획부터 스크립트 작성, 음성·영상 합성, 썸네일 생성 및 다채널(유튜브, 스레드, 블로그) 예약 업로드까지 전 과정을 무인화한 멀티 에이전트 파이프라인입니다.",
      featured: true,
      satellites: [
        { name: "YouTube Agent", desc: "유튜브 쇼츠 자동 생성 및 업로드" },
        { name: "Scientific Knowledge", desc: "과학·지식 쇼츠 특화 채널 파이프라인" },
        { name: "Ars Sapiens", desc: "인문·철학·예술 지식 콘텐츠 에이전트" },
        { name: "Marketing Agent", desc: "마케팅 소재 및 카피 자동 생성" },
        { name: "스레드 자동화", desc: "Threads 텍스트·카드뉴스 자동 발행" },
        { name: "TossShare", desc: "콘텐츠 공유 및 바이럴 엔진" },
        { name: "AI Business OS Local", desc: "로컬 AI 비즈니스 파이프라인 제어기" },
        { name: "fortuneai-Tstory", desc: "티스토리 운세 블로그 자동 포스팅" }
      ]
    },
    {
      id: "stock-trading-system",
      title: "주식 자동매매 시스템",
      category: "finance",
      url: null,
      summary: "실시간 알고리즘 퀀트 트레이딩 및 자동 주문 집행 엔진",
      description: "주가 데이터 실시간 수집, 기술적·정량적 지표 분석, 리스크 관리 룰 기반 자동 분할 매수·매도를 집행하는 퀀트 시스템입니다."
    },
    {
      id: "token-economy",
      title: "자체 발행 코인 (Token Economy)",
      category: "finance",
      url: null,
      summary: "다나리 에코시스템 보상 및 거버넌스를 위한 Web3 토큰(DNR · DCT)",
      description: "Danari 생태계 내 다양한 서비스 및 자동화 에이전트 간의 가치 교환과 인센티브 설계를 위한 블록체인 스마트 컨트랙트 및 토큰 이코노미입니다."
    }
  ]
};
