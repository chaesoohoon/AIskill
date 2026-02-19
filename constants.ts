import { SlideContent, SlideLayout } from './types';

export const SLIDES: SlideContent[] = [
  // --- INTRO ---
  {
    id: 1,
    layout: SlideLayout.TITLE,
    title: "AI 기반 직업훈련\n업무 혁신 가이드",
    subtitle: "단순 반복 업무의 자동화와 교육 품질 향상",
    number: "01",
    theme: 'light',
    // Modern clean office/training center vibe
    imagePlaceholder: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop"
  },
  {
    id: 2,
    layout: SlideLayout.SPLIT_TEXT_LEFT,
    title: "현장의\n페인 포인트",
    subtitle: "Introduction",
    number: "02",
    theme: 'light',
    content: {
      heading: "Pain Points",
      body: [
        "직업전문학교의 강사는 강의 외에도 너무나 많은 업무를 수행해야 합니다.",
        "학사 행정, 훈련생 상담, 홍보, 보고서 작성 등 다각도의 업무가 동시에 발생하는 복잡한 환경에 놓여 있습니다."
      ]
    }
  },
  {
    id: 3,
    layout: SlideLayout.MINIMAL_CENTER,
    title: "AI의 역할",
    subtitle: "Definition",
    number: "03",
    theme: 'dark',
    content: {
      heading: "Assistant, Not Replacement",
      body: [
        "AI는 강사를 대체하는 것이 아닙니다.",
        "강사가 '교육의 본질'과 '훈련생과의 교감'에 더 많은 시간을 쏟을 수 있도록 돕는 지능형 비서입니다."
      ]
    }
  },
  
  // --- SECTION 1: ADMIN & AUTOMATION ---
  {
    id: 4,
    layout: SlideLayout.TITLE,
    title: "행정 · 소통",
    subtitle: "데이터 정제와 신속한 정보 공유",
    number: "04",
    theme: 'light',
    // Organized desk with laptop, representing admin work
    imagePlaceholder: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1920&auto=format&fit=crop"
  },
  {
    id: 5,
    layout: SlideLayout.GRID,
    title: "THE PROBLEM",
    subtitle: "Communication Bottlenecks",
    number: "05",
    theme: 'dark',
    content: {
      subPoints: [
        { title: "반복 업무", desc: "매일 발생하는 공지사항 작성 및 전파" },
        { title: "시간 소요", desc: "수업 후 정리 및 메시지 작성에 뺏기는 시간" },
        { title: "정보 누락", desc: "바쁜 일정 중 중요한 전달 사항 누락 발생" }
      ],
      body: ""
    }
  },
  {
    id: 6,
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    title: "WORKFLOW",
    subtitle: "With ChatGPT",
    number: "06",
    theme: 'light',
    content: {
      heading: "Step 1: Input",
      body: [
        "수업 중 기록한 거친 메모나 핵심 키워드를 그대로 ChatGPT에 입력하세요.",
        "정제되지 않은 날것의 데이터도 AI가 완벽하게 이해합니다."
      ]
    },
    // Hand writing notes, representing raw input
    imagePlaceholder: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1920&auto=format&fit=crop"
  },
  {
    id: 7,
    layout: SlideLayout.LIST,
    title: "EXECUTION",
    subtitle: "Prompt Engineering",
    number: "07",
    theme: 'light',
    content: {
      heading: "Command",
      subPoints: [
        { title: "프롬프트 입력", desc: "'이 내용을 바탕으로 [오늘의 요약 / 공지사항] 형식의 카카오톡 공지문을 작성해줘'" },
        { title: "즉시 생성", desc: "AI가 가독성 높은 이모지와 문단 구분을 적용하여 초안 생성" },
        { title: "배포", desc: "복사하여 단톡방에 붙여넣기만 하면 끝" }
      ],
      body: ""
    }
  },
  {
    id: 8,
    layout: SlideLayout.MINIMAL_CENTER,
    title: "VALUE",
    subtitle: "Communication",
    number: "08",
    theme: 'dark',
    content: {
      heading: "Seamless Sharing",
      body: [
        "행정 업무의 부담은 사라지고,",
        "수업의 핵심 내용과 공지사항이 훈련생들에게 정확하고 원활하게 공유됩니다."
      ]
    }
  },
  // NEW SLIDE: EXCEL & APP AUTOMATION
  {
    id: 9,
    layout: SlideLayout.SPLIT_TEXT_LEFT,
    title: "업무 도구의\n진화",
    subtitle: "Excel & Custom Apps",
    number: "09",
    theme: 'light',
    content: {
      heading: "No Code Automation",
      body: [
        "엑셀 함수부터 나만의 앱 제작까지.",
        "이제 코딩 지식 없이도 반복 업무를 처리하는 소프트웨어를 직접 만들 수 있습니다."
      ],
      subPoints: [
        { title: "Excel Genius", desc: "\"A열과 B열을 비교해서...\"라고 말만 하세요. 제미나이가 복잡한 엑셀 수식을 즉시 작성해줍니다." },
        { title: "Google AI Studio", desc: "특정 양식 변환, 점수 자동 계산 등 나에게 꼭 필요한 '반복 작업 처리기'를 AI Studio를 통해 5분 만에 앱으로 구현합니다." }
      ]
    }
  },

  // --- SECTION 2: DESIGN ---
  {
    id: 10,
    layout: SlideLayout.TITLE,
    title: "홍보 · 디자인",
    subtitle: "레퍼런스 기반의 고효율 콘텐츠 제작",
    number: "10",
    theme: 'light',
    // Creative workspace, moodboard
    imagePlaceholder: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1920&auto=format&fit=crop"
  },
  {
    id: 11,
    layout: SlideLayout.SPLIT_TEXT_LEFT,
    title: "역설계\n(Reverse Engineering)",
    subtitle: "Concept",
    number: "11",
    theme: 'light',
    content: {
      heading: "Analysis over Skills",
      body: [
        "디자인 기술보다 중요한 것은 '정확한 레퍼런스 분석'입니다.",
        "무에서 유를 만드는 창작의 고통 대신, 좋은 결과물을 분석하여 내 것으로 만드는 전략입니다."
      ]
    }
  },
  {
    id: 12,
    layout: SlideLayout.GRID,
    title: "PROCESS",
    subtitle: "From Vision to Prompt",
    number: "12",
    theme: 'dark',
    content: {
      subPoints: [
        { title: "레퍼런스 찾기", desc: "평소 눈여겨본 잘 만든 카드뉴스나 포스터 이미지 수집" },
        { title: "업로드", desc: "이미지를 제미나이(Gemini)나 ChatGPT에 업로드" },
        { title: "분석 요청", desc: "구도, 색감, 스타일을 분석해달라고 요청" }
      ],
      body: ""
    }
  },
  {
    id: 13,
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    title: "GENERATION",
    subtitle: "Nanobanana Pro 2",
    number: "13",
    theme: 'light',
    content: {
      heading: "The Magic Command",
      body: [
        "\"이 이미지의 스타일을 분석해서 나노바나나에서 사용할 수 있는 영문 프롬프트로 변환해줘\"",
        "추출된 정교한 프롬프트를 입력하여 전문가 수준의 홍보물을 즉시 생성합니다."
      ]
    },
    // Abstract digital art / futuristic
    imagePlaceholder: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920&auto=format&fit=crop"
  },
  {
    id: 14,
    layout: SlideLayout.SPLIT_TEXT_LEFT,
    title: "무빙 포스터\n(Moving Poster)",
    subtitle: "Animation with Grok",
    number: "14",
    theme: 'light',
    content: {
      heading: "Beyond Static",
      body: [
        "정지된 이미지를 넘어, 움직임이 있는 영상 콘텐츠로 확장합니다."
      ],
      subPoints: [
        { title: "Upload", desc: "제미나이로 생성한 포스터 이미지를 그록(Grok)에 업로드" },
        { title: "Motion Prompt", desc: "\"이 이미지를 자연스럽게 움직이는 5초 영상으로 만들어줘\" 요청" },
        { title: "Impact", desc: "SNS와 숏폼(Shorts)에 최적화된 시선 강탈 무빙 포스터 완성" }
      ]
    }
  },
  // NEW SLIDE: BLOG & SEO
  {
    id: 15,
    layout: SlideLayout.SPLIT_TEXT_LEFT,
    title: "스마트 블로그\n마케팅",
    subtitle: "SEO & Trend Analysis",
    number: "15",
    theme: 'dark',
    content: {
      heading: "Content Optimization",
      body: [
        "단순한 정보 나열만으로는 부족합니다.",
        "AI를 활용해 검색 엔진과 독자 모두를 만족시키는 고품질 블로그 콘텐츠를 작성하세요."
      ],
      subPoints: [
        { title: "트렌드 반영", desc: "AI가 해당 직무 분야의 최신 뉴스, 이슈, 트렌드를 실시간으로 조사하여 글에 전문성을 더해줍니다." },
        { title: "SEO 최적화", desc: "\"이 글의 상위 노출을 위한 최적의 키워드와 해시태그를 뽑아줘\"라고 요청하여 블로그 유입을 극대화합니다." }
      ]
    }
  },

  // --- SECTION 3: EDUCATION ---
  {
    id: 16,
    layout: SlideLayout.TITLE,
    title: "교육 · 평가",
    subtitle: "Gemini Canvas를 활용한 인터랙티브 학습",
    number: "16",
    theme: 'light',
    // Students in classroom / tech
    imagePlaceholder: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1920&auto=format&fit=crop"
  },
  {
    id: 17,
    layout: SlideLayout.MINIMAL_CENTER,
    title: "INTERACTIVE",
    subtitle: "New Learning Experience",
    number: "17",
    theme: 'dark',
    content: {
      heading: "Change",
      body: [
        "일방적인 지식 전달을 넘어,",
        "학생들의 이해도를 실시간으로 확인하는 양방향 시스템을 구축합니다."
      ]
    }
  },
  {
    id: 18,
    layout: SlideLayout.LIST,
    title: "GEMINI CANVAS",
    subtitle: "How to use",
    number: "18",
    theme: 'light',
    content: {
      heading: "Step-by-Step",
      subPoints: [
        { title: "자료 입력", desc: "정리된 수업 내용을 제미나이 캔바스(Canvas) 모드에 붙여넣기" },
        { title: "퀴즈 생성", desc: "[퀴즈 만들기] 기능을 클릭하여 객관식/주관식 문항 자동 생성" },
        { title: "링크 공유", desc: "생성된 퀴즈 링크를 카카오톡으로 전송" }
      ],
      body: ""
    }
  },
  {
    id: 19,
    layout: SlideLayout.SPLIT_TEXT_LEFT,
    title: "피드백 루프",
    subtitle: "Feedback Loop",
    number: "19",
    theme: 'light',
    content: {
      heading: "Real-time Check",
      body: [
        "학생들은 스마트폰으로 즉석에서 문제를 풀이합니다.",
        "강사는 통계를 통해 학생들이 어려워하는 부분을 즉각 파악하고 보완 설명을 진행할 수 있습니다."
      ]
    }
  },

  // --- SECTION 4: PLANNING & RESEARCH ---
  {
    id: 20,
    layout: SlideLayout.TITLE,
    title: "기획 · 연구",
    subtitle: "구조적 기획과 심층 리서치",
    number: "20",
    theme: 'light',
    // Planning / Diagrams / Papers
    imagePlaceholder: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1920&auto=format&fit=crop"
  },
  // DEEP RESEARCH
  {
    id: 21,
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    title: "DEEP\nRESEARCH",
    subtitle: "Professional Reporting",
    number: "21",
    theme: 'light',
    content: {
      heading: "Beyond Search",
      body: [
        "단순 검색이 아닙니다. 제미나이의 딥 리서치(Deep Research)는 전문가 수준의 통계와 자료를 찾아냅니다.",
        "운영 기획안, 시장 통계, 성과 분석 보고서 등 신뢰도 높은 데이터를 기반으로 전문 문서를 작성하세요."
      ]
    },
    // Data charts, professional report vibe
    imagePlaceholder: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1920&auto=format&fit=crop"
  },
  
  // YOUTUBE LEARNING
  {
    id: 22,
    layout: SlideLayout.SPLIT_TEXT_LEFT,
    title: "영상 지식\n흡수",
    subtitle: "Gemini YouTube Extension",
    number: "22",
    theme: 'dark',
    content: {
      heading: "Watch Less, Know More",
      body: [
        "긴 영상을 시청하는 시간을 획기적으로 줄이세요. 제미나이는 유튜브 영상의 스크립트를 읽고 분석하는 눈을 가졌습니다.",
        "URL만 입력하면 핵심 내용이 내 손안에 들어옵니다."
      ],
      subPoints: [
        { title: "강의 요약", desc: "1시간짜리 수업 영상도 '핵심 내용 요약해줘' 한 마디면 3분 만에 복습 자료로 변환됩니다." },
        { title: "초고속 스킬업", desc: "새로운 업무 툴이나 엑셀 사용법 등 긴 튜토리얼 영상에서 내가 필요한 핵심 기술만 빠르게 습득하여 실무에 적용하세요." }
      ]
    }
  },
  
  // --- EXPANDED PRESENTATION SECTION ---
  
  // 1. PLANNING (Concept)
  {
    id: 23,
    layout: SlideLayout.SPLIT_TEXT_LEFT,
    title: "수업 자료의\n혁명",
    subtitle: "Curriculum Design",
    number: "23",
    theme: 'light',
    content: {
      heading: "Blank Page Syndrome",
      body: [
        "가장 힘든 것은 '시작'입니다. AI는 단순한 슬라이드 제작 도구가 아닙니다.",
        "수업의 맥락을 이해하고, 논리적인 목차를 구성하며, 학습자 수준에 맞는 예시를 제안하는 '기획 파트너'입니다."
      ]
    }
  },
  // 2. PRODUCTION (Google Slides)
  {
    id: 24,
    layout: SlideLayout.LIST,
    title: "GOOGLE SLIDES",
    subtitle: "The Fast Track",
    number: "24",
    theme: 'dark',
    content: {
      heading: "Instant Generation",
      subPoints: [
        { title: "구조화", desc: "제미나이에게 '이 주제로 10페이지 분량의 발표 목차와 내용을 짜줘'라고 요청" },
        { title: "내보내기", desc: "[구글 슬라이드로 내보내기] 버튼 클릭 한 번으로 PPT 초안 즉시 완성" },
        { title: "완성", desc: "생성된 슬라이드에 레퍼런스 이미지만 얹으면 고품질 수업 자료 끝" }
      ],
      body: ""
    }
  },
  // 3. ADVANCED (AI Studio)
  {
    id: 25,
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    title: "AI STUDIO\nFOR PROS",
    subtitle: "Game Changer",
    number: "25",
    theme: 'light',
    content: {
      heading: "Build Your Own Engine",
      body: [
        "더 강력한 도구가 필요하다면 Google AI Studio를 활용하세요.",
        "단순 텍스트 생성을 넘어, JSON 데이터 구조화나 복잡한 교육 시나리오를 완벽하게 설계하여 차원이 다른 고품질의 슬라이드 내용을 뽑아냅니다."
      ]
    },
    // High tech interface, futuristic
    imagePlaceholder: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1920&auto=format&fit=crop"
  },
  
  // NEW SLIDE: THINKING MODE
  {
    id: 26,
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    title: "사고(Thinking)\n모드",
    subtitle: "Unlock High Quality",
    number: "26",
    theme: 'light',
    content: {
        heading: "Deep Reasoning",
        body: [
            "제미나이의 잠재력을 100% 끌어내려면 '사고 모드(Thinking Mode)'를 켜세요.",
            "AI가 답변을 생성하기 전, 스스로 논리적인 추론 단계를 거치며 훨씬 더 깊이 있고 정교한 결과물을 제공합니다.",
            "특히 고해상도 이미지 생성이나 복잡한 기획안 작성 시 필수적인 기능입니다."
        ]
    },
    // Brain/Neural network artistic abstract
    imagePlaceholder: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1920&auto=format&fit=crop"
  },

  // --- TIPS & OUTRO ---
  {
    id: 27,
    layout: SlideLayout.LIST,
    title: "CORE TIPS",
    subtitle: "Pro Tricks",
    number: "27",
    theme: 'light',
    content: {
      heading: "Efficiency Boosters",
      subPoints: [
        { title: "OCR 활용", desc: "복잡한 서류는 사진을 찍어 텍스트 추출 및 엑셀 표 변환 요청" },
        { title: "영어 프롬프트", desc: "이미지 생성 시 \"영어 프롬프트로 작성해줘\" 명령어로 퀄리티 업그레이드" },
        { title: "가족 공유", desc: "유료 모델 비용 부담 시, 최대 6명 가족 공유 기능으로 팀 예산 절감" }
      ],
      body: ""
    }
  },
  {
    id: 28,
    layout: SlideLayout.TITLE,
    title: "THANK YOU",
    subtitle: "AI Vocational Training Innovation Guide",
    number: "28",
    theme: 'dark',
    // Team success / High five
    imagePlaceholder: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1920&auto=format&fit=crop"
  }
];