const content = {
  metadata: {
    title: '파클리 | 목적지 주변 주차 정보',
    description:
      '목적지를 입력하거나 음성으로 말하고, 근처 주차장의 가격과 주차 가능 대수를 비교해보세요.',
  },
  brand: {
    name: '파클리',
    homeLabel: '파클리 홈으로 이동',
  },
  header: {
    navLabel: '주요 메뉴',
    links: [
      { label: '이용 방법', href: '#how-it-works' },
      { label: '주요 기능', href: '#features' },
      { label: '자주 묻는 질문', href: '#faq' },
    ],
    cta: '대기자 등록 안내',
  },
  hero: {
    eyebrow: '운전 흐름은 그대로, 주차 검색은 간편하게',
    title: ['목적지만 말하면,', '주차장 비교까지.'],
    description:
      '목적지를 입력하거나 음성으로 말해보세요. 운전 흐름을 방해하지 않고 근처 주차장의 가격과 주차 가능 대수를 비교할 수 있도록 도와드려요.',
    cta: '대기자 등록하기',
    visual: {
      label: '파클리 주차 정보 미리보기',
      title: '목적지 주변 주차 정보',
      destinationLabel: '목적지',
      destinationPlaceholder: '목적지를 입력해보세요',
      compareTitle: '주차 정보를 한눈에',
      compareDescription: '가격 · 주차 가능 대수 비교',
      mapLabel: '목적지 주변을 살펴보는 지도 그래픽',
    },
  },
  howItWorks: {
    id: 'how-it-works',
    headingId: 'how-title',
    eyebrow: '이용 방법',
    title: '목적지 주변 주차 정보를 간편하게 확인하세요.',
    description: '필요한 정보만 간단한 세 단계로 살펴볼 수 있어요.',
    steps: [
      {
        number: '01',
        title: '목적지를 입력하세요',
        description: '텍스트 또는 음성으로 목적지를 알려주세요.',
      },
      {
        number: '02',
        title: '근처 주차장을 찾아보세요',
        description: '목적지 주변의 주차 정보를 확인할 수 있어요.',
      },
      {
        number: '03',
        title: '주차 정보를 비교하세요',
        description: '가격과 주차 가능 대수를 살펴보세요.',
      },
    ],
  },
  features: {
    id: 'features',
    headingId: 'features-title',
    eyebrow: '파클리가 돕는 일',
    title: '주차장 찾는 과정은 간편하게.',
    description: '목적지 입력부터 주변 주차 정보 비교까지 도와드려요.',
    items: [
      {
        number: '01',
        title: '음성으로 목적지 입력',
        description:
          '운전 흐름을 방해하지 않도록 음성으로 목적지를 입력할 수 있어요.',
      },
      {
        number: '02',
        title: '목적지 주변 주차장 검색',
        description: '목적지 근처의 주차 장소를 찾아볼 수 있어요.',
      },
      {
        number: '03',
        title: '가격과 주차 가능 대수 비교',
        description: '주차 정보를 비교해 선택에 참고할 수 있어요.',
      },
    ],
  },
  faq: {
    id: 'faq',
    headingId: 'faq-title',
    eyebrow: '자주 묻는 질문',
    title: '궁금한 점을 확인해보세요.',
    items: [
      {
        question: '누구를 위한 서비스인가요?',
        answer: '자차로 이동할 때 주차 공간을 찾는 모든 운전자를 위한 서비스예요.',
      },
      {
        question: '어떤 정보를 비교할 수 있나요?',
        answer:
          '목적지 근처 주차장의 가격과 주차 가능 대수를 비교할 수 있도록 돕습니다.',
      },
      {
        question: '주차장 예약도 가능한가요?',
        answer: '예약은 서비스 확장 시 제공하는 것을 목표로 하고 있어요.',
      },
    ],
  },
  waitlist: {
    id: 'waitlist',
    eyebrow: '대기자 등록',
    title: '파클리 대기자 명단에 등록하세요.',
    description: '이메일을 등록하고 파클리 대기자 명단에 참여하세요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: 'name@example.com',
    submitLabel: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '대기자 등록이 완료되었어요.',
    readError: '이전에 등록한 이메일을 읽지 못했어요. 새로 등록하면 다시 저장합니다.',
    storageError: '등록 정보를 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.',
    countLabel: '이 브라우저에서 등록된 대기자: {count}명',
  },
  footer: {
    description: '운전 흐름을 방해하지 않는 주차 검색, 파클리.',
    backToTop: '맨 위로',
  },
}

export default content
