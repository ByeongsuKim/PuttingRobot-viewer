// 제작 단계, 부품 정보, 구입처 링크. 웹 뷰어의 '제작 단계' 화면과 부품 클릭 정보에 쓰입니다.
// simulation/make_build_guide.py 가 만든 파일입니다. 직접 고치지 말고 그 파일을 고친 뒤 실행하세요.
// drives 는 구동 방식 샘플 (belt3, belt3d, direct, directd, nema34, nema34d, belt3o, worm) 별 제작 단계와 구입 하드웨어(hw) 입니다.
// 구입처 링크는 대부분 쇼핑몰 검색 결과이고, product: true 인 것은 웹 검색으로 찾은 상품 페이지입니다.
window.PUTT_BUILD = {
 "order": [
  "belt3",
  "belt3d",
  "direct",
  "directd",
  "nema34",
  "nema34d",
  "belt3o",
  "worm"
 ],
 "samples": {
  "belt3": {
   "label": "샘플1",
   "title": "NEMA 23 + 1:3 벨트 감속",
   "badge": "추천",
   "summary": "3.0 N·m 모터의 힘을 타이밍 벨트(20T:60T)로 3배 키웁니다. 백스윙 35° 까지 모터로 들어 올려 붙잡을 수 있고, 엔코더를 회전축 끝에 바로 답니다.",
   "pros": [
    "모터 세트는 그대로, 풀리·벨트만 더함",
    "회전축에서 약 8.1 N·m",
    "엔코더를 회전축에 직접 연결"
   ],
   "cons": [
    "모터가 회전축 위로 올라가 축 유닛이 약 90 mm 높아짐",
    "모터 힘을 풀어도 걸림 토크가 3배로 느껴져 중력 릴리스가 조금 약해질 수 있음 (9단계에서 확인)"
   ]
  },
  "belt3d": {
   "label": "샘플1-1",
   "title": "산요덴키 NEMA 23 + TB6600 + 1:3 벨트",
   "badge": "디바이스마트, 10만 원 이하",
   "summary": "샘플1 의 폐루프 세트(해외, 10만~20만 원) 대신 디바이스마트에서 파는 산요덴키 56각 SF2563C31B401(2.35 N·m, 6.3만 원)과 TB6600 드라이버(3.5만 원)를 씁니다. 같은 1:3 벨트로 회전축에서 약 6.3 N·m 를 내고, 20V 를 바로 받아 승압 컨버터도 필요 없습니다.",
   "pros": [
    "모터+드라이버 약 9.8만 원, 모두 디바이스마트 재고 상품",
    "토크·전류가 판매 페이지에 적힌 브랜드 모터 (2.35 N·m, 3.1 A)",
    "회전축에서 약 6.3 N·m 로 35° 가능 (약 50° 까지)",
    "승압 컨버터가 필요 없음"
   ],
   "cons": [
    "오픈루프라 힘이 모자라면 스텝을 놓칠 수 있음 (회전축 엔코더로 확인·보정)",
    "모터 축 지름을 판매 도면에서 확인해 20T 풀리 구멍을 맞춰야 함"
   ]
  },
  "direct": {
   "label": "샘플2",
   "title": "NEMA 23 직결, 백스윙 20° 까지",
   "badge": "가장 간단",
   "summary": "지금 설계 그대로 3.0 N·m 모터를 회전축에 직결합니다. 모터로 들 수 있는 백스윙이 약 21° 까지라, 20° 이하로만 씁니다.",
   "pros": [
    "부품이 가장 적고 가장 쌈",
    "벨트가 없어 중력 릴리스 저항이 가장 작음"
   ],
   "cons": [
    "백스윙 20° 이하 (중력 릴리스 약 2.6 m, 모터 구동 약 3.8 m 까지)",
    "엔코더를 GT2 벨트로 옆에 따로 달아야 함"
   ]
  },
  "directd": {
   "label": "샘플2-1",
   "title": "모터뱅크 NEMA 23 직결, 백스윙 15° 까지",
   "badge": "디바이스마트, 가장 간단",
   "summary": "샘플2 의 폐루프 세트 대신 디바이스마트 56각 중 토크가 가장 큰 모터뱅크 NK2342S28(2.75 N·m, 9.1만 원)과 DM860H 드라이버(1.3만 원)를 회전축에 직결합니다. 모터로 들 수 있는 백스윙이 약 19° 까지라 15° 이하로 씁니다.",
   "pros": [
    "모터+드라이버 약 10.3만 원, 모두 디바이스마트 재고 상품",
    "부품이 적고 벨트가 없어 중력 릴리스 저항이 작음"
   ],
   "cons": [
    "백스윙 15° 이하 (샘플2 의 20° 보다 짧음, 그 이상은 손으로 걸쇠에 걸기)",
    "오픈루프라 스텝 누락을 엔코더로 확인",
    "36V 승압 필요",
    "정격 전류·축 지름을 판매자에게 확인해야 함"
   ]
  },
  "nema34": {
   "label": "샘플3",
   "title": "NEMA 34 직결",
   "badge": "힘이 가장 큼",
   "summary": "8.5 N·m 급 NEMA 34 폐루프 모터를 회전축에 직결합니다. 감속 없이 백스윙 35° 를 붙잡을 수 있습니다.",
   "pros": [
    "감속 장치 없이 회전축에서 8.5 N·m",
    "토크 여유가 가장 큼"
   ],
   "cons": [
    "모터 약 3~4 kg 이 축 유닛 뒤에 매달림",
    "드라이버 전압이 높아 48V 로 승압, 보조배터리는 100 W 급 권장",
    "가장 비쌈"
   ]
  },
  "nema34d": {
   "label": "샘플3-1",
   "title": "모터뱅크 NEMA 34 직결",
   "badge": "디바이스마트, 힘이 큼",
   "summary": "샘플3 의 폐루프 세트(해외, 18만~35만 원) 대신 디바이스마트 모터뱅크 86각 NK3456S81(7.9 N·m, 17.8만 원)과 DM860H 드라이버(1.3만 원)를 씁니다. 감속 없이 백스윙 35° 를 붙잡을 수 있습니다.",
   "pros": [
    "모터+드라이버 약 19만 원, 모두 디바이스마트 재고 상품",
    "감속 없이 회전축에서 7.9 N·m (약 74° 까지)"
   ],
   "cons": [
    "모터 약 3~4 kg 이 축 유닛 뒤에 매달림",
    "48V 승압 필요, 보조배터리는 100 W 급 권장",
    "오픈루프라 스텝 누락을 엔코더로 확인",
    "정격 전류·축 지름을 판매자에게 확인해야 함"
   ]
  },
  "belt3o": {
   "label": "샘플4",
   "title": "일반 NEMA 23 + TB6600 + 1:3 벨트",
   "badge": "10만 원 이하",
   "summary": "샘플1 과 같은 1:3 벨트에, 폐루프 세트 대신 일반 NEMA 23(57H100, 약 1.2만 원)과 TB6600 드라이버(약 1.1만 원)를 씁니다. TB6600 은 20V 를 바로 받아 승압 컨버터도 필요 없습니다.",
   "pros": [
    "모터+드라이버 약 2.3만 원",
    "회전축에서 약 6.5 N·m (2.4 N·m 가정) 로 35° 가능",
    "승압 컨버터가 필요 없음",
    "모터 구동 스윙도 가능"
   ],
   "cons": [
    "오픈루프라 힘이 모자라면 스텝을 놓칠 수 있음 (회전축 엔코더로 확인·보정)",
    "모터 사양이 판매 페이지에 없어 주문 전 확인 필요",
    "재고 정리 상품이라 다시 사기 어려울 수 있음"
   ]
  },
  "worm": {
   "label": "샘플5",
   "title": "웜기어 모터 + 들어 올리는 팔 + 놓는 고리",
   "badge": "가장 쌈, 중력 릴리스만",
   "summary": "12V 웜기어 모터가 팔로 진자를 목표 각도까지 들어 올리고, 팔 끝의 고리를 작은 서보로 열어 중력으로 칩니다. 웜기어가 스스로 잠겨 전원 없이도 각도를 유지합니다.",
   "pros": [
    "모터 약 3.3만 원 (감속비 1/3037), 드라이버·강압 합쳐 약 4만 원대",
    "아무 각도에서나 멈춰 놓을 수 있음 (각도판 구멍 불필요)",
    "승압 컨버터 불필요, 12V 강압만"
   ],
   "cons": [
    "모터로 템포를 정해 치는 '모터 구동' 스윙은 못 함",
    "들어 올리는 데 약 3초 (35°)",
    "팔·고리·걸이 레버를 새로 만들어야 함"
   ]
  }
 },
 "compare": {
  "head": [
   "항목",
   "샘플1",
   "샘플1-1",
   "샘플2",
   "샘플2-1",
   "샘플3",
   "샘플3-1",
   "샘플4",
   "샘플5"
  ],
  "rows": [
   [
    "모터",
    "NEMA 23 폐루프 3.0 N·m",
    "산요덴키 SF2563C31B401 2.35 N·m",
    "NEMA 23 폐루프 3.0 N·m",
    "모터뱅크 NK2342S28 2.75 N·m",
    "NEMA 34 폐루프 8.5 N·m",
    "모터뱅크 NK3456S81 7.9 N·m",
    "일반 NEMA 23 57H100 (약 2.4 N·m 가정)",
    "12V 웜기어 DC 모터"
   ],
   [
    "드라이버",
    "CL57T (세트)",
    "TB6600 [DRI0043]",
    "CL57T (세트)",
    "DM860H",
    "CL86T (세트)",
    "DM860H",
    "TB6600",
    "BTS7960"
   ],
   [
    "연결",
    "HTD 5M 벨트 1:3",
    "HTD 5M 벨트 1:3",
    "디스크 커플링 직결",
    "디스크 커플링 직결",
    "커플링 직결 (14↔8 mm)",
    "커플링 직결 (축 확인 ↔ 8 mm)",
    "HTD 5M 벨트 1:3",
    "팔과 고리 (축과 분리)"
   ],
   [
    "회전축 최대 토크",
    "약 8.1 N·m",
    "약 6.3 N·m",
    "3.0 N·m",
    "2.75 N·m",
    "8.5 N·m",
    "7.9 N·m",
    "약 6.5 N·m",
    "약 5.4 N·m"
   ],
   [
    "모터로 드는 백스윙",
    "35° 이상",
    "35° 이상 (약 50°)",
    "약 21° 까지",
    "약 19° 까지",
    "35° 이상",
    "35° 이상 (약 74°)",
    "35° 이상 (약 52°)",
    "35° 이상 (약 41°)"
   ],
   [
    "모터 구동 스윙",
    "가능",
    "가능",
    "가능 (20° 까지)",
    "가능 (15° 까지)",
    "가능",
    "가능",
    "가능",
    "불가 (중력 릴리스만)"
   ],
   [
    "엔코더",
    "회전축 끝에 직결",
    "회전축 끝에 직결",
    "GT2 벨트 1:1",
    "GT2 벨트 1:1",
    "GT2 벨트 1:1",
    "GT2 벨트 1:1",
    "회전축 끝에 직결",
    "GT2 벨트 1:1"
   ],
   [
    "드라이버 전원",
    "36V 승압",
    "20V 그대로",
    "36V 승압",
    "36V 승압",
    "48V 승압",
    "48V 승압",
    "20V 그대로",
    "12V 강압"
   ],
   [
    "모터+드라이버 비용",
    "약 10만~20만 원 (해외)",
    "97,900원 (디바이스마트)",
    "약 10만~20만 원 (해외)",
    "103,180원 (디바이스마트)",
    "약 18만~35만 원 (해외)",
    "190,520원 (디바이스마트)",
    "약 2.3만 원",
    "약 4만 원"
   ]
  ]
 },
 "drives": {
  "belt3": {
   "stages": [
    {
     "n": 1,
     "title": "베이스와 밸러스트",
     "goal": "로봇이 올라설 평평하고 무거운 바닥을 만듭니다.",
     "steps": [
      "합판 18T 를 700 × 630 mm 로 재단합니다.",
      "바닥에 수평 조절 발을 달거나 수평인 자리를 고릅니다.",
      "뒤쪽 좌우에 밸러스트(추·모래주머니)를 고정합니다."
     ],
     "check": [
      "수평계로 앞뒤·좌우 수평 확인",
      "손으로 밀어도 바닥판이 미끄러지지 않는지"
     ],
     "extras": [
      {
       "name": "수평 조절 발 (선택)",
       "buyKeyword": "수평조절발 M8",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=leveling%20feet%20M8"
        }
       ]
      }
     ]
    },
    {
     "n": 2,
     "title": "기둥과 가새",
     "goal": "회전축을 받칠 기둥을 세우고 세 방향에서 버팁니다.",
     "steps": [
      "구조목 2×4 두 장을 본드와 나사로 겹쳐 길이 약 1,150 mm 기둥을 만듭니다.",
      "기둥을 베이스 뒤쪽 가운데에 세웁니다.",
      "좌우 가새 2개(약 590 mm)와 뒤 가새 1개(약 585 mm)로 기둥을 버팁니다."
     ],
     "check": [
      "기둥이 앞뒤·좌우로 수직인지 (수평계·다림추)",
      "기둥 꼭대기를 좌우로 밀었을 때 흔들림이 거의 없는지"
     ],
     "extras": [
      {
       "name": "목공 본드",
       "buyKeyword": "목공용 본드",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        }
       ]
      },
      {
       "name": "목재용 나사",
       "buyKeyword": "목재용 피스 75mm",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        }
       ]
      }
     ]
    },
    {
     "n": 3,
     "title": "틸트 브래킷",
     "goal": "축 유닛을 0~20도 기울일 수 있는 힌지를 만듭니다.",
     "steps": [
      "합판 12T 140 × 140 mm 측판 두 장을 겹쳐 놓고, M10 힌지 구멍과 원호 긴 구멍(힌지 구멍 중심에서 반지름 50 mm, 폭 7 mm, 0~20°)을 한 번에 뚫습니다.",
      "측판 두 장을 기둥 꼭대기 양옆에 붙입니다.",
      "M10 볼트를 끼웁니다 (아직 조이지 않음)."
     ],
     "check": [
      "볼트 중심 높이: 틸트 0도 모델 기준 지면에서 약 1,179 mm",
      "볼트가 좌우(스윙 방향)와 나란한지",
      "두 측판의 원호 구멍이 겹쳐 보았을 때 어긋나지 않는지"
     ],
     "extras": [
      {
       "name": "디지털 각도계 (틸트 맞춤)",
       "buyKeyword": "디지털 각도계 자석",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=digital%20angle%20gauge%20magnetic"
        }
       ]
      }
     ]
    },
    {
     "n": 4,
     "title": "축 유닛 (받침판과 베어링)",
     "goal": "회전축이 정확히 일직선으로 돌 자리를 만들고, 틸트 각도를 고정합니다.",
     "steps": [
      "받침판(89 × 230 mm) 아래에 틸트 블록을 붙이고 M10 볼트에 겁니다.",
      "KP08 베어링 두 개를 140 mm 간격으로 받침판 위에 올립니다.",
      "8 mm 봉을 두 베어링에 끼운 채로 베어링 나사를 조입니다 (정렬 맞춤).",
      "받침판 양옆(힌지 볼트에서 뒤로 40 mm, 위로 31 mm)에 M6 인서트 너트를 박고, 측판의 원호 구멍으로 손잡이 볼트를 끼웁니다.",
      "디지털 각도계를 받침판 위에 올려 0·10·20° 중 하나로 맞추고 손잡이 볼트를 조입니다."
     ],
     "check": [
      "봉을 손가락으로 돌렸을 때 걸림 없이 도는지",
      "틸트 0도에서 받침판이 수평인지",
      "손잡이 볼트를 조인 뒤 받침판 뒤를 눌러도 각도가 바뀌지 않는지"
     ],
     "extras": [
      {
       "name": "M6 인서트 너트 (나무용)",
       "buyKeyword": "M6 인서트 너트 목재용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20threaded%20insert%20wood"
        }
       ]
      }
     ]
    },
    {
     "n": 5,
     "title": "회전축과 어깨 바",
     "goal": "유일한 관절인 회전축에 어깨 바를 답니다.",
     "steps": [
      "8 mm 연마봉(약 310 mm)의 플랜지·풀리·커플링 자리에 줄로 D컷(평면, 깊이 약 0.5 mm)을 냅니다.",
      "앞 칼라, 뒤 칼라를 차례로 끼우며 회전축을 두 베어링에 넣고, 칼라로 앞뒤 움직임을 없앱니다.",
      "플랜지 커플링을 어깨 바(30 × 40 × 400 mm) 가운데에 나사로 고정합니다.",
      "플랜지를 회전축 앞쪽 끝 D컷에 맞춰 고정합니다."
     ],
     "check": [
      "회전축 높이: 틸트 0도에서 지면에서 약 1,234 mm",
      "어깨 바를 손으로 돌렸을 때 부드럽게 도는지",
      "칼라를 조인 뒤 축이 앞뒤로 밀리지 않는지",
      "셋스크루가 모두 D컷 평면에 닿아 있는지 (둥근 면에 조이면 큰 토크에 미끄러짐)"
     ],
     "extras": [
      {
       "name": "평줄 (D컷 가공)",
       "buyKeyword": "평줄 철공용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        }
       ]
      },
      {
       "name": "나사 고정제 (중강도)",
       "buyKeyword": "나사 고정제 록타이트 243",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        }
       ]
      }
     ]
    },
    {
     "n": 6,
     "title": "팔 삼각형과 그립 클램프",
     "goal": "어깨·두 팔·손이 하나의 단단한 삼각형이 되게 합니다.",
     "steps": [
      "팔 링크 두 개(20 × 30 × 약 580 mm)를 어깨 바에 M6 볼트로 답니다 (볼트 간격 320 mm).",
      "두 팔 아래 끝을 그립 클램프에 모아 고정합니다.",
      "두 팔 중간에 가로 보강대(200 mm)를 붙입니다. 이음부는 본드 + M6 볼트 4세트."
     ],
     "check": [
      "회전축에서 클램프 중심까지 540 mm",
      "클램프가 회전축 바로 아래에 오는지 (좌우 대칭이어야 정지 자세가 0도)",
      "삼각형을 비틀어도 이음부가 놀지 않는지"
     ],
     "extras": [
      {
       "name": "M6 볼트·와셔·너트 4세트",
       "buyKeyword": "M6 볼트 너트 와셔 세트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%20nut%20washer%20set"
        }
       ]
      }
     ]
    },
    {
     "n": 7,
     "title": "퍼터 장착과 진자 시험",
     "goal": "퍼터를 물리고, 손으로 들었다 놓아 진자 퍼팅을 시험합니다.",
     "steps": [
      "34인치 퍼터 그립을 고무 시트와 함께 클램프에 물리고 M6 볼트 + 나비너트로 조입니다.",
      "라이각 70도로 헤드가 바닥과 나란하고, 헤드 바닥과 지면 사이가 5 mm 가 되게 맞춥니다.",
      "3 m 지점에 홀 표시를 하고, 퍼터를 20도 들어 올렸다가 놓아 공을 칩니다."
     ],
     "check": [
      "놓으면 저절로 0도로 돌아와 멈추는지",
      "스윙 중 헤드가 바닥에 닿지 않는지",
      "20도에서 공이 굴러간 거리 (시뮬레이션: 스팀프 10 그린에서 약 2.6 m)"
     ],
     "extras": [
      {
       "name": "M6 나비너트",
       "buyKeyword": "M6 나비너트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20wing%20nut"
        }
       ]
      },
      {
       "name": "고무 시트 2T",
       "buyKeyword": "고무판 2T",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        }
       ]
      }
     ]
    },
    {
     "n": 8,
     "title": "백스윙 걸쇠와 서보",
     "goal": "진자를 백스윙 각도에 걸어 두었다가, 서보가 걸쇠를 열면 중력으로 칩니다.",
     "steps": [
      "각도판을 받침판 앞쪽에 세우고, 어깨 바 오른쪽 끝(축에서 170 mm)에 걸림 핀을 답니다.",
      "걸쇠를 원하는 각도 구멍(예: 20°)에 꽂습니다. 진자를 들어 올리면 핀이 걸쇠에 걸려 멈춥니다.",
      "걸쇠 옆 각도판 뒤쪽에 서보를 달고, 서보 혼과 걸쇠를 연결 막대로 잇습니다.",
      "아직 전원 없이 시험합니다: 진자를 걸어 두고, 서보 혼을 손으로 돌려 걸쇠를 열어 공을 칩니다."
     ],
     "check": [
      "진자를 들면 걸쇠가 소리 나게 확실히 걸리는지",
      "서보 혼을 조금만 돌려도 걸쇠가 열리는지 (서보 힘보다 훨씬 작은 힘)",
      "걸쇠가 열린 뒤 핀이 걸리지 않고 지나가는지",
      "열린 걸쇠가 스프링으로 다시 닫히는지"
     ],
     "extras": [
      {
       "name": "걸쇠 복귀 스프링",
       "buyKeyword": "압축 스프링 소형",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=small%20compression%20spring"
        }
       ]
      },
      {
       "name": "서보 브래킷",
       "buyKeyword": "MG996R 서보 브래킷",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo%20bracket"
        }
       ]
      }
     ]
    },
    {
     "n": 9,
     "title": "모터와 엔코더 (1:3 벨트 감속)",
     "goal": "모터의 힘을 벨트로 3배 키워 백스윙 35° 까지 정확히 들고, 회전축 끝의 엔코더로 각도를 잽니다.",
     "steps": [
      "받침판 뒤 끝에 모터 고정판(합판 12T 90 × 180 mm)을 세웁니다. 아래쪽에 회전축이 지나는 지름 12 mm 구멍, 위 90 mm 자리에 모터 돌출부 구멍(지름 39 mm)과 M5 긴 구멍 4개(위아래 10 mm)를 냅니다.",
      "뒤 칼라 바로 뒤 회전축 D컷 자리에 60T 풀리를 고정합니다.",
      "모터 축에 20T 풀리를 끼우고, 모터를 고정판 뒤에서 M5 볼트로 가볍게 답니다.",
      "HTD 5M 벨트(폭 15 mm, 둘레 390~400 mm)를 걸고 모터를 위로 밀어 장력을 준 뒤 볼트를 조입니다.",
      "고정판 뒷면에 스페이서로 600P/R 엔코더를 달고, 회전축 끝과 엔코더 축을 8↔6 mm 커플링으로 잇습니다."
     ],
     "check": [
      "벨트 가운데를 손가락으로 눌러 5 mm 정도 들어가는지 (너무 팽팽하면 베어링과 중력 릴리스에 부담)",
      "모터 힘을 푼 상태(ENA 끔)에서 진자를 20° 들었다 놓아 7단계 거리(약 2.6 m)와 비교. 많이 짧아지면 벨트 장력을 줄이거나 전자 클러치를 검토 (감속하면 모터의 걸림 토크가 3배로 느껴짐)",
      "모터로 35° 까지 들어 올려 1초 이상 버티는지 (회전축 약 4.7 N·m → 모터 축 약 1.7 N·m)",
      "풀리와 커플링 셋스크루가 D컷 평면에 닿아 있는지"
     ],
     "extras": [
      {
       "name": "M5 볼트·와셔 (모터 고정)",
       "buyKeyword": "M5 16mm 육각볼트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M5%2016mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M5%2016mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M5%2016mm%20hex%20bolt"
        }
       ]
      }
     ]
    },
    {
     "n": 10,
     "title": "전원과 비상정지 (보조배터리)",
     "goal": "보조배터리의 PD 20V 를 승압해 모터 드라이버에, 강압해 제어 장치에 주고, 언제든 모터를 끊을 수 있게 합니다.",
     "steps": [
      "보조배터리, PD 트리거 보드, 퓨즈, 승압·강압 컨버터를 베이스 앞쪽 왼편에, 비상정지 상자를 앞쪽 오른편에 고정합니다.",
      "PD 트리거를 20V 로 맞추고, 테스터로 20V 가 나오는지 먼저 확인합니다.",
      "승압 컨버터에 20V 를 넣고 출력을 36V 로 맞춥니다. 드라이버를 연결하기 전에 테스터로 확인합니다.",
      "모터 드라이버를 기둥 뒷면에 붙이고 모터 선 4가닥(A+ A− B+ B−)과 모터 엔코더 선을 연결합니다.",
      "배선도대로 20V → 퓨즈 → 비상정지 접점1 → 승압 컨버터(36V) → 드라이버 V+ 로 잇고, 드라이버 입력에 1000 µF 63V 콘덴서를 극성에 맞게 답니다.",
      "강압 컨버터 출력을 5.1V 로 맞춘 뒤 아두이노·서보 전원으로 씁니다."
     ],
     "check": [
      "전원을 넣기 전에 테스터로 20V·36V·5V 극성과 단락 확인",
      "비상정지를 누르면 드라이버 전원이 꺼지는지",
      "대기 상태로 몇 분 두어도 보조배터리가 저절로 꺼지지 않는지",
      "모터를 갑자기 움직여도 아두이노가 리셋되지 않는지",
      "시험 중에는 보조배터리를 충전하면서 쓰지 않기 (충전 전환 순간 출력이 끊길 수 있음)",
      "배선이 흔들리는 진자·퍼터에 닿지 않는지"
     ],
     "extras": [
      {
       "name": "USB-C 케이블 (PD 100W, e-marker)",
       "buyKeyword": "USB C 케이블 100W",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20cable%20100W"
        }
       ]
      },
      {
       "name": "케이블 타이",
       "buyKeyword": "케이블 타이",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        }
       ]
      },
      {
       "name": "콘센트 전원으로 쓸 때: SMPS 36V",
       "buyKeyword": "SMPS 36V",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=SMPS%2036V"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=SMPS%2036V"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=SMPS%2036V"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=SMPS%2036V"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=36V%20power%20supply"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도: 보조배터리, PD 트리거, 퓨즈, 비상정지, 승압 컨버터, 폐루프 드라이버, 모터, 강압 컨버터, 아두이노, 엔코더, 적외선 센서, 원점 센서, 서보"
     }
    },
    {
     "n": 11,
     "title": "아두이노와 센서",
     "goal": "아두이노가 공을 감지하고, 걸쇠를 열고, 모터와 센서를 다루게 합니다.",
     "steps": [
      "아두이노를 기둥 뒷면 드라이버 위에 붙입니다.",
      "적외선 센서를 공 자리 바로 아래 매트에 묻고(투명 아크릴 창), 원점 센서를 각도판 0° 자리에 답니다.",
      "아래 핀 배치표대로 연결합니다. 엔코더 A·B 는 풀업이 필요합니다 (내부 풀업, 노이즈가 있으면 4.7 kΩ 외부 풀업).",
      "적외선 센서의 감도 나사를 돌려, 공을 올리면 켜지고 공을 치우면 꺼지게 맞춥니다.",
      "동작 순서: ① 전원을 켜면 원점 센서로 0° 를 찾음 → ② 모터로 진자를 들어 걸쇠에 걸고 모터 힘을 풂(ENA) → ③ 적외선 센서가 공을 1.5초 동안 계속 감지 → ④ 서보로 걸쇠를 열어 중력으로 퍼팅 → ⑤ 서보 복귀, 다음 공을 기다림"
     ],
     "check": [
      "공을 놓고 1.5초 뒤에 퍼팅하는지, 그 전에 공을 치우면 취소되는지",
      "손을 센서 위로 스치기만 해서는 퍼팅하지 않는지",
      "원점 찾기: 전원을 켜면 진자가 천천히 움직여 원점 센서에서 0° 를 잡는지",
      "비상정지를 누르면 D9 가 HIGH 가 되고 펄스와 서보가 멈추는지",
      "엔코더 각도와 각도기로 잰 각도 차이가 0.5° 이내인지"
     ],
     "extras": [
      {
       "name": "점퍼선",
       "buyKeyword": "점퍼선 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=dupont%20jumper%20wire"
        }
       ]
      },
      {
       "name": "4.7kΩ 저항",
       "buyKeyword": "저항 4.7K",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=4.7k%20resistor"
        }
       ]
      },
      {
       "name": "투명 아크릴 판 2T (센서 창)",
       "buyKeyword": "아크릴판 2T 투명",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        }
       ]
      },
      {
       "name": "나사 단자 실드 (선택)",
       "buyKeyword": "아두이노 우노 터미널 실드",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=arduino%20uno%20screw%20terminal%20shield"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도"
     },
     "table": {
      "head": [
       "아두이노 핀",
       "연결",
       "설정과 쓰임"
      ],
      "rows": [
       [
        "D2",
        "축 엔코더 A (초록)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D3",
        "축 엔코더 B (흰색)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D4",
        "적외선 공 감지 센서 DO",
        "공이 있으면 LOW, 1.5초 연속이면 퍼팅"
       ],
       [
        "D5",
        "드라이버 PUL+",
        "스텝 펄스 출력"
       ],
       [
        "D6",
        "드라이버 DIR+",
        "방향 출력"
       ],
       [
        "D7",
        "드라이버 ENA+",
        "모터 힘 풀기 (걸쇠가 잡은 뒤, 중력 릴리스)"
       ],
       [
        "D8",
        "원점 센서 OUT",
        "스윙 0° 감지"
       ],
       [
        "D9",
        "비상정지 접점2 (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 HIGH → 즉시 정지"
       ],
       [
        "D10",
        "걸쇠 서보 SIG",
        "서보 제어 (걸쇠 열기·닫기)"
       ],
       [
        "D11",
        "안전 스위치 (다른 쪽은 GND)",
        "INPUT_PULLUP, 켜면 LOW → 모터 동작 허용"
       ],
       [
        "A0",
        "채널 버튼 ▲ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A1",
        "채널 버튼 ▼ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A4 (SDA)",
        "TF-Luna 3번 핀 SDA, OLED SDA",
        "I2C 데이터 (TF-Luna 0x10, OLED 0x3C)"
       ],
       [
        "A5 (SCL)",
        "TF-Luna 4번 핀 SCL, OLED SCL",
        "I2C 클록"
       ],
       [
        "5V",
        "엔코더 VCC, 적외선 센서 VCC, 원점 센서 VCC, TF-Luna 1번 핀",
        "센서 전원 (서보는 강압 5V 에서 직접)"
       ],
       [
        "3.3V",
        "OLED VCC",
        "I2C 풀업을 3.3V 로 둠 (TF-Luna 통신 전압)"
       ],
       [
        "GND",
        "모든 센서·서보·스위치 GND, TF-Luna 2번·5번 핀, 드라이버 PUL−·DIR−·ENA−, 강압 컨버터 GND",
        "공통 접지 (TF-Luna 5번 핀 GND = I2C 모드)"
       ],
       [
        "5V 핀 / USB",
        "강압 컨버터 5V / 컴퓨터 USB",
        "평소 전원은 강압 5V, USB 는 프로그램을 올릴 때만"
       ]
      ]
     }
    },
    {
     "n": 12,
     "title": "거리 센서와 조작부 (자동 퍼팅)",
     "goal": "TF-Luna 로 홀까지 거리를 재고, 그 거리에 맞는 백스윙으로 스스로 퍼팅합니다. 조작 상자에서 안전 스위치를 켜고 채널을 고릅니다.",
     "steps": [
      "거리 센서 지지대를 틸트 측판에 붙이고, 끝 받침에 TF-Luna 를 머리 왼쪽(홀 쪽)에 렌즈가 홀을 수평으로 보게 답니다. 5번 핀(CFG)을 GND 에 이어 I2C 모드로 씁니다.",
      "조작 상자(100 × 100 × 70)를 베이스 뒤 오른쪽에 고정하고, 윗면에 OLED 창, 안전 스위치, 채널 버튼 ▲▼ 구멍을 냅니다. 상자 선은 기둥 뒷면을 따라 아두이노로 보냅니다.",
      "핀 배치표대로 잇습니다. TF-Luna 와 OLED 는 I2C(A4·A5)를 같이 쓰고, OLED 전원은 3.3V 입니다. 안전 스위치는 D11, 채널 버튼은 A0·A1 입니다.",
      "홀에 깃대나 흰 표적판을 세워 TF-Luna 가 그것까지의 거리를 재게 합니다. 센서와 공 자리의 앞뒤 차이(약 8 cm)는 프로그램에서 빼 줍니다.",
      "자동 퍼팅 순서: ① 안전 스위치를 켬 (꺼져 있으면 모터가 움직이지 않음) → ② TF-Luna 로 홀까지 거리를 잼 → ③ 고른 채널의 보정표에서 백스윙 각도를 골라 OLED 에 거리·채널·각도를 표시 → ④ 모터로 진자를 그 각도까지 들어 유지 → ⑤ 적외선 센서가 공을 1.5초 감지하면 모터 힘을 풀어 중력으로 치거나(중력 릴리스), 모터로 침(모터 구동)",
      "자동 퍼팅에서는 각도가 매번 바뀌므로 걸쇠를 젖혀 두고 모터로 유지합니다. 모터가 유지하는 동안 10~20 W 를 쓰므로 배터리 시간이 줄어듭니다."
     ],
     "check": [
      "TF-Luna 가 3 m 깃대까지 거리를 ±6 cm 안으로 재는지 (OLED 로 확인)",
      "안전 스위치를 끄면 모터가 움직이지 않는지",
      "▲▼ 로 채널이 바뀌고 OLED 에 표시되는지",
      "백스윙 10~35° 에서 각도별 거리를 재서 채널별 보정표를 만들었는지",
      "비상정지가 눌리면 진자가 멈춘 채 있는지",
      "보조배터리 한 번 충전으로 몇 시간 쓰는지 기록"
     ],
     "extras": [
      {
       "name": "홀 깃대 (거리 측정 표적)",
       "buyKeyword": "퍼팅 연습 깃대",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20green%20flag"
        }
       ]
      },
      {
       "name": "M3 볼트·스페이서 (센서·OLED 고정)",
       "buyKeyword": "M3 볼트 스페이서 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M3%20standoff%20kit"
        }
       ]
      },
      {
       "name": "케이블 글랜드 (조작 상자 선 구멍)",
       "buyKeyword": "케이블 글랜드 PG7",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=cable%20gland%20PG7"
        }
       ]
      }
     ]
    },
    {
     "n": 13,
     "title": "외형 커버 (완성)",
     "goal": "사람 모습의 커버를 씌워 완성합니다. 기능에는 필요 없는 선택 단계입니다.",
     "steps": [
      "머리·배·골반·다리·신발은 고정부(기둥, 베이스, 거리 센서 지지대)에 붙입니다.",
      "가슴·팔·손 커버는 흔들리는 부분에 붙으므로 가벼운 폼으로 만듭니다.",
      "배와 골반 커버는 뒤쪽을 여닫게 만들어 제어 보드와 배선에 손이 닿게 합니다.",
      "커버를 단 뒤 흔들리는 부분의 무게를 다시 재서 모델에 반영하고, 보정표를 다시 확인합니다."
     ],
     "check": [
      "커버가 스윙 중 기둥·가새·각도판·서보에 닿지 않는지",
      "커버를 단 뒤에도 정지 자세가 0도인지 (좌우 무게 균형)",
      "머리 커버가 거리 센서의 렌즈를 가리지 않는지"
     ],
     "extras": [
      {
       "name": "티셔츠·바지 (어린이 큰 치수 등)",
       "buyKeyword": "골프 티셔츠",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        }
       ]
      },
      {
       "name": "골프 모자",
       "buyKeyword": "골프 모자",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20cap"
        }
       ]
      }
     ]
    }
   ],
   "parts": [
    {
     "id": "base",
     "stage": 1,
     "kind": "나무 부재",
     "name": "베이스 판",
     "geoms": [
      "base"
     ],
     "spec": "합판 18T",
     "size": "700 × 630 mm",
     "qty": "1",
     "note": "로봇 전체가 올라서는 바닥판입니다. 앞쪽 끝은 공에서 약 90 mm 떨어집니다."
    },
    {
     "id": "ballast",
     "stage": 1,
     "kind": "기성 부품",
     "name": "밸러스트",
     "geoms": [
      "ballast_left",
      "ballast_right"
     ],
     "spec": "추 또는 모래주머니",
     "size": "약 160 × 140 × 60 mm",
     "qty": "2",
     "note": "베이스 뒤쪽 좌우에 놓아 스윙할 때 로봇이 흔들리거나 밀리지 않게 합니다.",
     "buyKeyword": "모래주머니 웨이트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=sandbag%20weight"
      }
     ]
    },
    {
     "id": "column",
     "stage": 2,
     "kind": "나무 부재",
     "name": "기둥",
     "geoms": [
      "column"
     ],
     "spec": "구조목 2×4 두 겹 (76 × 89)",
     "size": "길이 약 1,150 mm",
     "qty": "1조",
     "note": "회전축 유닛을 받치는 등뼈입니다. 두 장을 본드와 나사로 겹쳐 붙입니다."
    },
    {
     "id": "brace_side",
     "stage": 2,
     "kind": "나무 부재",
     "name": "좌우 가새",
     "geoms": [
      "brace_left",
      "brace_right"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 590 mm",
     "qty": "2",
     "note": "기둥 아래쪽을 좌우에서 버팁니다. 스윙 방향(좌우)으로 기둥이 흔들리는 것을 막는 가장 중요한 보강재입니다."
    },
    {
     "id": "brace_rear",
     "stage": 2,
     "kind": "나무 부재",
     "name": "뒤 가새",
     "geoms": [
      "brace_rear"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 585 mm",
     "qty": "1",
     "note": "기둥이 앞뒤로 기우는 것을 막습니다."
    },
    {
     "id": "tilt_cheek",
     "stage": 3,
     "kind": "나무 부재",
     "name": "틸트 측판",
     "geoms": [
      "tilt_cheek_left",
      "tilt_cheek_right"
     ],
     "spec": "합판 12T",
     "size": "140 × 140 mm",
     "qty": "2",
     "note": "기둥 꼭대기 양옆에 붙여 틸트 힌지 볼트를 받칩니다."
    },
    {
     "id": "tilt_bolt",
     "stage": 3,
     "kind": "기성 부품",
     "name": "틸트 힌지 볼트",
     "geoms": [
      "tilt_bolt"
     ],
     "spec": "M10 볼트·너트",
     "size": "길이 약 130 mm 이상",
     "qty": "1",
     "note": "측판 두 장을 관통하는 힌지입니다. 축 유닛이 이 볼트를 중심으로 0~20도 기울어집니다.",
     "buyKeyword": "M10 육각볼트 130mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M10%20hex%20bolt%20130mm"
      }
     ]
    },
    {
     "id": "tilt_slot",
     "stage": 3,
     "kind": "제작 부품",
     "name": "틸트 고정 원호 구멍",
     "geoms": [],
     "spec": "측판에 뚫는 원호 긴 구멍, 폭 7 mm",
     "size": "힌지 볼트 중심에서 반지름 약 50 mm, 0~20°",
     "qty": "2",
     "note": "두 측판을 겹쳐 한 번에 뚫습니다. 4단계의 손잡이 볼트가 이 구멍을 지나 받침판을 잡아, 스윙 반동에도 틸트 각도가 밀리지 않게 합니다."
    },
    {
     "id": "shelf",
     "stage": 4,
     "kind": "나무 부재",
     "name": "받침판",
     "geoms": [
      "shelf"
     ],
     "spec": "합판 18T",
     "size": "89 × 230 mm",
     "qty": "1",
     "note": "베어링 두 개와 모터를 한 판 위에 올려 축 정렬을 유지합니다."
    },
    {
     "id": "tilt_block",
     "stage": 4,
     "kind": "나무 부재",
     "name": "틸트 블록",
     "geoms": [
      "tilt_block"
     ],
     "spec": "각재",
     "size": "89 × 60 × 34 mm",
     "qty": "1",
     "note": "받침판 아래에 붙어 틸트 힌지 볼트에 걸립니다."
    },
    {
     "id": "bearing",
     "stage": 4,
     "kind": "기성 부품",
     "name": "필로우 블록 베어링",
     "geoms": [
      "bearing_front",
      "bearing_rear"
     ],
     "spec": "KP08 (축 지름 8 mm)",
     "size": "간격 140 mm",
     "qty": "2",
     "note": "회전축을 앞뒤 두 곳에서 받칩니다. 두 베어링 구멍이 일직선이어야 축이 걸림 없이 돕니다.",
     "buyKeyword": "KP08 필로우블록 베어링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=KP08%20pillow%20block%20bearing"
      }
     ]
    },
    {
     "id": "tilt_knob",
     "stage": 4,
     "kind": "기성 부품",
     "name": "틸트 고정 손잡이 볼트",
     "geoms": [
      "tilt_knob_left",
      "tilt_knob_right"
     ],
     "spec": "M6 손잡이 볼트(노브) + 받침판 옆면 M6 인서트 너트",
     "size": "볼트 길이 약 30 mm",
     "qty": "2",
     "note": "측판의 원호 구멍을 지나 받침판 옆면의 인서트 너트에 조입니다. 풀면 틸트를 바꾸고, 조이면 각도가 고정됩니다.",
     "buyKeyword": "M6 손잡이 볼트 노브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20knob%20bolt"
      }
     ]
    },
    {
     "id": "axle",
     "stage": 5,
     "kind": "기성 부품",
     "name": "회전축",
     "geoms": [
      "axle"
     ],
     "spec": "8 mm 연마봉, 풀리·커플링·플랜지 자리에 D컷(평면)",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "로봇에서 유일하게 도는 관절입니다. 어깨·팔·퍼터 전체가 이 축 하나로 흔들립니다. 셋스크루는 D컷 평면에 조여야 최대 약 5 N·m 의 토크에도 미끄러지지 않습니다.",
     "buyKeyword": "8mm 연마봉 300mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20linear%20shaft%20300mm"
      }
     ]
    },
    {
     "id": "collar",
     "stage": 5,
     "kind": "기성 부품",
     "name": "샤프트 칼라",
     "geoms": [
      "collar_front",
      "collar_rear"
     ],
     "spec": "8 mm 축용 칼라 (셋스크루형)",
     "size": "외경 약 18 mm",
     "qty": "2",
     "note": "두 베어링 바깥쪽에 끼워 회전축이 앞뒤로 밀리지 않게 합니다.",
     "buyKeyword": "샤프트 칼라 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shaft%20collar%208mm"
      }
     ]
    },
    {
     "id": "flange",
     "stage": 5,
     "kind": "기성 부품",
     "name": "플랜지 커플링",
     "geoms": [
      "flange"
     ],
     "spec": "8 mm 축용 플랜지",
     "size": "지름 약 40 mm",
     "qty": "1",
     "note": "회전축을 어깨 바에 나사로 고정합니다.",
     "buyKeyword": "8mm 축 플랜지 커플링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20rigid%20flange%20coupling"
      }
     ]
    },
    {
     "id": "shoulder_bar",
     "stage": 5,
     "kind": "나무 부재",
     "name": "어깨 바",
     "geoms": [
      "shoulder_bar"
     ],
     "spec": "각재 30 × 40",
     "size": "길이 400 mm",
     "qty": "1",
     "note": "사람의 양 어깨에 해당합니다. 가운데에 플랜지, 양 끝 가까이에 팔이 붙습니다."
    },
    {
     "id": "arm",
     "stage": 6,
     "kind": "나무 부재",
     "name": "팔 링크",
     "geoms": [
      "arm_left",
      "arm_right"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 약 580 mm",
     "qty": "2",
     "note": "어깨 바와 그립 클램프를 이어 삼각형을 만듭니다. 위쪽 볼트 간격은 320 mm 입니다."
    },
    {
     "id": "crossbar",
     "stage": 6,
     "kind": "나무 부재",
     "name": "가로 보강대",
     "geoms": [
      "crossbar"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 200 mm",
     "qty": "1",
     "note": "두 팔 중간을 이어 삼각형이 비틀리지 않게 합니다."
    },
    {
     "id": "grip_clamp",
     "stage": 6,
     "kind": "나무 부재",
     "name": "그립 클램프",
     "geoms": [
      "grip_clamp"
     ],
     "spec": "단단한 나무 블록 두 쪽",
     "size": "합쳐서 80 × 60 × 100 mm",
     "qty": "1조",
     "note": "퍼터 그립을 물어 잡는 '손'입니다. 회전축에서 클램프 중심까지 540 mm. M6 볼트와 나비너트, 고무 시트로 조입니다."
    },
    {
     "id": "putter",
     "stage": 7,
     "kind": "기성 부품",
     "name": "퍼터",
     "geoms": [
      "putter_grip",
      "putter_shaft",
      "putter_head"
     ],
     "spec": "34인치, 라이각 70도",
     "size": "헤드 350 g, 샤프트 110 g, 그립 60 g (모델 값)",
     "qty": "1",
     "note": "일반 퍼터를 그대로 씁니다. 클램프에 물렸을 때 헤드 바닥과 지면 사이가 5 mm 가 되게 높이를 맞춥니다.",
     "buyKeyword": "퍼터 34인치",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putter%2034%20inch"
      }
     ]
    },
    {
     "id": "ball",
     "stage": 7,
     "kind": "시험 용품",
     "name": "골프공",
     "geoms": [
      "ball",
      "ball_stripe"
     ],
     "spec": "일반 골프공",
     "size": "지름 42.67 mm, 45.93 g",
     "qty": "1",
     "note": "어드레스에서 페이스와 공 사이를 약 2 mm 띄웁니다.",
     "buyKeyword": "골프공",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20ball"
      }
     ]
    },
    {
     "id": "target",
     "stage": 7,
     "kind": "시험 용품",
     "name": "홀 표시",
     "geoms": [
      "target",
      "target_line"
     ],
     "spec": "그린 위 표시 (테이프 등)",
     "size": "3 m 지점, 지름 108 mm",
     "qty": "1",
     "note": "거리 시험용 표시입니다. 시뮬레이션에서는 공이 떨어지지 않습니다.",
     "buyKeyword": "퍼팅 매트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20mat"
      }
     ]
    },
    {
     "id": "t_angle",
     "stage": 8,
     "kind": "제작 부품",
     "name": "백스윙 각도판",
     "geoms": [
      "t_angle_plate"
     ],
     "spec": "합판 12T 부채꼴, 10~35° 를 5° 간격으로 구멍",
     "size": "반지름 약 130~220 mm (모델)",
     "qty": "1",
     "note": "받침판 앞쪽에 세워 고정합니다. 걸쇠와 서보를 원하는 각도 구멍에 달아 백스윙 각도를 정합니다. 0° 자리에는 원점 센서가 붙습니다."
    },
    {
     "id": "t_catch_pin",
     "stage": 8,
     "kind": "기성 부품",
     "name": "걸림 핀",
     "geoms": [
      "t_catch_pin"
     ],
     "spec": "M6 볼트 (어깨 바 오른쪽 끝)",
     "size": "회전축에서 170 mm",
     "qty": "1",
     "note": "진자를 들어 올리면 이 핀이 각도판 쪽으로 내려가 걸쇠에 걸립니다. 무게가 작아 스윙에는 거의 영향이 없습니다.",
     "buyKeyword": "M6 육각볼트 50mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%2050mm"
      }
     ]
    },
    {
     "id": "t_latch",
     "stage": 8,
     "kind": "제작 부품",
     "name": "걸쇠",
     "geoms": [
      "t_latch",
      "t_latch_pin"
     ],
     "spec": "알루미늄 판 3T 또는 단단한 나무, 경사면 + 복귀 스프링",
     "size": "약 28 × 18 × 14 mm",
     "qty": "1",
     "note": "핀이 내려오면 경사면으로 밀려 열렸다가 스프링으로 닫혀 핀을 잡습니다. 서보가 당기면 열립니다. 각도를 매번 바꾸는 자동 퍼팅에서는 젖혀서 고정해 둡니다.",
     "buyKeyword": "알루미늄 판 3T",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20plate%203mm"
      }
     ]
    },
    {
     "id": "e_servo",
     "stage": 8,
     "kind": "전자 부품",
     "name": "걸쇠 서보",
     "geoms": [
      "e_servo"
     ],
     "spec": "MG996R 정도 (메탈 기어, 5V)",
     "size": "약 41 × 20 × 43 mm",
     "qty": "1",
     "note": "아두이노 명령으로 걸쇠를 엽니다. 걸쇠를 여는 짧은 순간에만 힘을 써서 배터리 소모가 거의 없습니다. 전원은 강압 컨버터 5V 에서 직접 받습니다.",
     "buyKeyword": "MG996R 서보모터",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo"
      }
     ]
    },
    {
     "id": "t_servo_link",
     "stage": 8,
     "kind": "제작 부품",
     "name": "서보 연결 막대",
     "geoms": [
      "t_servo_link"
     ],
     "spec": "2 mm 강선(푸시로드) 또는 짧은 줄",
     "size": "길이 약 20 mm",
     "qty": "1",
     "note": "서보 혼과 걸쇠를 잇습니다. 걸쇠가 스프링으로 닫힐 수 있게 약간의 여유를 둡니다.",
     "buyKeyword": "RC 푸시로드 2mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=RC%20pushrod%202mm"
      }
     ]
    },
    {
     "id": "motor_plate",
     "stage": 9,
     "kind": "나무 부재",
     "name": "모터 고정판",
     "geoms": [
      "motor_plate"
     ],
     "spec": "합판 12T, 모터 자리에 M5 긴 구멍 4개 (벨트 장력 조절)",
     "size": "90 × 180 mm",
     "qty": "1",
     "note": "받침판 뒤 끝에 세웁니다. 아래쪽은 회전축이 지나는 구멍, 위쪽 90 mm 자리에 모터를 답니다."
    },
    {
     "id": "motor",
     "stage": 9,
     "kind": "기성 부품",
     "name": "모터",
     "geoms": [
      "motor",
      "motor_shaft"
     ],
     "spec": "NEMA 23 폐루프 스텝모터 3.0 N·m + CL57T 드라이버 세트 (예: 1-CL57T-S30A)",
     "size": "57 × 57 × 138 mm (엔코더 포함), 축 8 mm D컷",
     "qty": "1",
     "note": "회전축 위 90 mm 에 놓고 1:3 벨트로 회전축을 돌립니다. 회전축에서 약 8.1 N·m (3.0 × 3 × 벨트 효율 0.9) 를 낼 수 있어, 백스윙 35° 에 붙잡아 두는 데 드는 4.7 N·m 를 넉넉히 넘습니다. 모터는 최대 약 70 rpm 으로 돌아 토크가 거의 줄지 않습니다.",
     "buyKeyword": "NEMA23 폐루프 스텝모터",
     "buy": [
      {
       "shop": "StepperOnline 3.0 N·m 키트 (상품)",
       "url": "https://www.omc-stepperonline.com/ts-series-3-0-nm-424-92oz-in-1-axis-closed-loop-stepper-cnc-kit-nema-23-motor-driver-w-2m-cable-1-cl57t-s30a",
       "product": true
      },
      {
       "shop": "23HS45-4204D-E1000 사양 (상품)",
       "url": "https://www.omc-stepperonline.com/nema-23-closed-loop-stepper-motor-30nm425ozin-encoder-1000cpr-23hs45-4204d-e1000.html",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=NEMA23%20%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=NEMA23%20%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=NEMA23%20%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=NEMA23%20%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=NEMA23%20closed%20loop%20stepper%20kit%203Nm"
      }
     ]
    },
    {
     "id": "motor_pulley",
     "stage": 9,
     "kind": "기성 부품",
     "name": "모터 풀리 (20T)",
     "geoms": [
      "motor_pulley"
     ],
     "spec": "HTD 5M 20T, 벨트 폭 15 mm 용, 구멍 8 mm",
     "size": "피치 지름 약 32 mm",
     "qty": "1",
     "note": "모터 축 D컷에 셋스크루로 고정합니다.",
     "buyKeyword": "HTD 5M 20T 풀리 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=HTD%205M%2020T%20pulley%208mm%20bore%2015mm"
      }
     ]
    },
    {
     "id": "axle_pulley",
     "stage": 9,
     "kind": "기성 부품",
     "name": "회전축 풀리 (60T)",
     "geoms": [
      "axle_pulley"
     ],
     "spec": "HTD 5M 60T, 벨트 폭 15 mm 용, 구멍 8 mm",
     "size": "피치 지름 약 95 mm",
     "qty": "1",
     "note": "뒤 칼라 바로 뒤, 회전축 D컷 자리에 고정합니다. 진자와 함께 돕니다 (작고 가벼워 스윙에는 영향이 거의 없음).",
     "buyKeyword": "HTD 5M 60T 풀리 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=HTD%205M%2060T%20pulley%208mm%20bore%2015mm"
      }
     ]
    },
    {
     "id": "timing_belt",
     "stage": 9,
     "kind": "기성 부품",
     "name": "타이밍 벨트",
     "geoms": [],
     "spec": "HTD 5M 폐루프 벨트, 폭 15 mm",
     "size": "둘레 390~400 mm (78~80치)",
     "qty": "1",
     "note": "중심 간격 약 90 mm 로 두 풀리를 잇습니다. 모터를 긴 구멍에서 위로 밀어 장력을 맞춥니다. GT2 6 mm 벨트는 이 토크에 약하니 쓰지 않습니다.",
     "buyKeyword": "HTD 5M 벨트 400mm 15mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=HTD%205M%20belt%20400mm%2015mm"
      }
     ]
    },
    {
     "id": "encoder",
     "stage": 9,
     "kind": "전자 부품",
     "name": "축 엔코더",
     "geoms": [
      "encoder"
     ],
     "spec": "증분형 로터리 엔코더 600P/R (A·B 2상, 5~24V, 축 6 mm)",
     "size": "지름 약 38 mm",
     "qty": "1",
     "note": "모터가 회전축 위로 옮겨 갔으므로 회전축 뒤 끝에 바로 답니다. 진자 각도를 직접 재며, 4체배하면 한 바퀴 2,400 카운트(약 0.15°)입니다.",
     "buyKeyword": "로터리 엔코더 600P/R",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=rotary%20encoder%20600%20P/R"
      }
     ]
    },
    {
     "id": "encoder_coupling",
     "stage": 9,
     "kind": "기성 부품",
     "name": "엔코더 커플링",
     "geoms": [
      "encoder_coupling"
     ],
     "spec": "조(jaw) 또는 슬릿 커플링 8 mm ↔ 6 mm",
     "size": "외경 약 19 mm",
     "qty": "1",
     "note": "회전축 끝과 엔코더 축을 잇습니다. 엔코더에는 힘이 걸리지 않으므로 작은 것이면 됩니다.",
     "buyKeyword": "커플링 6mm 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BB%A4%ED%94%8C%EB%A7%81%206mm%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BB%A4%ED%94%8C%EB%A7%81%206mm%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%ED%94%8C%EB%A7%81%206mm%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%BB%A4%ED%94%8C%EB%A7%81%206mm%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=coupling%206mm%208mm"
      }
     ]
    },
    {
     "id": "encoder_bracket",
     "stage": 9,
     "kind": "제작 부품",
     "name": "엔코더 지지대",
     "geoms": [],
     "spec": "M3 스페이서 2개 또는 작은 L 브래킷",
     "size": "길이 약 23 mm",
     "qty": "1조",
     "note": "모터 고정판 뒷면에 엔코더를 회전축과 일직선으로 붙입니다.",
     "buyKeyword": "M3 서포트 스페이서",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M3%20standoff"
      }
     ]
    },
    {
     "id": "e_powerbank",
     "stage": 10,
     "kind": "전자 부품",
     "name": "보조배터리",
     "geoms": [
      "e_powerbank"
     ],
     "spec": "20000 mAh, USB-C PD 20V 3A 출력 (65W 이상 표시)",
     "size": "160 × 75 × 28 mm (Coms UB459)",
     "qty": "1",
     "note": "전체 전원입니다. 약 74 Wh 로 퍼팅 수천 번 분량입니다. 아두이노·센서는 1 W 남짓이라, 사용 시간은 주로 모터가 진자를 들고 있는 시간이 정합니다. 18~22.5W 제품은 20V 가 나오지 않아 안 됩니다.",
     "buyKeyword": "보조배터리 20000mAh PD 65W",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=power%20bank%2020000mAh%20PD%2065W"
      }
     ]
    },
    {
     "id": "e_pd_trigger",
     "stage": 10,
     "kind": "전자 부품",
     "name": "PD 트리거 보드",
     "geoms": [
      "e_pd_trigger"
     ],
     "spec": "USB-C PD 트리거, 20V 고정",
     "size": "약 25 × 18 mm",
     "qty": "1",
     "note": "보조배터리에 20V 를 요청해 일반 전선 단자로 꺼냅니다. 전압 선택 점퍼나 납땜 패드를 20V 로 맞춥니다.",
     "buyKeyword": "PD 트리거 보드 20V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20PD%20trigger%2020V"
      }
     ]
    },
    {
     "id": "e_fuse",
     "stage": 10,
     "kind": "전자 부품",
     "name": "퓨즈와 퓨즈 홀더",
     "geoms": [
      "e_fuse"
     ],
     "spec": "인라인 블레이드 퓨즈 홀더 + 5A 퓨즈 (샘플3·3-1은 7.5A)",
     "size": "약 30 × 12 mm",
     "qty": "1",
     "note": "PD 트리거 바로 뒤에 넣어, 배선이 합선되면 보조배터리와 드라이버를 보호합니다.",
     "buyKeyword": "인라인 블레이드 퓨즈 홀더",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=inline%20blade%20fuse%20holder"
      }
     ]
    },
    {
     "id": "e_buck",
     "stage": 10,
     "kind": "전자 부품",
     "name": "강압 컨버터",
     "geoms": [
      "e_buck"
     ],
     "spec": "DC-DC 20V → 5V, 5A",
     "size": "54 × 23 × 15 mm (XL4015 모듈)",
     "qty": "1",
     "note": "아두이노·센서·서보의 5V 를 만듭니다. 출력을 5.1V 로 맞춘 뒤 연결합니다. 같은 20V 에서 쓰므로 보조배터리의 저전류 자동 꺼짐을 피합니다.",
     "buyKeyword": "DC-DC 강압 컨버터 5V 5A",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DC-DC%20buck%20converter%205V%205A"
      }
     ]
    },
    {
     "id": "e_estop",
     "stage": 10,
     "kind": "전자 부품",
     "name": "비상정지 스위치",
     "geoms": [
      "e_estop_box",
      "e_estop_button"
     ],
     "spec": "버섯형 22 mm, NC 접점 2개",
     "size": "상자 70 × 70 mm",
     "qty": "1",
     "note": "누르면 모터 전원을 끊고 아두이노에 알립니다. 시험할 때는 늘 손이 닿는 곳에 둡니다.",
     "buyKeyword": "비상정지 스위치 22mm 2NC",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=emergency%20stop%20button%2022mm"
      }
     ]
    },
    {
     "id": "e_wires_power",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전원·모터 배선",
     "geoms": [],
     "spec": "USB-C 케이블(PD 100W 지원), 전선 18AWG, 모터 연장 케이블",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "20V 와 모터 선은 굵은 선을 쓰고, 기둥 뒷면을 따라 케이블 타이로 묶습니다. 흔들리는 진자에 걸리지 않게 합니다.",
     "buyKeyword": "전선 18AWG",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=18AWG%20wire"
      }
     ]
    },
    {
     "id": "e_boost",
     "stage": 10,
     "kind": "전자 부품",
     "name": "승압 컨버터",
     "geoms": [
      "e_boost"
     ],
     "spec": "DC-DC 승압, 입력 20V → 출력 36V, 150 W 이상",
     "size": "약 65 × 50 mm",
     "qty": "1",
     "note": "폐루프 드라이버의 입력이 24V 이상이라 보조배터리 20V 를 바로 물릴 수 없습니다. 비상정지 뒤, 드라이버 앞에 넣고 출력을 36V (CL57T 대표값) 로 맞춥니다.",
     "buyKeyword": "DC-DC 승압 컨버터 150W",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DC%20DC%20boost%20converter%20150W"
      }
     ]
    },
    {
     "id": "e_capacitor",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전해 콘덴서",
     "geoms": [
      "e_capacitor"
     ],
     "spec": "1000 µF, 63V",
     "size": "지름 약 16 mm",
     "qty": "1",
     "note": "드라이버 입력(V+·GND)에 병렬로 달아, 모터가 갑자기 힘을 쓰거나 진자가 떨어지며 모터가 전기를 만들 때 전압 출렁임을 흡수합니다. 승압한 전압보다 정격이 충분히 높아야 합니다. 극성(−)을 꼭 확인합니다.",
     "buyKeyword": "전해 콘덴서 1000uF 63V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=electrolytic%20capacitor%201000uF%2063V"
      }
     ]
    },
    {
     "id": "e_driver",
     "stage": 10,
     "kind": "전자 부품",
     "name": "모터 드라이버",
     "geoms": [
      "e_driver"
     ],
     "spec": "CL57T 폐루프 드라이버 (모터 세트에 포함), 입력 24~48V (대표 36V)",
     "size": "116 × 69.2 × 26.5 mm (CL57T 설명서)",
     "qty": "1",
     "note": "아두이노의 펄스(PUL)·방향(DIR)·사용(ENA) 신호로 모터를 돌립니다. 설명서에서 신호 전압(5V)을 확인합니다.",
     "buyKeyword": "폐루프 스텝 드라이버",
     "buy": [
      {
       "shop": "CL57T 드라이버 (상품)",
       "url": "https://www.omc-stepperonline.com/closed-loop-stepper-driver-v4-1-0-8-0a-24-48vdc-for-nema-17-23-24-stepper-motor-cl57t-v41",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=closed%20loop%20stepper%20driver"
      }
     ]
    },
    {
     "id": "e_arduino",
     "stage": 11,
     "kind": "전자 부품",
     "name": "아두이노 우노",
     "geoms": [
      "e_arduino"
     ],
     "spec": "Arduino Uno R3 (호환 보드 가능)",
     "size": "68.6 × 53.4 mm",
     "qty": "1",
     "note": "모터 펄스를 만들고, 엔코더·적외선 공 감지·원점 센서·비상정지 상태를 읽고, 서보로 걸쇠를 엽니다. 공이 1.5초 동안 계속 감지돼야 치도록 해서 손을 뺄 시간을 줍니다.",
     "buyKeyword": "아두이노 우노 R3",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=Arduino%20Uno%20R3"
      }
     ]
    },
    {
     "id": "e_ir_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "적외선 공 감지 센서",
     "geoms": [
      "e_ir_sensor"
     ],
     "spec": "TCRT5000 반사형 적외선 센서 모듈 (디지털 출력, 감도 조절)",
     "size": "센서 약 10 × 6 mm",
     "qty": "1",
     "note": "공 자리 바로 아래 매트에 묻고 위를 보게 합니다. 흰 공 바닥이 2~5 mm 위에 오면 감지합니다. 매트 구멍은 투명 아크릴로 덮어 공이 빠지지 않게 하고, 감도 나사로 공만 감지되게 맞춥니다.",
     "buyKeyword": "TCRT5000 적외선 센서 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TCRT5000%20IR%20sensor%20module"
      }
     ]
    },
    {
     "id": "e_home_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "원점 센서",
     "geoms": [
      "e_home_sensor"
     ],
     "spec": "포토 인터럽터 모듈 (슬롯형)",
     "size": "약 24 × 16 × 20 mm",
     "qty": "1",
     "note": "각도판의 0° 자리에 달아 걸림 핀이 지나가는 것을 감지합니다. 전원을 켤 때 진자 각도 0° 를 맞추는 데 씁니다.",
     "buyKeyword": "포토 인터럽터 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=photo%20interrupter%20module"
      }
     ]
    },
    {
     "id": "e_wires_signal",
     "stage": 11,
     "kind": "전자 부품",
     "name": "신호 배선",
     "geoms": [],
     "spec": "점퍼선, 실드 4심 케이블 (엔코더), 3심 연장선 (센서·서보)",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "엔코더와 센서 선은 모터 선과 떨어뜨려 노이즈를 줄입니다. 공 감지 센서 선은 매트 밑으로 지나가게 합니다.",
     "buyKeyword": "실드 케이블 4심",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shielded%20cable%204%20core"
      }
     ]
    },
    {
     "id": "e_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "거리 센서 TF-Luna",
     "geoms": [
      "e_lidar",
      "e_lidar_lens_0",
      "e_lidar_lens_1"
     ],
     "spec": "TF-Luna 레이저 거리 센서 (0.2~8 m, I2C 모드)",
     "size": "35 × 21 × 12 mm",
     "qty": "1",
     "note": "머리 왼쪽(홀 쪽)에서 홀 깃대를 수평으로 겨눠 거리를 잽니다. 5번 핀(CFG)을 GND 에 이으면 I2C(주소 0x10)로 동작합니다. 통신 전압은 3.3V 입니다.",
     "buyKeyword": "TF-Luna 라이다",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TF-Luna%20lidar"
      }
     ]
    },
    {
     "id": "e_lidar_post",
     "stage": 12,
     "kind": "제작 부품",
     "name": "거리 센서 지지대",
     "geoms": [
      "e_lidar_post",
      "e_lidar_bracket"
     ],
     "spec": "알루미늄 봉 12 mm 또는 각재 + 끝에 센서 받침",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "틸트 측판(고정부)에 붙여 센서가 스윙과 상관없이 멈춰 있게 합니다. 머리 커버도 이 지지대에 붙습니다.",
     "buyKeyword": "알루미늄 환봉 12mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20rod%2012mm"
      }
     ]
    },
    {
     "id": "e_panel",
     "stage": 12,
     "kind": "기성 부품",
     "name": "조작 상자",
     "geoms": [
      "e_panel_box"
     ],
     "spec": "방수 하이박스 100 × 100 × 70",
     "size": "100 × 100 × 70 mm",
     "qty": "1",
     "note": "베이스 뒤 오른쪽에 고정하고, 윗면에 OLED·안전 스위치·채널 버튼 구멍을 냅니다.",
     "buyKeyword": "하이박스 100x100x70",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=junction%20box%20100x100x70"
      }
     ]
    },
    {
     "id": "e_oled",
     "stage": 12,
     "kind": "전자 부품",
     "name": "각도 표시 OLED",
     "geoms": [
      "e_oled",
      "e_oled_screen"
     ],
     "spec": "1.3인치 OLED, I2C 4핀 (SH1106 계열)",
     "size": "약 35 × 33 mm",
     "qty": "1",
     "note": "잰 홀 거리, 고른 채널, 백스윙 각도를 보여 줍니다. VCC 를 아두이노 3.3V 에 이어 I2C 선을 3.3V 로 둡니다 (TF-Luna 와 같은 선을 씀).",
     "buyKeyword": "1.3인치 OLED I2C",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=1.3%20inch%20OLED%20I2C"
      }
     ]
    },
    {
     "id": "e_arm_switch",
     "stage": 12,
     "kind": "전자 부품",
     "name": "안전 스위치",
     "geoms": [
      "e_arm_switch"
     ],
     "spec": "빨간 덮개 달린 토글 스위치",
     "size": "덮개 약 18 × 26 mm",
     "qty": "1",
     "note": "덮개를 올리고 켜야 모터가 움직입니다. 켜짐 상태를 아두이노 D11 로 읽습니다. 모터 전원을 끊는 일은 비상정지가 맡습니다. LED 단자(12V용)는 쓰지 않아도 됩니다.",
     "buyKeyword": "커버 토글 스위치",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=toggle%20switch%20with%20cover"
      }
     ]
    },
    {
     "id": "e_buttons",
     "stage": 12,
     "kind": "전자 부품",
     "name": "채널 버튼 ▲▼",
     "geoms": [
      "e_button_up",
      "e_button_down"
     ],
     "spec": "16 mm 메탈 푸시 버튼 (모멘터리)",
     "size": "지름 16 mm",
     "qty": "2",
     "note": "보정표 채널(그린 빠르기·매트마다 하나)을 바꿉니다. A0·A1 에서 INPUT_PULLUP 으로 읽습니다.",
     "buyKeyword": "16mm 메탈 푸시 버튼",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=16mm%20metal%20push%20button"
      }
     ]
    },
    {
     "id": "e_wires_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "센서·조작부 배선",
     "geoms": [],
     "spec": "4심 케이블 (I2C), 점퍼선",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "TF-Luna 선은 지지대를 따라, 조작 상자 선은 기둥 뒷면을 따라 아두이노로 갑니다. I2C 선은 1 m 안쪽으로 짧게 합니다.",
     "buyKeyword": "4심 케이블",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=4%20core%20cable"
      }
     ]
    },
    {
     "id": "h_head",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "머리와 모자",
     "geoms": [
      "h_head",
      "h_eye_left",
      "h_eye_right",
      "h_nose",
      "h_ear_left",
      "h_ear_right",
      "h_cap",
      "h_cap_brim",
      "h_neck"
     ],
     "spec": "제작 제안: 스티로폼 공 + 골프 모자",
     "size": "머리 약 160 × 190 × 210 mm (모델)",
     "qty": "1",
     "note": "거리 센서 지지대에 붙이므로 스윙에 영향이 없습니다. 왼쪽 볼에 붙은 거리 센서의 렌즈를 가리지 않게 합니다.",
     "buyKeyword": "스티로폼 공 200mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=styrofoam%20ball%20200mm"
      }
     ]
    },
    {
     "id": "h_chest",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "가슴과 어깨 커버",
     "geoms": [
      "h_chest",
      "h_shoulder_left",
      "h_shoulder_right"
     ],
     "spec": "제작 제안: EVA 폼을 깎아 만들고 티셔츠를 입힘",
     "size": "가슴 약 350 × 240 × 360 mm (모델)",
     "qty": "1",
     "note": "어깨 바에 붙어 함께 흔들립니다. 무게가 더해지면 스윙 속도와 거리가 바뀌므로 최대한 가볍게 만들고, 단 무게를 재서 모델에 반영하세요. 각도판·걸쇠를 가리지 않게 뒤를 터 둡니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_arm",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "팔 커버",
     "geoms": [
      "h_upper_arm_left",
      "h_upper_arm_right",
      "h_elbow_left",
      "h_elbow_right",
      "h_forearm_left",
      "h_forearm_right"
     ],
     "spec": "제작 제안: 폼 튜브(배관 보온재)를 팔 링크에 씌움",
     "size": "굵기 약 70~85 mm (모델)",
     "qty": "2",
     "note": "팔 링크와 함께 흔들립니다. 가슴 커버와 같은 이유로 가벼운 재료를 쓰세요.",
     "buyKeyword": "배관 보온재 폼 튜브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=foam%20pipe%20insulation"
      }
     ]
    },
    {
     "id": "h_hand",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "손 (장갑)",
     "geoms": [
      "h_hand_left",
      "h_hand_right"
     ],
     "spec": "제작 제안: 골프 장갑에 솜을 채워 클램프에 씌움",
     "size": "약 85 × 90 × 110 mm (모델)",
     "qty": "2",
     "note": "클램프 조임 볼트를 가리지 않게 만들어 퍼터를 바꾸기 쉽게 합니다.",
     "buyKeyword": "골프 장갑",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20glove"
      }
     ]
    },
    {
     "id": "h_body",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "배와 골반",
     "geoms": [
      "h_belly",
      "h_pelvis"
     ],
     "spec": "제작 제안: 폼 블록 + 셔츠·바지",
     "size": "골반 약 320 × 210 × 210 mm (모델)",
     "qty": "1",
     "note": "기둥에 고정합니다. 기둥 뒷면의 제어 보드에 손이 닿도록 뒤쪽을 여닫게 만듭니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_leg",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "다리",
     "geoms": [
      "h_thigh_left",
      "h_thigh_right",
      "h_knee_left",
      "h_knee_right",
      "h_shin_left",
      "h_shin_right"
     ],
     "spec": "제작 제안: 폼 튜브나 마네킹 다리 + 바지",
     "size": "허벅지 굵기 약 130 mm (모델)",
     "qty": "2",
     "note": "가새와 겹치는 자리는 홈을 파서 끼웁니다. 고정부라 스윙에 영향이 없습니다.",
     "buyKeyword": "마네킹 다리",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=mannequin%20legs"
      }
     ]
    },
    {
     "id": "h_shoe",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "신발",
     "geoms": [
      "h_shoe_left",
      "h_shoe_right"
     ],
     "spec": "제작 제안: 실제 골프화",
     "size": "약 110 × 260 mm (모델)",
     "qty": "2",
     "note": "베이스에 나사로 고정합니다. 전원 공급기와 비상정지 상자를 가리지 않게 놓습니다.",
     "buyKeyword": "골프화",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20shoes"
      }
     ]
    }
   ],
   "geomPart": {
    "base": "base",
    "ballast_left": "ballast",
    "ballast_right": "ballast",
    "column": "column",
    "brace_left": "brace_side",
    "brace_right": "brace_side",
    "brace_rear": "brace_rear",
    "tilt_cheek_left": "tilt_cheek",
    "tilt_cheek_right": "tilt_cheek",
    "tilt_bolt": "tilt_bolt",
    "tilt_slot_left_0": "tilt_slot",
    "tilt_slot_left_1": "tilt_slot",
    "tilt_slot_left_2": "tilt_slot",
    "tilt_slot_left_3": "tilt_slot",
    "tilt_slot_right_0": "tilt_slot",
    "tilt_slot_right_1": "tilt_slot",
    "tilt_slot_right_2": "tilt_slot",
    "tilt_slot_right_3": "tilt_slot",
    "shelf": "shelf",
    "tilt_block": "tilt_block",
    "bearing_front": "bearing",
    "bearing_rear": "bearing",
    "tilt_knob_left": "tilt_knob",
    "tilt_knob_right": "tilt_knob",
    "axle": "axle",
    "collar_front": "collar",
    "collar_rear": "collar",
    "flange": "flange",
    "shoulder_bar": "shoulder_bar",
    "arm_left": "arm",
    "arm_right": "arm",
    "crossbar": "crossbar",
    "grip_clamp": "grip_clamp",
    "putter_grip": "putter",
    "putter_shaft": "putter",
    "putter_head": "putter",
    "ball": "ball",
    "ball_stripe": "ball",
    "target": "target",
    "target_line": "target",
    "t_angle_plate": "t_angle",
    "t_catch_pin": "t_catch_pin",
    "t_latch": "t_latch",
    "t_latch_pin": "t_latch",
    "e_servo": "e_servo",
    "t_servo_link": "t_servo_link",
    "motor_plate": "motor_plate",
    "motor": "motor",
    "motor_shaft": "motor",
    "motor_pulley": "motor_pulley",
    "axle_pulley": "axle_pulley",
    "timing_belt_0": "timing_belt",
    "timing_belt_1": "timing_belt",
    "encoder": "encoder",
    "encoder_coupling": "encoder_coupling",
    "encoder_bracket_0": "encoder_bracket",
    "encoder_bracket_1": "encoder_bracket",
    "e_powerbank": "e_powerbank",
    "e_pd_trigger": "e_pd_trigger",
    "e_fuse": "e_fuse",
    "e_buck": "e_buck",
    "e_estop_box": "e_estop",
    "e_estop_button": "e_estop",
    "e_wire_power_0": "e_wires_power",
    "e_wire_power_1": "e_wires_power",
    "e_wire_power_2": "e_wires_power",
    "e_wire_estop_0": "e_wires_power",
    "e_wire_motor_0": "e_wires_power",
    "e_wire_motor_1": "e_wires_power",
    "e_boost": "e_boost",
    "e_capacitor": "e_capacitor",
    "e_driver": "e_driver",
    "e_arduino": "e_arduino",
    "e_ir_sensor": "e_ir_sensor",
    "e_home_sensor": "e_home_sensor",
    "e_wire_ir_0": "e_wires_signal",
    "e_wire_ir_1": "e_wires_signal",
    "e_wire_ir_2": "e_wires_signal",
    "e_wire_ir_3": "e_wires_signal",
    "e_wire_servo_0": "e_wires_signal",
    "e_wire_servo_1": "e_wires_signal",
    "e_wire_servo_2": "e_wires_signal",
    "e_wire_encoder_0": "e_wires_signal",
    "e_wire_encoder_1": "e_wires_signal",
    "e_lidar": "e_lidar",
    "e_lidar_lens_0": "e_lidar",
    "e_lidar_lens_1": "e_lidar",
    "e_lidar_post": "e_lidar_post",
    "e_lidar_bracket": "e_lidar_post",
    "e_panel_box": "e_panel",
    "e_oled": "e_oled",
    "e_oled_screen": "e_oled",
    "e_arm_switch": "e_arm_switch",
    "e_button_up": "e_buttons",
    "e_button_down": "e_buttons",
    "e_wire_lidar_0": "e_wires_lidar",
    "e_wire_lidar_1": "e_wires_lidar",
    "e_wire_lidar_2": "e_wires_lidar",
    "e_wire_lidar_3": "e_wires_lidar",
    "e_wire_panel_0": "e_wires_lidar",
    "e_wire_panel_1": "e_wires_lidar",
    "e_wire_panel_2": "e_wires_lidar",
    "h_head": "h_head",
    "h_eye_left": "h_head",
    "h_eye_right": "h_head",
    "h_nose": "h_head",
    "h_ear_left": "h_head",
    "h_ear_right": "h_head",
    "h_cap": "h_head",
    "h_cap_brim": "h_head",
    "h_neck": "h_head",
    "h_chest": "h_chest",
    "h_shoulder_left": "h_chest",
    "h_shoulder_right": "h_chest",
    "h_upper_arm_left": "h_arm",
    "h_upper_arm_right": "h_arm",
    "h_elbow_left": "h_arm",
    "h_elbow_right": "h_arm",
    "h_forearm_left": "h_arm",
    "h_forearm_right": "h_arm",
    "h_hand_left": "h_hand",
    "h_hand_right": "h_hand",
    "h_belly": "h_body",
    "h_pelvis": "h_body",
    "h_thigh_left": "h_leg",
    "h_thigh_right": "h_leg",
    "h_knee_left": "h_leg",
    "h_knee_right": "h_leg",
    "h_shin_left": "h_leg",
    "h_shin_right": "h_leg",
    "h_shoe_left": "h_shoe",
    "h_shoe_right": "h_shoe"
   },
   "hw": {
    "rows": [
     {
      "name": "폐루프 모터 + 드라이버 세트 NEMA 23 3.0 N·m",
      "item": "StepperOnline 1-CL57T-S30A (해외)",
      "qty": 1,
      "price": 150000,
      "shop": "StepperOnline 3.0 N·m 키트 (상품)",
      "url": "https://www.omc-stepperonline.com/ts-series-3-0-nm-424-92oz-in-1-axis-closed-loop-stepper-cnc-kit-nema-23-motor-driver-w-2m-cable-1-cl57t-s30a",
      "parts": [
       "motor",
       "e_driver"
      ],
      "approx": true,
      "note": "10만~20만 원"
     },
     {
      "name": "모터 풀리 HTD 5M 20T",
      "item": "HTD 5M 20T 8mm 15mm 폭",
      "qty": 1,
      "price": 10000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm",
      "parts": [
       "motor_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "회전축 풀리 HTD 5M 60T",
      "item": "HTD 5M 60T 8mm 15mm 폭",
      "qty": 1,
      "price": 25000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm",
      "parts": [
       "axle_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "타이밍 벨트 HTD 5M 400 mm",
      "item": "HTD 5M 폐루프 벨트 15mm 폭",
      "qty": 1,
      "price": 10000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm",
      "parts": [
       "timing_belt"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 커플링",
      "item": "알루미늄 플렉스 샤프트 커플러 5~8mm [1176] (구멍 확인)",
      "qty": 1,
      "price": 8360,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P013152825",
      "parts": [
       "encoder_coupling"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "엔코더 지지 스페이서 M3",
      "item": "M3 서포트 스페이서",
      "qty": 2,
      "price": 500,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C",
      "parts": [
       "encoder_bracket"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "축 엔코더",
      "item": "증분형 광전 로터리 엔코더 400P/R [SEN0230]",
      "qty": 1,
      "price": 38610,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P008178822",
      "parts": [
       "encoder"
      ],
      "approx": false,
      "note": "600P/R 대신 400P/R. 디바이스마트 ENAB400-C 는 69,300원"
     },
     {
      "name": "승압 컨버터 20→36V",
      "item": "승압형 150W DC-DC 가변 컨버터 [SZH-PWSD-029]",
      "qty": 1,
      "price": 2640,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1321248",
      "parts": [
       "e_boost"
      ],
      "approx": false,
      "note": "디바이스마트 품절, 입고 확인 (대신 1200W 부스트 9,900원)"
     },
     {
      "name": "전해 콘덴서 1000 µF 63V",
      "item": "전해 콘덴서 1000uF 63V",
      "qty": 1,
      "price": 1000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V",
      "parts": [
       "e_capacitor"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "필로우 블록 베어링 KP08",
      "item": "베어링 블록 KP08",
      "qty": 2,
      "price": 4000,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P006190918",
      "parts": [
       "bearing"
      ],
      "approx": true,
      "note": "가격 미표시(견적 요청)"
     },
     {
      "name": "회전축 8 mm",
      "item": "8mm D컷 샤프트 D8 (길이 확인)",
      "qty": 1,
      "price": 9900,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16886324",
      "parts": [
       "axle"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "샤프트 칼라 8 mm",
      "item": "셋스크루형 샤프트 칼라",
      "qty": 2,
      "price": 2500,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm",
      "parts": [
       "collar"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "플랜지 커플링 8 mm",
      "item": "모터 플랜지커플링 MFC 내경 3~12파이 (8파이 선택)",
      "qty": 1,
      "price": 5500,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P017191063",
      "parts": [
       "flange"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 힌지 볼트 M10×130",
      "item": "고장력 육각 볼트 M10 130mm",
      "qty": 1,
      "price": 1310,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=18056644",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M10 너트",
      "item": "육각너트(스틸) M10 (판매 단위 확인)",
      "qty": 2,
      "price": 44,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16625357",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 고정 손잡이 볼트 M6",
      "item": "오각 노브볼트 M6x30",
      "qty": 2,
      "price": 660,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=10911392",
      "parts": [
       "tilt_knob"
      ],
      "approx": false,
      "note": "받침판 인서트 너트 깊이에 맞춰 길이 선택"
     },
     {
      "name": "M6 볼트 (걸림 핀·클램프)",
      "item": "철육각볼트 M6 (길이 선택)",
      "qty": 4,
      "price": 55,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=41151",
      "parts": [
       "t_catch_pin"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M6 나비너트 (그립 클램프)",
      "item": "나비 너트 - M6",
      "qty": 4,
      "price": 44,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1330965",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "걸쇠 복귀 스프링",
      "item": "인장 코일 스프링 8505",
      "qty": 1,
      "price": 1980,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15296403",
      "parts": [],
      "approx": false,
      "note": "치수 확인 (약하면 엘레파츠 1.5Ø/14Ø/60mm)"
     },
     {
      "name": "걸쇠 서보 MG996R",
      "item": "MG996R 호환 서보모터 180도 [VLT-MT056]",
      "qty": 1,
      "price": 7260,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961062",
      "parts": [
       "e_servo"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "보조배터리 PD 100W",
      "item": "Coms PD PPS 100W 보조배터리 20000mAh [UB459]",
      "qty": 1,
      "price": 80080,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15815126",
      "parts": [
       "e_powerbank"
      ],
      "approx": false,
      "note": "20V 출력 확인. 더 싸게: 아이씨뱅큐 엑티몬 PD65W 49,940원"
     },
     {
      "name": "PD 트리거 보드 20V",
      "item": "USB C PD 트리거 모듈 20V [HPRO-0010]",
      "qty": 1,
      "price": 3520,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=14993956",
      "parts": [
       "e_pd_trigger"
      ],
      "approx": false,
      "note": "디바이스마트 품절, 입고 확인"
     },
     {
      "name": "퓨즈와 퓨즈 홀더",
      "item": "자동차 블레이드 퓨즈 홀더 + 10A 퓨즈",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94",
      "parts": [
       "e_fuse"
      ],
      "approx": true,
      "note": "디바이스마트 품절"
     },
     {
      "name": "강압 컨버터 5V",
      "item": "XL4015 강하형 DC-DC 5A 가변 [SZH-PWSD-009]",
      "qty": 1,
      "price": 1650,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1321141",
      "parts": [
       "e_buck"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "비상정지 스위치 (2NC, 보호커버)",
      "item": "(PP-B275) 보호커버박스 일체형 비상정지스위치 (2B)",
      "qty": 1,
      "price": 36960,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019041521",
      "parts": [
       "e_estop"
      ],
      "approx": false,
      "note": "반품 불가 상품, 디바이스마트 품절"
     },
     {
      "name": "USB-C PD 100W 케이블",
      "item": "Coms USB 3.1 Type C PD 케이블 1M 100W 5A E-Marker [IF793]",
      "qty": 1,
      "price": 6050,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15816280",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "전원 전선 18AWG",
      "item": "UL2468 18AWG 2색 전원 케이블 키트 6M",
      "qty": 1,
      "price": 17600,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=12521271",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "아두이노 우노 R3",
      "item": "아두이노 우노 R3 호환 보드 (케이블 포함)",
      "qty": 1,
      "price": 14850,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007320613",
      "parts": [
       "e_arduino"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "적외선 공 감지 센서",
      "item": "(PP-A144) TCRT5000 모듈",
      "qty": 1,
      "price": 792,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019040557",
      "parts": [
       "e_ir_sensor"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "원점 센서 (포토 인터럽터)",
      "item": "포토 인터럽터 모듈 KY-010 [VLT-LCM019]",
      "qty": 1,
      "price": 1210,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15959474",
      "parts": [
       "e_home_sensor"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "엔코더 실드 케이블 4심",
      "item": "카나레 L-4E6S 1미터",
      "qty": 2,
      "price": 2860,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016613573",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 없음"
     },
     {
      "name": "점퍼선",
      "item": "점퍼 케이블 40pcs 20cm M/F",
      "qty": 1,
      "price": 3080,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007324313",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "케이블 타이",
      "item": "재사용 케이블타이 150mm (10개)",
      "qty": 2,
      "price": 209,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=12740846",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "거리 센서 TF-Luna",
      "item": "TF Luna I2C",
      "qty": 1,
      "price": 41836,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P013974134",
      "parts": [
       "e_lidar"
      ],
      "approx": false,
      "note": "디바이스마트는 176,000원 (구매대행)"
     },
     {
      "name": "안전 스위치 (커버 토글)",
      "item": "Illuminated Toggle Switch with Cover - Red [ada-3218]",
      "qty": 1,
      "price": 7920,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15819640",
      "parts": [
       "e_arm_switch"
      ],
      "approx": false,
      "note": "LED 12V용"
     },
     {
      "name": "채널 버튼 ▲▼",
      "item": "LED 메탈 푸쉬 스위치 링(파랑) [HX16-A3]",
      "qty": 2,
      "price": 4400,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1325031",
      "parts": [
       "e_buttons"
      ],
      "approx": false,
      "note": "모멘터리·5V LED 옵션 확인"
     },
     {
      "name": "각도 표시 OLED 1.3인치",
      "item": "아두이노 1.3인치 OLED 4핀 I2C 모듈 (WHITE) [VLT-OL002]",
      "qty": 1,
      "price": 9460,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961063",
      "parts": [
       "e_oled"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "조작 상자",
      "item": "Coms 하이박스 100x100x70 IP65",
      "qty": 1,
      "price": 2420,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016383262",
      "parts": [
       "e_panel"
      ],
      "approx": false,
      "note": "디바이스마트 하이박스는 재고 1개"
     }
    ],
    "total": 532730,
    "skip": {}
   }
  },
  "belt3d": {
   "stages": [
    {
     "n": 1,
     "title": "베이스와 밸러스트",
     "goal": "로봇이 올라설 평평하고 무거운 바닥을 만듭니다.",
     "steps": [
      "합판 18T 를 700 × 630 mm 로 재단합니다.",
      "바닥에 수평 조절 발을 달거나 수평인 자리를 고릅니다.",
      "뒤쪽 좌우에 밸러스트(추·모래주머니)를 고정합니다."
     ],
     "check": [
      "수평계로 앞뒤·좌우 수평 확인",
      "손으로 밀어도 바닥판이 미끄러지지 않는지"
     ],
     "extras": [
      {
       "name": "수평 조절 발 (선택)",
       "buyKeyword": "수평조절발 M8",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=leveling%20feet%20M8"
        }
       ]
      }
     ]
    },
    {
     "n": 2,
     "title": "기둥과 가새",
     "goal": "회전축을 받칠 기둥을 세우고 세 방향에서 버팁니다.",
     "steps": [
      "구조목 2×4 두 장을 본드와 나사로 겹쳐 길이 약 1,150 mm 기둥을 만듭니다.",
      "기둥을 베이스 뒤쪽 가운데에 세웁니다.",
      "좌우 가새 2개(약 590 mm)와 뒤 가새 1개(약 585 mm)로 기둥을 버팁니다."
     ],
     "check": [
      "기둥이 앞뒤·좌우로 수직인지 (수평계·다림추)",
      "기둥 꼭대기를 좌우로 밀었을 때 흔들림이 거의 없는지"
     ],
     "extras": [
      {
       "name": "목공 본드",
       "buyKeyword": "목공용 본드",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        }
       ]
      },
      {
       "name": "목재용 나사",
       "buyKeyword": "목재용 피스 75mm",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        }
       ]
      }
     ]
    },
    {
     "n": 3,
     "title": "틸트 브래킷",
     "goal": "축 유닛을 0~20도 기울일 수 있는 힌지를 만듭니다.",
     "steps": [
      "합판 12T 140 × 140 mm 측판 두 장을 겹쳐 놓고, M10 힌지 구멍과 원호 긴 구멍(힌지 구멍 중심에서 반지름 50 mm, 폭 7 mm, 0~20°)을 한 번에 뚫습니다.",
      "측판 두 장을 기둥 꼭대기 양옆에 붙입니다.",
      "M10 볼트를 끼웁니다 (아직 조이지 않음)."
     ],
     "check": [
      "볼트 중심 높이: 틸트 0도 모델 기준 지면에서 약 1,179 mm",
      "볼트가 좌우(스윙 방향)와 나란한지",
      "두 측판의 원호 구멍이 겹쳐 보았을 때 어긋나지 않는지"
     ],
     "extras": [
      {
       "name": "디지털 각도계 (틸트 맞춤)",
       "buyKeyword": "디지털 각도계 자석",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=digital%20angle%20gauge%20magnetic"
        }
       ]
      }
     ]
    },
    {
     "n": 4,
     "title": "축 유닛 (받침판과 베어링)",
     "goal": "회전축이 정확히 일직선으로 돌 자리를 만들고, 틸트 각도를 고정합니다.",
     "steps": [
      "받침판(89 × 230 mm) 아래에 틸트 블록을 붙이고 M10 볼트에 겁니다.",
      "KP08 베어링 두 개를 140 mm 간격으로 받침판 위에 올립니다.",
      "8 mm 봉을 두 베어링에 끼운 채로 베어링 나사를 조입니다 (정렬 맞춤).",
      "받침판 양옆(힌지 볼트에서 뒤로 40 mm, 위로 31 mm)에 M6 인서트 너트를 박고, 측판의 원호 구멍으로 손잡이 볼트를 끼웁니다.",
      "디지털 각도계를 받침판 위에 올려 0·10·20° 중 하나로 맞추고 손잡이 볼트를 조입니다."
     ],
     "check": [
      "봉을 손가락으로 돌렸을 때 걸림 없이 도는지",
      "틸트 0도에서 받침판이 수평인지",
      "손잡이 볼트를 조인 뒤 받침판 뒤를 눌러도 각도가 바뀌지 않는지"
     ],
     "extras": [
      {
       "name": "M6 인서트 너트 (나무용)",
       "buyKeyword": "M6 인서트 너트 목재용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20threaded%20insert%20wood"
        }
       ]
      }
     ]
    },
    {
     "n": 5,
     "title": "회전축과 어깨 바",
     "goal": "유일한 관절인 회전축에 어깨 바를 답니다.",
     "steps": [
      "8 mm 연마봉(약 310 mm)의 플랜지·풀리·커플링 자리에 줄로 D컷(평면, 깊이 약 0.5 mm)을 냅니다.",
      "앞 칼라, 뒤 칼라를 차례로 끼우며 회전축을 두 베어링에 넣고, 칼라로 앞뒤 움직임을 없앱니다.",
      "플랜지 커플링을 어깨 바(30 × 40 × 400 mm) 가운데에 나사로 고정합니다.",
      "플랜지를 회전축 앞쪽 끝 D컷에 맞춰 고정합니다."
     ],
     "check": [
      "회전축 높이: 틸트 0도에서 지면에서 약 1,234 mm",
      "어깨 바를 손으로 돌렸을 때 부드럽게 도는지",
      "칼라를 조인 뒤 축이 앞뒤로 밀리지 않는지",
      "셋스크루가 모두 D컷 평면에 닿아 있는지 (둥근 면에 조이면 큰 토크에 미끄러짐)"
     ],
     "extras": [
      {
       "name": "평줄 (D컷 가공)",
       "buyKeyword": "평줄 철공용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        }
       ]
      },
      {
       "name": "나사 고정제 (중강도)",
       "buyKeyword": "나사 고정제 록타이트 243",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        }
       ]
      }
     ]
    },
    {
     "n": 6,
     "title": "팔 삼각형과 그립 클램프",
     "goal": "어깨·두 팔·손이 하나의 단단한 삼각형이 되게 합니다.",
     "steps": [
      "팔 링크 두 개(20 × 30 × 약 580 mm)를 어깨 바에 M6 볼트로 답니다 (볼트 간격 320 mm).",
      "두 팔 아래 끝을 그립 클램프에 모아 고정합니다.",
      "두 팔 중간에 가로 보강대(200 mm)를 붙입니다. 이음부는 본드 + M6 볼트 4세트."
     ],
     "check": [
      "회전축에서 클램프 중심까지 540 mm",
      "클램프가 회전축 바로 아래에 오는지 (좌우 대칭이어야 정지 자세가 0도)",
      "삼각형을 비틀어도 이음부가 놀지 않는지"
     ],
     "extras": [
      {
       "name": "M6 볼트·와셔·너트 4세트",
       "buyKeyword": "M6 볼트 너트 와셔 세트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%20nut%20washer%20set"
        }
       ]
      }
     ]
    },
    {
     "n": 7,
     "title": "퍼터 장착과 진자 시험",
     "goal": "퍼터를 물리고, 손으로 들었다 놓아 진자 퍼팅을 시험합니다.",
     "steps": [
      "34인치 퍼터 그립을 고무 시트와 함께 클램프에 물리고 M6 볼트 + 나비너트로 조입니다.",
      "라이각 70도로 헤드가 바닥과 나란하고, 헤드 바닥과 지면 사이가 5 mm 가 되게 맞춥니다.",
      "3 m 지점에 홀 표시를 하고, 퍼터를 20도 들어 올렸다가 놓아 공을 칩니다."
     ],
     "check": [
      "놓으면 저절로 0도로 돌아와 멈추는지",
      "스윙 중 헤드가 바닥에 닿지 않는지",
      "20도에서 공이 굴러간 거리 (시뮬레이션: 스팀프 10 그린에서 약 2.6 m)"
     ],
     "extras": [
      {
       "name": "M6 나비너트",
       "buyKeyword": "M6 나비너트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20wing%20nut"
        }
       ]
      },
      {
       "name": "고무 시트 2T",
       "buyKeyword": "고무판 2T",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        }
       ]
      }
     ]
    },
    {
     "n": 8,
     "title": "백스윙 걸쇠와 서보",
     "goal": "진자를 백스윙 각도에 걸어 두었다가, 서보가 걸쇠를 열면 중력으로 칩니다.",
     "steps": [
      "각도판을 받침판 앞쪽에 세우고, 어깨 바 오른쪽 끝(축에서 170 mm)에 걸림 핀을 답니다.",
      "걸쇠를 원하는 각도 구멍(예: 20°)에 꽂습니다. 진자를 들어 올리면 핀이 걸쇠에 걸려 멈춥니다.",
      "걸쇠 옆 각도판 뒤쪽에 서보를 달고, 서보 혼과 걸쇠를 연결 막대로 잇습니다.",
      "아직 전원 없이 시험합니다: 진자를 걸어 두고, 서보 혼을 손으로 돌려 걸쇠를 열어 공을 칩니다."
     ],
     "check": [
      "진자를 들면 걸쇠가 소리 나게 확실히 걸리는지",
      "서보 혼을 조금만 돌려도 걸쇠가 열리는지 (서보 힘보다 훨씬 작은 힘)",
      "걸쇠가 열린 뒤 핀이 걸리지 않고 지나가는지",
      "열린 걸쇠가 스프링으로 다시 닫히는지"
     ],
     "extras": [
      {
       "name": "걸쇠 복귀 스프링",
       "buyKeyword": "압축 스프링 소형",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=small%20compression%20spring"
        }
       ]
      },
      {
       "name": "서보 브래킷",
       "buyKeyword": "MG996R 서보 브래킷",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo%20bracket"
        }
       ]
      }
     ]
    },
    {
     "n": 9,
     "title": "모터와 엔코더 (산요덴키 NEMA 23 + 1:3 벨트)",
     "goal": "싼 일반 스텝모터의 힘을 벨트로 3배 키워 백스윙 35° 까지 들고, 회전축 끝의 엔코더로 실제 각도를 확인합니다.",
     "steps": [
      "받침판 뒤 끝에 모터 고정판(합판 12T 90 × 180 mm)을 세웁니다. 아래쪽에 회전축이 지나는 지름 12 mm 구멍, 위 90 mm 자리에 모터 돌출부 구멍(지름 39 mm)과 M5 긴 구멍 4개를 냅니다.",
      "뒤 칼라 바로 뒤 회전축 D컷 자리에 60T 풀리를 고정합니다.",
      "SF2563C31B401 모터 축에 20T 풀리를 끼우고, 모터를 고정판 뒤에서 M5 볼트로 가볍게 답니다.",
      "HTD 5M 벨트(폭 15 mm, 둘레 390~400 mm)를 걸고 모터를 위로 밀어 장력을 준 뒤 볼트를 조입니다.",
      "고정판 뒷면에 스페이서로 엔코더를 달고, 회전축 끝과 엔코더 축을 커플링으로 잇습니다.",
      "프로그램: 모터로 목표 각도까지 천천히(모터 약 30 rpm 이하) 올리고, 엔코더 각도와 스텝 수가 1° 넘게 어긋나면 멈추고 다시 원점을 찾습니다."
     ],
     "check": [
      "모터로 35° 까지 들어 올려 1초 이상 버티는지 (회전축 약 4.7 N·m → 모터 축 약 1.7 N·m, SF2563C31B401 홀딩 토크 2.35 N·m 의 약 74%)",
      "들어 올리는 동안 '딱' 소리(스텝 누락)가 나지 않는지, 엔코더 각도와 스텝 수가 맞는지",
      "TB6600 전류 딥스위치가 모터 정격 이하인지, 모터가 손대기 힘들 만큼 뜨거워지지 않는지",
      "모터 힘을 푼 상태(ENA 끔)에서 진자를 20° 들었다 놓아 7단계 거리(약 2.6 m)와 비교"
     ],
     "extras": [
      {
       "name": "M5 볼트·와셔 (모터 고정)",
       "buyKeyword": "M5 16mm 육각볼트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M5%2016mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M5%2016mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M5%2016mm%20hex%20bolt"
        }
       ]
      }
     ]
    },
    {
     "n": 10,
     "title": "전원과 비상정지 (보조배터리)",
     "goal": "보조배터리 PD 20V 를 TB6600 에 바로 주고, 강압해 제어 장치에 주며, 언제든 모터를 끊을 수 있게 합니다.",
     "steps": [
      "보조배터리, PD 트리거 보드, 퓨즈, 강압 컨버터를 베이스 앞쪽 왼편에, 비상정지 상자를 앞쪽 오른편에 고정합니다.",
      "PD 트리거를 20V 로 맞추고, 테스터로 20V 가 나오는지 먼저 확인합니다.",
      "20V → 퓨즈 → 비상정지 접점1 → TB6600 VCC 로 바로 잇고(승압 없음), 입력에 2200 µF 35V 콘덴서를 극성에 맞게 답니다.",
      "TB6600 을 기둥 뒷면에 붙이고 모터 선 4가닥(A+ A− B+ B−)을 연결합니다. 전류 딥스위치를 모터 정격 이하로 맞춥니다.",
      "강압 컨버터 출력을 5.1V 로 맞춘 뒤 아두이노·서보 전원으로 씁니다."
     ],
     "check": [
      "전원을 넣기 전에 테스터로 20V·5V 극성과 단락 확인",
      "비상정지를 누르면 모터 드라이버 전원이 꺼지는지",
      "대기 상태로 몇 분 두어도 보조배터리가 저절로 꺼지지 않는지",
      "모터를 갑자기 움직여도 아두이노가 리셋되지 않는지",
      "배선이 흔들리는 진자·퍼터에 닿지 않는지"
     ],
     "extras": [
      {
       "name": "USB-C 케이블 (PD 100W, e-marker)",
       "buyKeyword": "USB C 케이블 100W",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20cable%20100W"
        }
       ]
      },
      {
       "name": "케이블 타이",
       "buyKeyword": "케이블 타이",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도 (샘플1 기준: 승압 컨버터와 폐루프 드라이버 자리를 TB6600 직결로 바꿔 보세요)"
     }
    },
    {
     "n": 11,
     "title": "아두이노와 센서",
     "goal": "아두이노가 공을 감지하고, 걸쇠를 열고, 모터와 센서를 다루게 합니다.",
     "steps": [
      "아두이노를 기둥 뒷면 드라이버 위에 붙입니다.",
      "적외선 센서를 공 자리 바로 아래 매트에 묻고(투명 아크릴 창), 원점 센서를 각도판 0° 자리에 답니다.",
      "아래 핀 배치표대로 연결합니다. 엔코더 A·B 는 풀업이 필요합니다 (내부 풀업, 노이즈가 있으면 4.7 kΩ 외부 풀업).",
      "적외선 센서의 감도 나사를 돌려, 공을 올리면 켜지고 공을 치우면 꺼지게 맞춥니다.",
      "동작 순서: ① 전원을 켜면 원점 센서로 0° 를 찾음 → ② 모터로 진자를 들어 걸쇠에 걸고 모터 힘을 풂(ENA) → ③ 적외선 센서가 공을 1.5초 동안 계속 감지 → ④ 서보로 걸쇠를 열어 중력으로 퍼팅 → ⑤ 서보 복귀, 다음 공을 기다림"
     ],
     "check": [
      "공을 놓고 1.5초 뒤에 퍼팅하는지, 그 전에 공을 치우면 취소되는지",
      "손을 센서 위로 스치기만 해서는 퍼팅하지 않는지",
      "원점 찾기: 전원을 켜면 진자가 천천히 움직여 원점 센서에서 0° 를 잡는지",
      "비상정지를 누르면 D9 가 HIGH 가 되고 펄스와 서보가 멈추는지",
      "엔코더 각도와 각도기로 잰 각도 차이가 0.5° 이내인지"
     ],
     "extras": [
      {
       "name": "점퍼선",
       "buyKeyword": "점퍼선 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=dupont%20jumper%20wire"
        }
       ]
      },
      {
       "name": "4.7kΩ 저항",
       "buyKeyword": "저항 4.7K",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=4.7k%20resistor"
        }
       ]
      },
      {
       "name": "투명 아크릴 판 2T (센서 창)",
       "buyKeyword": "아크릴판 2T 투명",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        }
       ]
      },
      {
       "name": "나사 단자 실드 (선택)",
       "buyKeyword": "아두이노 우노 터미널 실드",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=arduino%20uno%20screw%20terminal%20shield"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도"
     },
     "table": {
      "head": [
       "아두이노 핀",
       "연결",
       "설정과 쓰임"
      ],
      "rows": [
       [
        "D2",
        "축 엔코더 A (초록)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D3",
        "축 엔코더 B (흰색)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D4",
        "적외선 공 감지 센서 DO",
        "공이 있으면 LOW, 1.5초 연속이면 퍼팅"
       ],
       [
        "D5",
        "드라이버 PUL+",
        "스텝 펄스 출력"
       ],
       [
        "D6",
        "드라이버 DIR+",
        "방향 출력"
       ],
       [
        "D7",
        "드라이버 ENA+",
        "모터 힘 풀기 (걸쇠가 잡은 뒤, 중력 릴리스)"
       ],
       [
        "D8",
        "원점 센서 OUT",
        "스윙 0° 감지"
       ],
       [
        "D9",
        "비상정지 접점2 (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 HIGH → 즉시 정지"
       ],
       [
        "D10",
        "걸쇠 서보 SIG",
        "서보 제어 (걸쇠 열기·닫기)"
       ],
       [
        "D11",
        "안전 스위치 (다른 쪽은 GND)",
        "INPUT_PULLUP, 켜면 LOW → 모터 동작 허용"
       ],
       [
        "A0",
        "채널 버튼 ▲ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A1",
        "채널 버튼 ▼ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A4 (SDA)",
        "TF-Luna 3번 핀 SDA, OLED SDA",
        "I2C 데이터 (TF-Luna 0x10, OLED 0x3C)"
       ],
       [
        "A5 (SCL)",
        "TF-Luna 4번 핀 SCL, OLED SCL",
        "I2C 클록"
       ],
       [
        "5V",
        "엔코더 VCC, 적외선 센서 VCC, 원점 센서 VCC, TF-Luna 1번 핀",
        "센서 전원 (서보는 강압 5V 에서 직접)"
       ],
       [
        "3.3V",
        "OLED VCC",
        "I2C 풀업을 3.3V 로 둠 (TF-Luna 통신 전압)"
       ],
       [
        "GND",
        "모든 센서·서보·스위치 GND, TF-Luna 2번·5번 핀, 드라이버 PUL−·DIR−·ENA−, 강압 컨버터 GND",
        "공통 접지 (TF-Luna 5번 핀 GND = I2C 모드)"
       ],
       [
        "5V 핀 / USB",
        "강압 컨버터 5V / 컴퓨터 USB",
        "평소 전원은 강압 5V, USB 는 프로그램을 올릴 때만"
       ]
      ]
     }
    },
    {
     "n": 12,
     "title": "거리 센서와 조작부 (자동 퍼팅)",
     "goal": "TF-Luna 로 홀까지 거리를 재고, 그 거리에 맞는 백스윙으로 스스로 퍼팅합니다. 조작 상자에서 안전 스위치를 켜고 채널을 고릅니다.",
     "steps": [
      "거리 센서 지지대를 틸트 측판에 붙이고, 끝 받침에 TF-Luna 를 머리 왼쪽(홀 쪽)에 렌즈가 홀을 수평으로 보게 답니다. 5번 핀(CFG)을 GND 에 이어 I2C 모드로 씁니다.",
      "조작 상자(100 × 100 × 70)를 베이스 뒤 오른쪽에 고정하고, 윗면에 OLED 창, 안전 스위치, 채널 버튼 ▲▼ 구멍을 냅니다. 상자 선은 기둥 뒷면을 따라 아두이노로 보냅니다.",
      "핀 배치표대로 잇습니다. TF-Luna 와 OLED 는 I2C(A4·A5)를 같이 쓰고, OLED 전원은 3.3V 입니다. 안전 스위치는 D11, 채널 버튼은 A0·A1 입니다.",
      "홀에 깃대나 흰 표적판을 세워 TF-Luna 가 그것까지의 거리를 재게 합니다. 센서와 공 자리의 앞뒤 차이(약 8 cm)는 프로그램에서 빼 줍니다.",
      "자동 퍼팅 순서: ① 안전 스위치를 켬 (꺼져 있으면 모터가 움직이지 않음) → ② TF-Luna 로 홀까지 거리를 잼 → ③ 고른 채널의 보정표에서 백스윙 각도를 골라 OLED 에 거리·채널·각도를 표시 → ④ 모터로 진자를 그 각도까지 들어 유지 → ⑤ 적외선 센서가 공을 1.5초 감지하면 모터 힘을 풀어 중력으로 치거나(중력 릴리스), 모터로 침(모터 구동)",
      "자동 퍼팅에서는 각도가 매번 바뀌므로 걸쇠를 젖혀 두고 모터로 유지합니다. 모터가 유지하는 동안 10~20 W 를 쓰므로 배터리 시간이 줄어듭니다."
     ],
     "check": [
      "TF-Luna 가 3 m 깃대까지 거리를 ±6 cm 안으로 재는지 (OLED 로 확인)",
      "안전 스위치를 끄면 모터가 움직이지 않는지",
      "▲▼ 로 채널이 바뀌고 OLED 에 표시되는지",
      "백스윙 10~35° 에서 각도별 거리를 재서 채널별 보정표를 만들었는지",
      "비상정지가 눌리면 진자가 멈춘 채 있는지",
      "보조배터리 한 번 충전으로 몇 시간 쓰는지 기록"
     ],
     "extras": [
      {
       "name": "홀 깃대 (거리 측정 표적)",
       "buyKeyword": "퍼팅 연습 깃대",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20green%20flag"
        }
       ]
      },
      {
       "name": "M3 볼트·스페이서 (센서·OLED 고정)",
       "buyKeyword": "M3 볼트 스페이서 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M3%20standoff%20kit"
        }
       ]
      },
      {
       "name": "케이블 글랜드 (조작 상자 선 구멍)",
       "buyKeyword": "케이블 글랜드 PG7",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=cable%20gland%20PG7"
        }
       ]
      }
     ]
    },
    {
     "n": 13,
     "title": "외형 커버 (완성)",
     "goal": "사람 모습의 커버를 씌워 완성합니다. 기능에는 필요 없는 선택 단계입니다.",
     "steps": [
      "머리·배·골반·다리·신발은 고정부(기둥, 베이스, 거리 센서 지지대)에 붙입니다.",
      "가슴·팔·손 커버는 흔들리는 부분에 붙으므로 가벼운 폼으로 만듭니다.",
      "배와 골반 커버는 뒤쪽을 여닫게 만들어 제어 보드와 배선에 손이 닿게 합니다.",
      "커버를 단 뒤 흔들리는 부분의 무게를 다시 재서 모델에 반영하고, 보정표를 다시 확인합니다."
     ],
     "check": [
      "커버가 스윙 중 기둥·가새·각도판·서보에 닿지 않는지",
      "커버를 단 뒤에도 정지 자세가 0도인지 (좌우 무게 균형)",
      "머리 커버가 거리 센서의 렌즈를 가리지 않는지"
     ],
     "extras": [
      {
       "name": "티셔츠·바지 (어린이 큰 치수 등)",
       "buyKeyword": "골프 티셔츠",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        }
       ]
      },
      {
       "name": "골프 모자",
       "buyKeyword": "골프 모자",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20cap"
        }
       ]
      }
     ]
    }
   ],
   "parts": [
    {
     "id": "base",
     "stage": 1,
     "kind": "나무 부재",
     "name": "베이스 판",
     "geoms": [
      "base"
     ],
     "spec": "합판 18T",
     "size": "700 × 630 mm",
     "qty": "1",
     "note": "로봇 전체가 올라서는 바닥판입니다. 앞쪽 끝은 공에서 약 90 mm 떨어집니다."
    },
    {
     "id": "ballast",
     "stage": 1,
     "kind": "기성 부품",
     "name": "밸러스트",
     "geoms": [
      "ballast_left",
      "ballast_right"
     ],
     "spec": "추 또는 모래주머니",
     "size": "약 160 × 140 × 60 mm",
     "qty": "2",
     "note": "베이스 뒤쪽 좌우에 놓아 스윙할 때 로봇이 흔들리거나 밀리지 않게 합니다.",
     "buyKeyword": "모래주머니 웨이트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=sandbag%20weight"
      }
     ]
    },
    {
     "id": "column",
     "stage": 2,
     "kind": "나무 부재",
     "name": "기둥",
     "geoms": [
      "column"
     ],
     "spec": "구조목 2×4 두 겹 (76 × 89)",
     "size": "길이 약 1,150 mm",
     "qty": "1조",
     "note": "회전축 유닛을 받치는 등뼈입니다. 두 장을 본드와 나사로 겹쳐 붙입니다."
    },
    {
     "id": "brace_side",
     "stage": 2,
     "kind": "나무 부재",
     "name": "좌우 가새",
     "geoms": [
      "brace_left",
      "brace_right"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 590 mm",
     "qty": "2",
     "note": "기둥 아래쪽을 좌우에서 버팁니다. 스윙 방향(좌우)으로 기둥이 흔들리는 것을 막는 가장 중요한 보강재입니다."
    },
    {
     "id": "brace_rear",
     "stage": 2,
     "kind": "나무 부재",
     "name": "뒤 가새",
     "geoms": [
      "brace_rear"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 585 mm",
     "qty": "1",
     "note": "기둥이 앞뒤로 기우는 것을 막습니다."
    },
    {
     "id": "tilt_cheek",
     "stage": 3,
     "kind": "나무 부재",
     "name": "틸트 측판",
     "geoms": [
      "tilt_cheek_left",
      "tilt_cheek_right"
     ],
     "spec": "합판 12T",
     "size": "140 × 140 mm",
     "qty": "2",
     "note": "기둥 꼭대기 양옆에 붙여 틸트 힌지 볼트를 받칩니다."
    },
    {
     "id": "tilt_bolt",
     "stage": 3,
     "kind": "기성 부품",
     "name": "틸트 힌지 볼트",
     "geoms": [
      "tilt_bolt"
     ],
     "spec": "M10 볼트·너트",
     "size": "길이 약 130 mm 이상",
     "qty": "1",
     "note": "측판 두 장을 관통하는 힌지입니다. 축 유닛이 이 볼트를 중심으로 0~20도 기울어집니다.",
     "buyKeyword": "M10 육각볼트 130mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M10%20hex%20bolt%20130mm"
      }
     ]
    },
    {
     "id": "tilt_slot",
     "stage": 3,
     "kind": "제작 부품",
     "name": "틸트 고정 원호 구멍",
     "geoms": [],
     "spec": "측판에 뚫는 원호 긴 구멍, 폭 7 mm",
     "size": "힌지 볼트 중심에서 반지름 약 50 mm, 0~20°",
     "qty": "2",
     "note": "두 측판을 겹쳐 한 번에 뚫습니다. 4단계의 손잡이 볼트가 이 구멍을 지나 받침판을 잡아, 스윙 반동에도 틸트 각도가 밀리지 않게 합니다."
    },
    {
     "id": "shelf",
     "stage": 4,
     "kind": "나무 부재",
     "name": "받침판",
     "geoms": [
      "shelf"
     ],
     "spec": "합판 18T",
     "size": "89 × 230 mm",
     "qty": "1",
     "note": "베어링 두 개와 모터를 한 판 위에 올려 축 정렬을 유지합니다."
    },
    {
     "id": "tilt_block",
     "stage": 4,
     "kind": "나무 부재",
     "name": "틸트 블록",
     "geoms": [
      "tilt_block"
     ],
     "spec": "각재",
     "size": "89 × 60 × 34 mm",
     "qty": "1",
     "note": "받침판 아래에 붙어 틸트 힌지 볼트에 걸립니다."
    },
    {
     "id": "bearing",
     "stage": 4,
     "kind": "기성 부품",
     "name": "필로우 블록 베어링",
     "geoms": [
      "bearing_front",
      "bearing_rear"
     ],
     "spec": "KP08 (축 지름 8 mm)",
     "size": "간격 140 mm",
     "qty": "2",
     "note": "회전축을 앞뒤 두 곳에서 받칩니다. 두 베어링 구멍이 일직선이어야 축이 걸림 없이 돕니다.",
     "buyKeyword": "KP08 필로우블록 베어링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=KP08%20pillow%20block%20bearing"
      }
     ]
    },
    {
     "id": "tilt_knob",
     "stage": 4,
     "kind": "기성 부품",
     "name": "틸트 고정 손잡이 볼트",
     "geoms": [
      "tilt_knob_left",
      "tilt_knob_right"
     ],
     "spec": "M6 손잡이 볼트(노브) + 받침판 옆면 M6 인서트 너트",
     "size": "볼트 길이 약 30 mm",
     "qty": "2",
     "note": "측판의 원호 구멍을 지나 받침판 옆면의 인서트 너트에 조입니다. 풀면 틸트를 바꾸고, 조이면 각도가 고정됩니다.",
     "buyKeyword": "M6 손잡이 볼트 노브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20knob%20bolt"
      }
     ]
    },
    {
     "id": "axle",
     "stage": 5,
     "kind": "기성 부품",
     "name": "회전축",
     "geoms": [
      "axle"
     ],
     "spec": "8 mm 연마봉, 풀리·커플링·플랜지 자리에 D컷(평면)",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "로봇에서 유일하게 도는 관절입니다. 어깨·팔·퍼터 전체가 이 축 하나로 흔들립니다. 셋스크루는 D컷 평면에 조여야 최대 약 5 N·m 의 토크에도 미끄러지지 않습니다.",
     "buyKeyword": "8mm 연마봉 300mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20linear%20shaft%20300mm"
      }
     ]
    },
    {
     "id": "collar",
     "stage": 5,
     "kind": "기성 부품",
     "name": "샤프트 칼라",
     "geoms": [
      "collar_front",
      "collar_rear"
     ],
     "spec": "8 mm 축용 칼라 (셋스크루형)",
     "size": "외경 약 18 mm",
     "qty": "2",
     "note": "두 베어링 바깥쪽에 끼워 회전축이 앞뒤로 밀리지 않게 합니다.",
     "buyKeyword": "샤프트 칼라 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shaft%20collar%208mm"
      }
     ]
    },
    {
     "id": "flange",
     "stage": 5,
     "kind": "기성 부품",
     "name": "플랜지 커플링",
     "geoms": [
      "flange"
     ],
     "spec": "8 mm 축용 플랜지",
     "size": "지름 약 40 mm",
     "qty": "1",
     "note": "회전축을 어깨 바에 나사로 고정합니다.",
     "buyKeyword": "8mm 축 플랜지 커플링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20rigid%20flange%20coupling"
      }
     ]
    },
    {
     "id": "shoulder_bar",
     "stage": 5,
     "kind": "나무 부재",
     "name": "어깨 바",
     "geoms": [
      "shoulder_bar"
     ],
     "spec": "각재 30 × 40",
     "size": "길이 400 mm",
     "qty": "1",
     "note": "사람의 양 어깨에 해당합니다. 가운데에 플랜지, 양 끝 가까이에 팔이 붙습니다."
    },
    {
     "id": "arm",
     "stage": 6,
     "kind": "나무 부재",
     "name": "팔 링크",
     "geoms": [
      "arm_left",
      "arm_right"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 약 580 mm",
     "qty": "2",
     "note": "어깨 바와 그립 클램프를 이어 삼각형을 만듭니다. 위쪽 볼트 간격은 320 mm 입니다."
    },
    {
     "id": "crossbar",
     "stage": 6,
     "kind": "나무 부재",
     "name": "가로 보강대",
     "geoms": [
      "crossbar"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 200 mm",
     "qty": "1",
     "note": "두 팔 중간을 이어 삼각형이 비틀리지 않게 합니다."
    },
    {
     "id": "grip_clamp",
     "stage": 6,
     "kind": "나무 부재",
     "name": "그립 클램프",
     "geoms": [
      "grip_clamp"
     ],
     "spec": "단단한 나무 블록 두 쪽",
     "size": "합쳐서 80 × 60 × 100 mm",
     "qty": "1조",
     "note": "퍼터 그립을 물어 잡는 '손'입니다. 회전축에서 클램프 중심까지 540 mm. M6 볼트와 나비너트, 고무 시트로 조입니다."
    },
    {
     "id": "putter",
     "stage": 7,
     "kind": "기성 부품",
     "name": "퍼터",
     "geoms": [
      "putter_grip",
      "putter_shaft",
      "putter_head"
     ],
     "spec": "34인치, 라이각 70도",
     "size": "헤드 350 g, 샤프트 110 g, 그립 60 g (모델 값)",
     "qty": "1",
     "note": "일반 퍼터를 그대로 씁니다. 클램프에 물렸을 때 헤드 바닥과 지면 사이가 5 mm 가 되게 높이를 맞춥니다.",
     "buyKeyword": "퍼터 34인치",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putter%2034%20inch"
      }
     ]
    },
    {
     "id": "ball",
     "stage": 7,
     "kind": "시험 용품",
     "name": "골프공",
     "geoms": [
      "ball",
      "ball_stripe"
     ],
     "spec": "일반 골프공",
     "size": "지름 42.67 mm, 45.93 g",
     "qty": "1",
     "note": "어드레스에서 페이스와 공 사이를 약 2 mm 띄웁니다.",
     "buyKeyword": "골프공",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20ball"
      }
     ]
    },
    {
     "id": "target",
     "stage": 7,
     "kind": "시험 용품",
     "name": "홀 표시",
     "geoms": [
      "target",
      "target_line"
     ],
     "spec": "그린 위 표시 (테이프 등)",
     "size": "3 m 지점, 지름 108 mm",
     "qty": "1",
     "note": "거리 시험용 표시입니다. 시뮬레이션에서는 공이 떨어지지 않습니다.",
     "buyKeyword": "퍼팅 매트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20mat"
      }
     ]
    },
    {
     "id": "t_angle",
     "stage": 8,
     "kind": "제작 부품",
     "name": "백스윙 각도판",
     "geoms": [
      "t_angle_plate"
     ],
     "spec": "합판 12T 부채꼴, 10~35° 를 5° 간격으로 구멍",
     "size": "반지름 약 130~220 mm (모델)",
     "qty": "1",
     "note": "받침판 앞쪽에 세워 고정합니다. 걸쇠와 서보를 원하는 각도 구멍에 달아 백스윙 각도를 정합니다. 0° 자리에는 원점 센서가 붙습니다."
    },
    {
     "id": "t_catch_pin",
     "stage": 8,
     "kind": "기성 부품",
     "name": "걸림 핀",
     "geoms": [
      "t_catch_pin"
     ],
     "spec": "M6 볼트 (어깨 바 오른쪽 끝)",
     "size": "회전축에서 170 mm",
     "qty": "1",
     "note": "진자를 들어 올리면 이 핀이 각도판 쪽으로 내려가 걸쇠에 걸립니다. 무게가 작아 스윙에는 거의 영향이 없습니다.",
     "buyKeyword": "M6 육각볼트 50mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%2050mm"
      }
     ]
    },
    {
     "id": "t_latch",
     "stage": 8,
     "kind": "제작 부품",
     "name": "걸쇠",
     "geoms": [
      "t_latch",
      "t_latch_pin"
     ],
     "spec": "알루미늄 판 3T 또는 단단한 나무, 경사면 + 복귀 스프링",
     "size": "약 28 × 18 × 14 mm",
     "qty": "1",
     "note": "핀이 내려오면 경사면으로 밀려 열렸다가 스프링으로 닫혀 핀을 잡습니다. 서보가 당기면 열립니다. 각도를 매번 바꾸는 자동 퍼팅에서는 젖혀서 고정해 둡니다.",
     "buyKeyword": "알루미늄 판 3T",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20plate%203mm"
      }
     ]
    },
    {
     "id": "e_servo",
     "stage": 8,
     "kind": "전자 부품",
     "name": "걸쇠 서보",
     "geoms": [
      "e_servo"
     ],
     "spec": "MG996R 정도 (메탈 기어, 5V)",
     "size": "약 41 × 20 × 43 mm",
     "qty": "1",
     "note": "아두이노 명령으로 걸쇠를 엽니다. 걸쇠를 여는 짧은 순간에만 힘을 써서 배터리 소모가 거의 없습니다. 전원은 강압 컨버터 5V 에서 직접 받습니다.",
     "buyKeyword": "MG996R 서보모터",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo"
      }
     ]
    },
    {
     "id": "t_servo_link",
     "stage": 8,
     "kind": "제작 부품",
     "name": "서보 연결 막대",
     "geoms": [
      "t_servo_link"
     ],
     "spec": "2 mm 강선(푸시로드) 또는 짧은 줄",
     "size": "길이 약 20 mm",
     "qty": "1",
     "note": "서보 혼과 걸쇠를 잇습니다. 걸쇠가 스프링으로 닫힐 수 있게 약간의 여유를 둡니다.",
     "buyKeyword": "RC 푸시로드 2mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=RC%20pushrod%202mm"
      }
     ]
    },
    {
     "id": "motor_plate",
     "stage": 9,
     "kind": "나무 부재",
     "name": "모터 고정판",
     "geoms": [
      "motor_plate"
     ],
     "spec": "합판 12T, 모터 자리에 M5 긴 구멍 4개 (벨트 장력 조절)",
     "size": "90 × 180 mm",
     "qty": "1",
     "note": "받침판 뒤 끝에 세웁니다. 아래쪽은 회전축이 지나는 구멍, 위쪽 90 mm 자리에 모터를 답니다."
    },
    {
     "id": "motor",
     "stage": 9,
     "kind": "기성 부품",
     "name": "모터",
     "geoms": [
      "motor",
      "motor_shaft"
     ],
     "spec": "산요덴키 56각 바이폴라 스텝모터 SF2563C31B401 (홀딩 토크 2.35 N·m, 정격 3.1 A)",
     "size": "56 × 56 mm, 길이 약 80 mm (판매 도면 확인), 축 지름 판매 도면 확인",
     "qty": "1",
     "note": "샘플1 과 같은 1:3 벨트로 회전축을 돌립니다. 회전축에서 약 6.3 N·m (2.35 × 3 × 0.9) 라 백스윙 35°(4.7 N·m)를 들 수 있고, 계산으로는 약 50° 까지 됩니다. 사양이 판매 페이지에 적힌 일본 산요덴키 제품이라 믿을 수 있고, 3.1 A 라 TB6600 의 전류 범위(최대 4.0 A) 안에 듭니다. 오픈루프라 회전축 엔코더로 실제 각도를 확인합니다. 축 지름이 8 mm 가 아니면 20T 풀리 구멍을 그 지름으로 고릅니다.",
     "buyKeyword": "SF2563C31B401",
     "buy": [
      {
       "shop": "디바이스마트 산요덴키 SF2563C31B401 (상품)",
       "url": "https://www.devicemart.co.kr/goods/view?no=14899538",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=SF2563C31B401"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=SF2563C31B401"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=SF2563C31B401"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=SF2563C31B401"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=NEMA23%20stepper%202.35Nm"
      }
     ]
    },
    {
     "id": "motor_pulley",
     "stage": 9,
     "kind": "기성 부품",
     "name": "모터 풀리 (20T)",
     "geoms": [
      "motor_pulley"
     ],
     "spec": "HTD 5M 20T, 벨트 폭 15 mm 용, 구멍 8 mm",
     "size": "피치 지름 약 32 mm",
     "qty": "1",
     "note": "모터 축 D컷에 셋스크루로 고정합니다.",
     "buyKeyword": "HTD 5M 20T 풀리 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=HTD%205M%2020T%20pulley%208mm%20bore%2015mm"
      }
     ]
    },
    {
     "id": "axle_pulley",
     "stage": 9,
     "kind": "기성 부품",
     "name": "회전축 풀리 (60T)",
     "geoms": [
      "axle_pulley"
     ],
     "spec": "HTD 5M 60T, 벨트 폭 15 mm 용, 구멍 8 mm",
     "size": "피치 지름 약 95 mm",
     "qty": "1",
     "note": "뒤 칼라 바로 뒤, 회전축 D컷 자리에 고정합니다. 진자와 함께 돕니다 (작고 가벼워 스윙에는 영향이 거의 없음).",
     "buyKeyword": "HTD 5M 60T 풀리 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=HTD%205M%2060T%20pulley%208mm%20bore%2015mm"
      }
     ]
    },
    {
     "id": "timing_belt",
     "stage": 9,
     "kind": "기성 부품",
     "name": "타이밍 벨트",
     "geoms": [],
     "spec": "HTD 5M 폐루프 벨트, 폭 15 mm",
     "size": "둘레 390~400 mm (78~80치)",
     "qty": "1",
     "note": "중심 간격 약 90 mm 로 두 풀리를 잇습니다. 모터를 긴 구멍에서 위로 밀어 장력을 맞춥니다. GT2 6 mm 벨트는 이 토크에 약하니 쓰지 않습니다.",
     "buyKeyword": "HTD 5M 벨트 400mm 15mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=HTD%205M%20belt%20400mm%2015mm"
      }
     ]
    },
    {
     "id": "encoder",
     "stage": 9,
     "kind": "전자 부품",
     "name": "축 엔코더",
     "geoms": [
      "encoder"
     ],
     "spec": "증분형 로터리 엔코더 600P/R (A·B 2상, 5~24V, 축 6 mm)",
     "size": "지름 약 38 mm",
     "qty": "1",
     "note": "모터가 회전축 위로 옮겨 갔으므로 회전축 뒤 끝에 바로 답니다. 진자 각도를 직접 재며, 4체배하면 한 바퀴 2,400 카운트(약 0.15°)입니다.",
     "buyKeyword": "로터리 엔코더 600P/R",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=rotary%20encoder%20600%20P/R"
      }
     ]
    },
    {
     "id": "encoder_coupling",
     "stage": 9,
     "kind": "기성 부품",
     "name": "엔코더 커플링",
     "geoms": [
      "encoder_coupling"
     ],
     "spec": "조(jaw) 또는 슬릿 커플링 8 mm ↔ 6 mm",
     "size": "외경 약 19 mm",
     "qty": "1",
     "note": "회전축 끝과 엔코더 축을 잇습니다. 엔코더에는 힘이 걸리지 않으므로 작은 것이면 됩니다.",
     "buyKeyword": "커플링 6mm 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BB%A4%ED%94%8C%EB%A7%81%206mm%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BB%A4%ED%94%8C%EB%A7%81%206mm%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%ED%94%8C%EB%A7%81%206mm%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%BB%A4%ED%94%8C%EB%A7%81%206mm%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=coupling%206mm%208mm"
      }
     ]
    },
    {
     "id": "encoder_bracket",
     "stage": 9,
     "kind": "제작 부품",
     "name": "엔코더 지지대",
     "geoms": [],
     "spec": "M3 스페이서 2개 또는 작은 L 브래킷",
     "size": "길이 약 23 mm",
     "qty": "1조",
     "note": "모터 고정판 뒷면에 엔코더를 회전축과 일직선으로 붙입니다.",
     "buyKeyword": "M3 서포트 스페이서",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M3%20standoff"
      }
     ]
    },
    {
     "id": "e_powerbank",
     "stage": 10,
     "kind": "전자 부품",
     "name": "보조배터리",
     "geoms": [
      "e_powerbank"
     ],
     "spec": "20000 mAh, USB-C PD 20V 3A 출력 (65W 이상 표시)",
     "size": "160 × 75 × 28 mm (Coms UB459)",
     "qty": "1",
     "note": "전체 전원입니다. 약 74 Wh 로 퍼팅 수천 번 분량입니다. 아두이노·센서는 1 W 남짓이라, 사용 시간은 주로 모터가 진자를 들고 있는 시간이 정합니다. 18~22.5W 제품은 20V 가 나오지 않아 안 됩니다.",
     "buyKeyword": "보조배터리 20000mAh PD 65W",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=power%20bank%2020000mAh%20PD%2065W"
      }
     ]
    },
    {
     "id": "e_pd_trigger",
     "stage": 10,
     "kind": "전자 부품",
     "name": "PD 트리거 보드",
     "geoms": [
      "e_pd_trigger"
     ],
     "spec": "USB-C PD 트리거, 20V 고정",
     "size": "약 25 × 18 mm",
     "qty": "1",
     "note": "보조배터리에 20V 를 요청해 일반 전선 단자로 꺼냅니다. 전압 선택 점퍼나 납땜 패드를 20V 로 맞춥니다.",
     "buyKeyword": "PD 트리거 보드 20V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20PD%20trigger%2020V"
      }
     ]
    },
    {
     "id": "e_fuse",
     "stage": 10,
     "kind": "전자 부품",
     "name": "퓨즈와 퓨즈 홀더",
     "geoms": [
      "e_fuse"
     ],
     "spec": "인라인 블레이드 퓨즈 홀더 + 5A 퓨즈 (샘플3·3-1은 7.5A)",
     "size": "약 30 × 12 mm",
     "qty": "1",
     "note": "PD 트리거 바로 뒤에 넣어, 배선이 합선되면 보조배터리와 드라이버를 보호합니다.",
     "buyKeyword": "인라인 블레이드 퓨즈 홀더",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=inline%20blade%20fuse%20holder"
      }
     ]
    },
    {
     "id": "e_buck",
     "stage": 10,
     "kind": "전자 부품",
     "name": "강압 컨버터",
     "geoms": [
      "e_buck"
     ],
     "spec": "DC-DC 20V → 5V, 5A",
     "size": "54 × 23 × 15 mm (XL4015 모듈)",
     "qty": "1",
     "note": "아두이노·센서·서보의 5V 를 만듭니다. 출력을 5.1V 로 맞춘 뒤 연결합니다. 같은 20V 에서 쓰므로 보조배터리의 저전류 자동 꺼짐을 피합니다.",
     "buyKeyword": "DC-DC 강압 컨버터 5V 5A",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DC-DC%20buck%20converter%205V%205A"
      }
     ]
    },
    {
     "id": "e_estop",
     "stage": 10,
     "kind": "전자 부품",
     "name": "비상정지 스위치",
     "geoms": [
      "e_estop_box",
      "e_estop_button"
     ],
     "spec": "버섯형 22 mm, NC 접점 2개",
     "size": "상자 70 × 70 mm",
     "qty": "1",
     "note": "누르면 모터 전원을 끊고 아두이노에 알립니다. 시험할 때는 늘 손이 닿는 곳에 둡니다.",
     "buyKeyword": "비상정지 스위치 22mm 2NC",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=emergency%20stop%20button%2022mm"
      }
     ]
    },
    {
     "id": "e_wires_power",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전원·모터 배선",
     "geoms": [],
     "spec": "USB-C 케이블(PD 100W 지원), 전선 18AWG, 모터 연장 케이블",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "20V 와 모터 선은 굵은 선을 쓰고, 기둥 뒷면을 따라 케이블 타이로 묶습니다. 흔들리는 진자에 걸리지 않게 합니다.",
     "buyKeyword": "전선 18AWG",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=18AWG%20wire"
      }
     ]
    },
    {
     "id": "e_capacitor",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전해 콘덴서",
     "geoms": [
      "e_capacitor"
     ],
     "spec": "2200 µF, 35V 이상",
     "size": "지름 약 16 mm",
     "qty": "1",
     "note": "TB6600 입력(VCC·GND)에 병렬로 달아 전압 출렁임을 흡수합니다. 극성(−)을 꼭 확인합니다.",
     "buyKeyword": "전해 콘덴서 2200uF 35V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%202200uF%2035V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%202200uF%2035V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%202200uF%2035V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%202200uF%2035V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=electrolytic%20capacitor%202200uF%2035V"
      }
     ]
    },
    {
     "id": "e_driver",
     "stage": 10,
     "kind": "전자 부품",
     "name": "모터 드라이버",
     "geoms": [
      "e_driver"
     ],
     "spec": "TB6600 스텝모터 드라이버 (입력 9~42V, 최대 4.0 A, 마이크로스텝 설정)",
     "size": "약 96 × 56 × 33 mm",
     "qty": "1",
     "note": "보조배터리 20V 를 승압 없이 바로 받습니다. 전류 딥스위치를 모터 정격에 맞추고(SF2563C31B401 은 3.1 A 이하 가장 가까운 값), 마이크로스텝은 8 정도로 둡니다. 아두이노의 PUL·DIR·ENA 신호(5V)로 돌립니다.",
     "buyKeyword": "TB6600 스텝모터 드라이버",
     "buy": [
      {
       "shop": "디바이스마트 TB6600 [DRI0043] (상품)",
       "url": "https://www.devicemart.co.kr/goods/view?no=1324927",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TB6600%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TB6600%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TB6600%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TB6600%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TB6600%20stepper%20driver"
      }
     ]
    },
    {
     "id": "e_arduino",
     "stage": 11,
     "kind": "전자 부품",
     "name": "아두이노 우노",
     "geoms": [
      "e_arduino"
     ],
     "spec": "Arduino Uno R3 (호환 보드 가능)",
     "size": "68.6 × 53.4 mm",
     "qty": "1",
     "note": "모터 펄스를 만들고, 엔코더·적외선 공 감지·원점 센서·비상정지 상태를 읽고, 서보로 걸쇠를 엽니다. 공이 1.5초 동안 계속 감지돼야 치도록 해서 손을 뺄 시간을 줍니다.",
     "buyKeyword": "아두이노 우노 R3",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=Arduino%20Uno%20R3"
      }
     ]
    },
    {
     "id": "e_ir_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "적외선 공 감지 센서",
     "geoms": [
      "e_ir_sensor"
     ],
     "spec": "TCRT5000 반사형 적외선 센서 모듈 (디지털 출력, 감도 조절)",
     "size": "센서 약 10 × 6 mm",
     "qty": "1",
     "note": "공 자리 바로 아래 매트에 묻고 위를 보게 합니다. 흰 공 바닥이 2~5 mm 위에 오면 감지합니다. 매트 구멍은 투명 아크릴로 덮어 공이 빠지지 않게 하고, 감도 나사로 공만 감지되게 맞춥니다.",
     "buyKeyword": "TCRT5000 적외선 센서 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TCRT5000%20IR%20sensor%20module"
      }
     ]
    },
    {
     "id": "e_home_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "원점 센서",
     "geoms": [
      "e_home_sensor"
     ],
     "spec": "포토 인터럽터 모듈 (슬롯형)",
     "size": "약 24 × 16 × 20 mm",
     "qty": "1",
     "note": "각도판의 0° 자리에 달아 걸림 핀이 지나가는 것을 감지합니다. 전원을 켤 때 진자 각도 0° 를 맞추는 데 씁니다.",
     "buyKeyword": "포토 인터럽터 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=photo%20interrupter%20module"
      }
     ]
    },
    {
     "id": "e_wires_signal",
     "stage": 11,
     "kind": "전자 부품",
     "name": "신호 배선",
     "geoms": [],
     "spec": "점퍼선, 실드 4심 케이블 (엔코더), 3심 연장선 (센서·서보)",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "엔코더와 센서 선은 모터 선과 떨어뜨려 노이즈를 줄입니다. 공 감지 센서 선은 매트 밑으로 지나가게 합니다.",
     "buyKeyword": "실드 케이블 4심",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shielded%20cable%204%20core"
      }
     ]
    },
    {
     "id": "e_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "거리 센서 TF-Luna",
     "geoms": [
      "e_lidar",
      "e_lidar_lens_0",
      "e_lidar_lens_1"
     ],
     "spec": "TF-Luna 레이저 거리 센서 (0.2~8 m, I2C 모드)",
     "size": "35 × 21 × 12 mm",
     "qty": "1",
     "note": "머리 왼쪽(홀 쪽)에서 홀 깃대를 수평으로 겨눠 거리를 잽니다. 5번 핀(CFG)을 GND 에 이으면 I2C(주소 0x10)로 동작합니다. 통신 전압은 3.3V 입니다.",
     "buyKeyword": "TF-Luna 라이다",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TF-Luna%20lidar"
      }
     ]
    },
    {
     "id": "e_lidar_post",
     "stage": 12,
     "kind": "제작 부품",
     "name": "거리 센서 지지대",
     "geoms": [
      "e_lidar_post",
      "e_lidar_bracket"
     ],
     "spec": "알루미늄 봉 12 mm 또는 각재 + 끝에 센서 받침",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "틸트 측판(고정부)에 붙여 센서가 스윙과 상관없이 멈춰 있게 합니다. 머리 커버도 이 지지대에 붙습니다.",
     "buyKeyword": "알루미늄 환봉 12mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20rod%2012mm"
      }
     ]
    },
    {
     "id": "e_panel",
     "stage": 12,
     "kind": "기성 부품",
     "name": "조작 상자",
     "geoms": [
      "e_panel_box"
     ],
     "spec": "방수 하이박스 100 × 100 × 70",
     "size": "100 × 100 × 70 mm",
     "qty": "1",
     "note": "베이스 뒤 오른쪽에 고정하고, 윗면에 OLED·안전 스위치·채널 버튼 구멍을 냅니다.",
     "buyKeyword": "하이박스 100x100x70",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=junction%20box%20100x100x70"
      }
     ]
    },
    {
     "id": "e_oled",
     "stage": 12,
     "kind": "전자 부품",
     "name": "각도 표시 OLED",
     "geoms": [
      "e_oled",
      "e_oled_screen"
     ],
     "spec": "1.3인치 OLED, I2C 4핀 (SH1106 계열)",
     "size": "약 35 × 33 mm",
     "qty": "1",
     "note": "잰 홀 거리, 고른 채널, 백스윙 각도를 보여 줍니다. VCC 를 아두이노 3.3V 에 이어 I2C 선을 3.3V 로 둡니다 (TF-Luna 와 같은 선을 씀).",
     "buyKeyword": "1.3인치 OLED I2C",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=1.3%20inch%20OLED%20I2C"
      }
     ]
    },
    {
     "id": "e_arm_switch",
     "stage": 12,
     "kind": "전자 부품",
     "name": "안전 스위치",
     "geoms": [
      "e_arm_switch"
     ],
     "spec": "빨간 덮개 달린 토글 스위치",
     "size": "덮개 약 18 × 26 mm",
     "qty": "1",
     "note": "덮개를 올리고 켜야 모터가 움직입니다. 켜짐 상태를 아두이노 D11 로 읽습니다. 모터 전원을 끊는 일은 비상정지가 맡습니다. LED 단자(12V용)는 쓰지 않아도 됩니다.",
     "buyKeyword": "커버 토글 스위치",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=toggle%20switch%20with%20cover"
      }
     ]
    },
    {
     "id": "e_buttons",
     "stage": 12,
     "kind": "전자 부품",
     "name": "채널 버튼 ▲▼",
     "geoms": [
      "e_button_up",
      "e_button_down"
     ],
     "spec": "16 mm 메탈 푸시 버튼 (모멘터리)",
     "size": "지름 16 mm",
     "qty": "2",
     "note": "보정표 채널(그린 빠르기·매트마다 하나)을 바꿉니다. A0·A1 에서 INPUT_PULLUP 으로 읽습니다.",
     "buyKeyword": "16mm 메탈 푸시 버튼",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=16mm%20metal%20push%20button"
      }
     ]
    },
    {
     "id": "e_wires_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "센서·조작부 배선",
     "geoms": [],
     "spec": "4심 케이블 (I2C), 점퍼선",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "TF-Luna 선은 지지대를 따라, 조작 상자 선은 기둥 뒷면을 따라 아두이노로 갑니다. I2C 선은 1 m 안쪽으로 짧게 합니다.",
     "buyKeyword": "4심 케이블",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=4%20core%20cable"
      }
     ]
    },
    {
     "id": "h_head",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "머리와 모자",
     "geoms": [
      "h_head",
      "h_eye_left",
      "h_eye_right",
      "h_nose",
      "h_ear_left",
      "h_ear_right",
      "h_cap",
      "h_cap_brim",
      "h_neck"
     ],
     "spec": "제작 제안: 스티로폼 공 + 골프 모자",
     "size": "머리 약 160 × 190 × 210 mm (모델)",
     "qty": "1",
     "note": "거리 센서 지지대에 붙이므로 스윙에 영향이 없습니다. 왼쪽 볼에 붙은 거리 센서의 렌즈를 가리지 않게 합니다.",
     "buyKeyword": "스티로폼 공 200mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=styrofoam%20ball%20200mm"
      }
     ]
    },
    {
     "id": "h_chest",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "가슴과 어깨 커버",
     "geoms": [
      "h_chest",
      "h_shoulder_left",
      "h_shoulder_right"
     ],
     "spec": "제작 제안: EVA 폼을 깎아 만들고 티셔츠를 입힘",
     "size": "가슴 약 350 × 240 × 360 mm (모델)",
     "qty": "1",
     "note": "어깨 바에 붙어 함께 흔들립니다. 무게가 더해지면 스윙 속도와 거리가 바뀌므로 최대한 가볍게 만들고, 단 무게를 재서 모델에 반영하세요. 각도판·걸쇠를 가리지 않게 뒤를 터 둡니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_arm",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "팔 커버",
     "geoms": [
      "h_upper_arm_left",
      "h_upper_arm_right",
      "h_elbow_left",
      "h_elbow_right",
      "h_forearm_left",
      "h_forearm_right"
     ],
     "spec": "제작 제안: 폼 튜브(배관 보온재)를 팔 링크에 씌움",
     "size": "굵기 약 70~85 mm (모델)",
     "qty": "2",
     "note": "팔 링크와 함께 흔들립니다. 가슴 커버와 같은 이유로 가벼운 재료를 쓰세요.",
     "buyKeyword": "배관 보온재 폼 튜브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=foam%20pipe%20insulation"
      }
     ]
    },
    {
     "id": "h_hand",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "손 (장갑)",
     "geoms": [
      "h_hand_left",
      "h_hand_right"
     ],
     "spec": "제작 제안: 골프 장갑에 솜을 채워 클램프에 씌움",
     "size": "약 85 × 90 × 110 mm (모델)",
     "qty": "2",
     "note": "클램프 조임 볼트를 가리지 않게 만들어 퍼터를 바꾸기 쉽게 합니다.",
     "buyKeyword": "골프 장갑",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20glove"
      }
     ]
    },
    {
     "id": "h_body",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "배와 골반",
     "geoms": [
      "h_belly",
      "h_pelvis"
     ],
     "spec": "제작 제안: 폼 블록 + 셔츠·바지",
     "size": "골반 약 320 × 210 × 210 mm (모델)",
     "qty": "1",
     "note": "기둥에 고정합니다. 기둥 뒷면의 제어 보드에 손이 닿도록 뒤쪽을 여닫게 만듭니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_leg",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "다리",
     "geoms": [
      "h_thigh_left",
      "h_thigh_right",
      "h_knee_left",
      "h_knee_right",
      "h_shin_left",
      "h_shin_right"
     ],
     "spec": "제작 제안: 폼 튜브나 마네킹 다리 + 바지",
     "size": "허벅지 굵기 약 130 mm (모델)",
     "qty": "2",
     "note": "가새와 겹치는 자리는 홈을 파서 끼웁니다. 고정부라 스윙에 영향이 없습니다.",
     "buyKeyword": "마네킹 다리",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=mannequin%20legs"
      }
     ]
    },
    {
     "id": "h_shoe",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "신발",
     "geoms": [
      "h_shoe_left",
      "h_shoe_right"
     ],
     "spec": "제작 제안: 실제 골프화",
     "size": "약 110 × 260 mm (모델)",
     "qty": "2",
     "note": "베이스에 나사로 고정합니다. 전원 공급기와 비상정지 상자를 가리지 않게 놓습니다.",
     "buyKeyword": "골프화",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20shoes"
      }
     ]
    }
   ],
   "geomPart": {
    "base": "base",
    "ballast_left": "ballast",
    "ballast_right": "ballast",
    "column": "column",
    "brace_left": "brace_side",
    "brace_right": "brace_side",
    "brace_rear": "brace_rear",
    "tilt_cheek_left": "tilt_cheek",
    "tilt_cheek_right": "tilt_cheek",
    "tilt_bolt": "tilt_bolt",
    "tilt_slot_left_0": "tilt_slot",
    "tilt_slot_left_1": "tilt_slot",
    "tilt_slot_left_2": "tilt_slot",
    "tilt_slot_left_3": "tilt_slot",
    "tilt_slot_right_0": "tilt_slot",
    "tilt_slot_right_1": "tilt_slot",
    "tilt_slot_right_2": "tilt_slot",
    "tilt_slot_right_3": "tilt_slot",
    "shelf": "shelf",
    "tilt_block": "tilt_block",
    "bearing_front": "bearing",
    "bearing_rear": "bearing",
    "tilt_knob_left": "tilt_knob",
    "tilt_knob_right": "tilt_knob",
    "axle": "axle",
    "collar_front": "collar",
    "collar_rear": "collar",
    "flange": "flange",
    "shoulder_bar": "shoulder_bar",
    "arm_left": "arm",
    "arm_right": "arm",
    "crossbar": "crossbar",
    "grip_clamp": "grip_clamp",
    "putter_grip": "putter",
    "putter_shaft": "putter",
    "putter_head": "putter",
    "ball": "ball",
    "ball_stripe": "ball",
    "target": "target",
    "target_line": "target",
    "t_angle_plate": "t_angle",
    "t_catch_pin": "t_catch_pin",
    "t_latch": "t_latch",
    "t_latch_pin": "t_latch",
    "e_servo": "e_servo",
    "t_servo_link": "t_servo_link",
    "motor_plate": "motor_plate",
    "motor": "motor",
    "motor_shaft": "motor",
    "motor_pulley": "motor_pulley",
    "axle_pulley": "axle_pulley",
    "timing_belt_0": "timing_belt",
    "timing_belt_1": "timing_belt",
    "encoder": "encoder",
    "encoder_coupling": "encoder_coupling",
    "encoder_bracket_0": "encoder_bracket",
    "encoder_bracket_1": "encoder_bracket",
    "e_powerbank": "e_powerbank",
    "e_pd_trigger": "e_pd_trigger",
    "e_fuse": "e_fuse",
    "e_buck": "e_buck",
    "e_estop_box": "e_estop",
    "e_estop_button": "e_estop",
    "e_wire_power_0": "e_wires_power",
    "e_wire_power_1": "e_wires_power",
    "e_wire_power_2": "e_wires_power",
    "e_wire_estop_0": "e_wires_power",
    "e_wire_motor_0": "e_wires_power",
    "e_wire_motor_1": "e_wires_power",
    "e_capacitor": "e_capacitor",
    "e_driver": "e_driver",
    "e_arduino": "e_arduino",
    "e_ir_sensor": "e_ir_sensor",
    "e_home_sensor": "e_home_sensor",
    "e_wire_ir_0": "e_wires_signal",
    "e_wire_ir_1": "e_wires_signal",
    "e_wire_ir_2": "e_wires_signal",
    "e_wire_ir_3": "e_wires_signal",
    "e_wire_servo_0": "e_wires_signal",
    "e_wire_servo_1": "e_wires_signal",
    "e_wire_servo_2": "e_wires_signal",
    "e_wire_encoder_0": "e_wires_signal",
    "e_wire_encoder_1": "e_wires_signal",
    "e_lidar": "e_lidar",
    "e_lidar_lens_0": "e_lidar",
    "e_lidar_lens_1": "e_lidar",
    "e_lidar_post": "e_lidar_post",
    "e_lidar_bracket": "e_lidar_post",
    "e_panel_box": "e_panel",
    "e_oled": "e_oled",
    "e_oled_screen": "e_oled",
    "e_arm_switch": "e_arm_switch",
    "e_button_up": "e_buttons",
    "e_button_down": "e_buttons",
    "e_wire_lidar_0": "e_wires_lidar",
    "e_wire_lidar_1": "e_wires_lidar",
    "e_wire_lidar_2": "e_wires_lidar",
    "e_wire_lidar_3": "e_wires_lidar",
    "e_wire_panel_0": "e_wires_lidar",
    "e_wire_panel_1": "e_wires_lidar",
    "e_wire_panel_2": "e_wires_lidar",
    "h_head": "h_head",
    "h_eye_left": "h_head",
    "h_eye_right": "h_head",
    "h_nose": "h_head",
    "h_ear_left": "h_head",
    "h_ear_right": "h_head",
    "h_cap": "h_head",
    "h_cap_brim": "h_head",
    "h_neck": "h_head",
    "h_chest": "h_chest",
    "h_shoulder_left": "h_chest",
    "h_shoulder_right": "h_chest",
    "h_upper_arm_left": "h_arm",
    "h_upper_arm_right": "h_arm",
    "h_elbow_left": "h_arm",
    "h_elbow_right": "h_arm",
    "h_forearm_left": "h_arm",
    "h_forearm_right": "h_arm",
    "h_hand_left": "h_hand",
    "h_hand_right": "h_hand",
    "h_belly": "h_body",
    "h_pelvis": "h_body",
    "h_thigh_left": "h_leg",
    "h_thigh_right": "h_leg",
    "h_knee_left": "h_leg",
    "h_knee_right": "h_leg",
    "h_shin_left": "h_leg",
    "h_shin_right": "h_leg",
    "h_shoe_left": "h_shoe",
    "h_shoe_right": "h_shoe"
   },
   "hw": {
    "rows": [
     {
      "name": "산요덴키 NEMA 23 스텝모터 2.35 N·m",
      "item": "산요덴키 56각 바이폴라 스테핑모터 SF2563C31B401 (2.35 N·m, 3.1 A)",
      "qty": 1,
      "price": 62700,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=14899538",
      "parts": [
       "motor"
      ],
      "approx": false,
      "note": "재고 67개, 축 지름 확인 (풀리 구멍)"
     },
     {
      "name": "TB6600 스텝모터 드라이버",
      "item": "TB6600 스테퍼 모터 드라이버 [DRI0043] (9~42V, 0.5~4.0 A)",
      "qty": 1,
      "price": 35200,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1324927",
      "parts": [
       "e_driver"
      ],
      "approx": false,
      "note": "재고 11개"
     },
     {
      "name": "모터 풀리 HTD 5M 20T",
      "item": "HTD 5M 20T 8mm 15mm 폭",
      "qty": 1,
      "price": 10000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm",
      "parts": [
       "motor_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "회전축 풀리 HTD 5M 60T",
      "item": "HTD 5M 60T 8mm 15mm 폭",
      "qty": 1,
      "price": 25000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm",
      "parts": [
       "axle_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "타이밍 벨트 HTD 5M 400 mm",
      "item": "HTD 5M 폐루프 벨트 15mm 폭",
      "qty": 1,
      "price": 10000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm",
      "parts": [
       "timing_belt"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 커플링",
      "item": "알루미늄 플렉스 샤프트 커플러 5~8mm [1176] (구멍 확인)",
      "qty": 1,
      "price": 8360,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P013152825",
      "parts": [
       "encoder_coupling"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "엔코더 지지 스페이서 M3",
      "item": "M3 서포트 스페이서",
      "qty": 2,
      "price": 500,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C",
      "parts": [
       "encoder_bracket"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "축 엔코더",
      "item": "증분형 광전 로터리 엔코더 400P/R [SEN0230]",
      "qty": 1,
      "price": 38610,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P008178822",
      "parts": [
       "encoder"
      ],
      "approx": false,
      "note": "600P/R 대신 400P/R. 디바이스마트 ENAB400-C 는 69,300원"
     },
     {
      "name": "전해 콘덴서 2200 µF 35V",
      "item": "NHA 35V 2200UF 16*25",
      "qty": 1,
      "price": 1331,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P015872163",
      "parts": [
       "e_capacitor"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "필로우 블록 베어링 KP08",
      "item": "베어링 블록 KP08",
      "qty": 2,
      "price": 4000,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P006190918",
      "parts": [
       "bearing"
      ],
      "approx": true,
      "note": "가격 미표시(견적 요청)"
     },
     {
      "name": "회전축 8 mm",
      "item": "8mm D컷 샤프트 D8 (길이 확인)",
      "qty": 1,
      "price": 9900,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16886324",
      "parts": [
       "axle"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "샤프트 칼라 8 mm",
      "item": "셋스크루형 샤프트 칼라",
      "qty": 2,
      "price": 2500,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm",
      "parts": [
       "collar"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "플랜지 커플링 8 mm",
      "item": "모터 플랜지커플링 MFC 내경 3~12파이 (8파이 선택)",
      "qty": 1,
      "price": 5500,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P017191063",
      "parts": [
       "flange"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 힌지 볼트 M10×130",
      "item": "고장력 육각 볼트 M10 130mm",
      "qty": 1,
      "price": 1310,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=18056644",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M10 너트",
      "item": "육각너트(스틸) M10 (판매 단위 확인)",
      "qty": 2,
      "price": 44,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16625357",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 고정 손잡이 볼트 M6",
      "item": "오각 노브볼트 M6x30",
      "qty": 2,
      "price": 660,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=10911392",
      "parts": [
       "tilt_knob"
      ],
      "approx": false,
      "note": "받침판 인서트 너트 깊이에 맞춰 길이 선택"
     },
     {
      "name": "M6 볼트 (걸림 핀·클램프)",
      "item": "철육각볼트 M6 (길이 선택)",
      "qty": 4,
      "price": 55,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=41151",
      "parts": [
       "t_catch_pin"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M6 나비너트 (그립 클램프)",
      "item": "나비 너트 - M6",
      "qty": 4,
      "price": 44,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1330965",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "걸쇠 복귀 스프링",
      "item": "인장 코일 스프링 8505",
      "qty": 1,
      "price": 1980,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15296403",
      "parts": [],
      "approx": false,
      "note": "치수 확인 (약하면 엘레파츠 1.5Ø/14Ø/60mm)"
     },
     {
      "name": "걸쇠 서보 MG996R",
      "item": "MG996R 호환 서보모터 180도 [VLT-MT056]",
      "qty": 1,
      "price": 7260,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961062",
      "parts": [
       "e_servo"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "보조배터리 PD 100W",
      "item": "Coms PD PPS 100W 보조배터리 20000mAh [UB459]",
      "qty": 1,
      "price": 80080,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15815126",
      "parts": [
       "e_powerbank"
      ],
      "approx": false,
      "note": "20V 출력 확인. 더 싸게: 아이씨뱅큐 엑티몬 PD65W 49,940원"
     },
     {
      "name": "PD 트리거 보드 20V",
      "item": "USB C PD 트리거 모듈 20V [HPRO-0010]",
      "qty": 1,
      "price": 3520,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=14993956",
      "parts": [
       "e_pd_trigger"
      ],
      "approx": false,
      "note": "디바이스마트 품절, 입고 확인"
     },
     {
      "name": "퓨즈와 퓨즈 홀더",
      "item": "자동차 블레이드 퓨즈 홀더 + 10A 퓨즈",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94",
      "parts": [
       "e_fuse"
      ],
      "approx": true,
      "note": "디바이스마트 품절"
     },
     {
      "name": "강압 컨버터 5V",
      "item": "XL4015 강하형 DC-DC 5A 가변 [SZH-PWSD-009]",
      "qty": 1,
      "price": 1650,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1321141",
      "parts": [
       "e_buck"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "비상정지 스위치 (2NC, 보호커버)",
      "item": "(PP-B275) 보호커버박스 일체형 비상정지스위치 (2B)",
      "qty": 1,
      "price": 36960,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019041521",
      "parts": [
       "e_estop"
      ],
      "approx": false,
      "note": "반품 불가 상품, 디바이스마트 품절"
     },
     {
      "name": "USB-C PD 100W 케이블",
      "item": "Coms USB 3.1 Type C PD 케이블 1M 100W 5A E-Marker [IF793]",
      "qty": 1,
      "price": 6050,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15816280",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "전원 전선 18AWG",
      "item": "UL2468 18AWG 2색 전원 케이블 키트 6M",
      "qty": 1,
      "price": 17600,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=12521271",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "아두이노 우노 R3",
      "item": "아두이노 우노 R3 호환 보드 (케이블 포함)",
      "qty": 1,
      "price": 14850,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007320613",
      "parts": [
       "e_arduino"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "적외선 공 감지 센서",
      "item": "(PP-A144) TCRT5000 모듈",
      "qty": 1,
      "price": 792,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019040557",
      "parts": [
       "e_ir_sensor"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "원점 센서 (포토 인터럽터)",
      "item": "포토 인터럽터 모듈 KY-010 [VLT-LCM019]",
      "qty": 1,
      "price": 1210,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15959474",
      "parts": [
       "e_home_sensor"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "엔코더 실드 케이블 4심",
      "item": "카나레 L-4E6S 1미터",
      "qty": 2,
      "price": 2860,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016613573",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 없음"
     },
     {
      "name": "점퍼선",
      "item": "점퍼 케이블 40pcs 20cm M/F",
      "qty": 1,
      "price": 3080,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007324313",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "케이블 타이",
      "item": "재사용 케이블타이 150mm (10개)",
      "qty": 2,
      "price": 209,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=12740846",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "거리 센서 TF-Luna",
      "item": "TF Luna I2C",
      "qty": 1,
      "price": 41836,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P013974134",
      "parts": [
       "e_lidar"
      ],
      "approx": false,
      "note": "디바이스마트는 176,000원 (구매대행)"
     },
     {
      "name": "안전 스위치 (커버 토글)",
      "item": "Illuminated Toggle Switch with Cover - Red [ada-3218]",
      "qty": 1,
      "price": 7920,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15819640",
      "parts": [
       "e_arm_switch"
      ],
      "approx": false,
      "note": "LED 12V용"
     },
     {
      "name": "채널 버튼 ▲▼",
      "item": "LED 메탈 푸쉬 스위치 링(파랑) [HX16-A3]",
      "qty": 2,
      "price": 4400,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1325031",
      "parts": [
       "e_buttons"
      ],
      "approx": false,
      "note": "모멘터리·5V LED 옵션 확인"
     },
     {
      "name": "각도 표시 OLED 1.3인치",
      "item": "아두이노 1.3인치 OLED 4핀 I2C 모듈 (WHITE) [VLT-OL002]",
      "qty": 1,
      "price": 9460,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961063",
      "parts": [
       "e_oled"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "조작 상자",
      "item": "Coms 하이박스 100x100x70 IP65",
      "qty": 1,
      "price": 2420,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016383262",
      "parts": [
       "e_panel"
      ],
      "approx": false,
      "note": "디바이스마트 하이박스는 재고 1개"
     }
    ],
    "total": 478321,
    "skip": {}
   }
  },
  "direct": {
   "stages": [
    {
     "n": 1,
     "title": "베이스와 밸러스트",
     "goal": "로봇이 올라설 평평하고 무거운 바닥을 만듭니다.",
     "steps": [
      "합판 18T 를 700 × 630 mm 로 재단합니다.",
      "바닥에 수평 조절 발을 달거나 수평인 자리를 고릅니다.",
      "뒤쪽 좌우에 밸러스트(추·모래주머니)를 고정합니다."
     ],
     "check": [
      "수평계로 앞뒤·좌우 수평 확인",
      "손으로 밀어도 바닥판이 미끄러지지 않는지"
     ],
     "extras": [
      {
       "name": "수평 조절 발 (선택)",
       "buyKeyword": "수평조절발 M8",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=leveling%20feet%20M8"
        }
       ]
      }
     ]
    },
    {
     "n": 2,
     "title": "기둥과 가새",
     "goal": "회전축을 받칠 기둥을 세우고 세 방향에서 버팁니다.",
     "steps": [
      "구조목 2×4 두 장을 본드와 나사로 겹쳐 길이 약 1,150 mm 기둥을 만듭니다.",
      "기둥을 베이스 뒤쪽 가운데에 세웁니다.",
      "좌우 가새 2개(약 590 mm)와 뒤 가새 1개(약 585 mm)로 기둥을 버팁니다."
     ],
     "check": [
      "기둥이 앞뒤·좌우로 수직인지 (수평계·다림추)",
      "기둥 꼭대기를 좌우로 밀었을 때 흔들림이 거의 없는지"
     ],
     "extras": [
      {
       "name": "목공 본드",
       "buyKeyword": "목공용 본드",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        }
       ]
      },
      {
       "name": "목재용 나사",
       "buyKeyword": "목재용 피스 75mm",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        }
       ]
      }
     ]
    },
    {
     "n": 3,
     "title": "틸트 브래킷",
     "goal": "축 유닛을 0~20도 기울일 수 있는 힌지를 만듭니다.",
     "steps": [
      "합판 12T 140 × 140 mm 측판 두 장을 겹쳐 놓고, M10 힌지 구멍과 원호 긴 구멍(힌지 구멍 중심에서 반지름 50 mm, 폭 7 mm, 0~20°)을 한 번에 뚫습니다.",
      "측판 두 장을 기둥 꼭대기 양옆에 붙입니다.",
      "M10 볼트를 끼웁니다 (아직 조이지 않음)."
     ],
     "check": [
      "볼트 중심 높이: 틸트 0도 모델 기준 지면에서 약 1,179 mm",
      "볼트가 좌우(스윙 방향)와 나란한지",
      "두 측판의 원호 구멍이 겹쳐 보았을 때 어긋나지 않는지"
     ],
     "extras": [
      {
       "name": "디지털 각도계 (틸트 맞춤)",
       "buyKeyword": "디지털 각도계 자석",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=digital%20angle%20gauge%20magnetic"
        }
       ]
      }
     ]
    },
    {
     "n": 4,
     "title": "축 유닛 (받침판과 베어링)",
     "goal": "회전축이 정확히 일직선으로 돌 자리를 만들고, 틸트 각도를 고정합니다.",
     "steps": [
      "받침판(89 × 230 mm) 아래에 틸트 블록을 붙이고 M10 볼트에 겁니다.",
      "KP08 베어링 두 개를 140 mm 간격으로 받침판 위에 올립니다.",
      "8 mm 봉을 두 베어링에 끼운 채로 베어링 나사를 조입니다 (정렬 맞춤).",
      "받침판 양옆(힌지 볼트에서 뒤로 40 mm, 위로 31 mm)에 M6 인서트 너트를 박고, 측판의 원호 구멍으로 손잡이 볼트를 끼웁니다.",
      "디지털 각도계를 받침판 위에 올려 0·10·20° 중 하나로 맞추고 손잡이 볼트를 조입니다."
     ],
     "check": [
      "봉을 손가락으로 돌렸을 때 걸림 없이 도는지",
      "틸트 0도에서 받침판이 수평인지",
      "손잡이 볼트를 조인 뒤 받침판 뒤를 눌러도 각도가 바뀌지 않는지"
     ],
     "extras": [
      {
       "name": "M6 인서트 너트 (나무용)",
       "buyKeyword": "M6 인서트 너트 목재용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20threaded%20insert%20wood"
        }
       ]
      }
     ]
    },
    {
     "n": 5,
     "title": "회전축과 어깨 바",
     "goal": "유일한 관절인 회전축에 어깨 바를 답니다.",
     "steps": [
      "8 mm 연마봉(약 280 mm)의 플랜지·풀리·커플링 자리에 줄로 D컷(평면, 깊이 약 0.5 mm)을 냅니다.",
      "앞 칼라, GT2 풀리, 뒤 칼라를 차례로 끼우며 회전축을 두 베어링에 넣고, 칼라로 앞뒤 움직임을 없앱니다.",
      "플랜지 커플링을 어깨 바(30 × 40 × 400 mm) 가운데에 나사로 고정합니다.",
      "플랜지를 회전축 앞쪽 끝 D컷에 맞춰 고정합니다."
     ],
     "check": [
      "회전축 높이: 틸트 0도에서 지면에서 약 1,234 mm",
      "어깨 바를 손으로 돌렸을 때 부드럽게 도는지",
      "칼라를 조인 뒤 축이 앞뒤로 밀리지 않는지",
      "셋스크루가 모두 D컷 평면에 닿아 있는지 (둥근 면에 조이면 큰 토크에 미끄러짐)"
     ],
     "extras": [
      {
       "name": "평줄 (D컷 가공)",
       "buyKeyword": "평줄 철공용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        }
       ]
      },
      {
       "name": "나사 고정제 (중강도)",
       "buyKeyword": "나사 고정제 록타이트 243",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        }
       ]
      }
     ]
    },
    {
     "n": 6,
     "title": "팔 삼각형과 그립 클램프",
     "goal": "어깨·두 팔·손이 하나의 단단한 삼각형이 되게 합니다.",
     "steps": [
      "팔 링크 두 개(20 × 30 × 약 580 mm)를 어깨 바에 M6 볼트로 답니다 (볼트 간격 320 mm).",
      "두 팔 아래 끝을 그립 클램프에 모아 고정합니다.",
      "두 팔 중간에 가로 보강대(200 mm)를 붙입니다. 이음부는 본드 + M6 볼트 4세트."
     ],
     "check": [
      "회전축에서 클램프 중심까지 540 mm",
      "클램프가 회전축 바로 아래에 오는지 (좌우 대칭이어야 정지 자세가 0도)",
      "삼각형을 비틀어도 이음부가 놀지 않는지"
     ],
     "extras": [
      {
       "name": "M6 볼트·와셔·너트 4세트",
       "buyKeyword": "M6 볼트 너트 와셔 세트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%20nut%20washer%20set"
        }
       ]
      }
     ]
    },
    {
     "n": 7,
     "title": "퍼터 장착과 진자 시험",
     "goal": "퍼터를 물리고, 손으로 들었다 놓아 진자 퍼팅을 시험합니다.",
     "steps": [
      "34인치 퍼터 그립을 고무 시트와 함께 클램프에 물리고 M6 볼트 + 나비너트로 조입니다.",
      "라이각 70도로 헤드가 바닥과 나란하고, 헤드 바닥과 지면 사이가 5 mm 가 되게 맞춥니다.",
      "3 m 지점에 홀 표시를 하고, 퍼터를 20도 들어 올렸다가 놓아 공을 칩니다."
     ],
     "check": [
      "놓으면 저절로 0도로 돌아와 멈추는지",
      "스윙 중 헤드가 바닥에 닿지 않는지",
      "20도에서 공이 굴러간 거리 (시뮬레이션: 스팀프 10 그린에서 약 2.6 m)"
     ],
     "extras": [
      {
       "name": "M6 나비너트",
       "buyKeyword": "M6 나비너트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20wing%20nut"
        }
       ]
      },
      {
       "name": "고무 시트 2T",
       "buyKeyword": "고무판 2T",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        }
       ]
      }
     ]
    },
    {
     "n": 8,
     "title": "백스윙 걸쇠와 서보",
     "goal": "진자를 백스윙 각도에 걸어 두었다가, 서보가 걸쇠를 열면 중력으로 칩니다.",
     "steps": [
      "각도판을 받침판 앞쪽에 세우고, 어깨 바 오른쪽 끝(축에서 170 mm)에 걸림 핀을 답니다.",
      "걸쇠를 원하는 각도 구멍(예: 20°)에 꽂습니다. 진자를 들어 올리면 핀이 걸쇠에 걸려 멈춥니다.",
      "걸쇠 옆 각도판 뒤쪽에 서보를 달고, 서보 혼과 걸쇠를 연결 막대로 잇습니다.",
      "아직 전원 없이 시험합니다: 진자를 걸어 두고, 서보 혼을 손으로 돌려 걸쇠를 열어 공을 칩니다."
     ],
     "check": [
      "진자를 들면 걸쇠가 소리 나게 확실히 걸리는지",
      "서보 혼을 조금만 돌려도 걸쇠가 열리는지 (서보 힘보다 훨씬 작은 힘)",
      "걸쇠가 열린 뒤 핀이 걸리지 않고 지나가는지",
      "열린 걸쇠가 스프링으로 다시 닫히는지"
     ],
     "extras": [
      {
       "name": "걸쇠 복귀 스프링",
       "buyKeyword": "압축 스프링 소형",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=small%20compression%20spring"
        }
       ]
      },
      {
       "name": "서보 브래킷",
       "buyKeyword": "MG996R 서보 브래킷",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo%20bracket"
        }
       ]
      }
     ]
    },
    {
     "n": 9,
     "title": "모터와 엔코더 (직결)",
     "goal": "모터를 회전축에 직결하고, 회전축 위에 엔코더를 따로 달아 진자 각도를 잽니다.",
     "steps": [
      "받침판 뒤 끝에 모터 고정판(합판 12T 90 × 90 mm)을 세우고 모터 돌출부 구멍을 회전축과 일직선으로 냅니다.",
      "NEMA 23 모터를 고정하고 디스크 커플링(8↔8 mm)으로 회전축과 잇습니다. 두 축 끝이 커플링 안에서 2~3 mm 떨어지게 합니다.",
      "두 베어링 사이 받침판에 엔코더 지지대를 세우고, 회전축 위 59 mm 에 600P/R 엔코더를 답니다.",
      "5단계에서 끼워 둔 회전축 GT2 풀리와 엔코더 풀리를 GT2 벨트(폭 6 mm, 둘레 약 158 mm)로 잇고 지지대의 긴 구멍으로 장력을 맞춥니다."
     ],
     "check": [
      "모터로 들 수 있는 백스윙은 약 21°(틸트 0°) 까지입니다. 20° 로 들어 1초 이상 버티는지 확인하고, 그 이상은 손으로 들어 걸쇠에 거세요",
      "모터 힘을 푼 상태(ENA 끔)에서 손으로 돌렸을 때 저항이 작은지. 크면 중력 릴리스가 약해지므로 전자 클러치를 검토 (문서 02)",
      "커플링의 축심이 어긋나 덜컹거리지 않는지",
      "진자를 1° 움직이면 엔코더가 약 6.7 카운트(4체배) 바뀌는지"
     ],
     "extras": [
      {
       "name": "M5 볼트·와셔 (모터 고정)",
       "buyKeyword": "M5 16mm 육각볼트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M5%2016mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M5%2016mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M5%2016mm%20hex%20bolt"
        }
       ]
      }
     ]
    },
    {
     "n": 10,
     "title": "전원과 비상정지 (보조배터리)",
     "goal": "보조배터리의 PD 20V 를 승압해 모터 드라이버에, 강압해 제어 장치에 주고, 언제든 모터를 끊을 수 있게 합니다.",
     "steps": [
      "보조배터리, PD 트리거 보드, 퓨즈, 승압·강압 컨버터를 베이스 앞쪽 왼편에, 비상정지 상자를 앞쪽 오른편에 고정합니다.",
      "PD 트리거를 20V 로 맞추고, 테스터로 20V 가 나오는지 먼저 확인합니다.",
      "승압 컨버터에 20V 를 넣고 출력을 36V 로 맞춥니다. 드라이버를 연결하기 전에 테스터로 확인합니다.",
      "모터 드라이버를 기둥 뒷면에 붙이고 모터 선 4가닥(A+ A− B+ B−)과 모터 엔코더 선을 연결합니다.",
      "배선도대로 20V → 퓨즈 → 비상정지 접점1 → 승압 컨버터(36V) → 드라이버 V+ 로 잇고, 드라이버 입력에 1000 µF 63V 콘덴서를 극성에 맞게 답니다.",
      "강압 컨버터 출력을 5.1V 로 맞춘 뒤 아두이노·서보 전원으로 씁니다."
     ],
     "check": [
      "전원을 넣기 전에 테스터로 20V·36V·5V 극성과 단락 확인",
      "비상정지를 누르면 드라이버 전원이 꺼지는지",
      "대기 상태로 몇 분 두어도 보조배터리가 저절로 꺼지지 않는지",
      "모터를 갑자기 움직여도 아두이노가 리셋되지 않는지",
      "시험 중에는 보조배터리를 충전하면서 쓰지 않기 (충전 전환 순간 출력이 끊길 수 있음)",
      "배선이 흔들리는 진자·퍼터에 닿지 않는지"
     ],
     "extras": [
      {
       "name": "USB-C 케이블 (PD 100W, e-marker)",
       "buyKeyword": "USB C 케이블 100W",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20cable%20100W"
        }
       ]
      },
      {
       "name": "케이블 타이",
       "buyKeyword": "케이블 타이",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        }
       ]
      },
      {
       "name": "콘센트 전원으로 쓸 때: SMPS 36V",
       "buyKeyword": "SMPS 36V",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=SMPS%2036V"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=SMPS%2036V"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=SMPS%2036V"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=SMPS%2036V"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=36V%20power%20supply"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도: 보조배터리, PD 트리거, 퓨즈, 비상정지, 승압 컨버터, 폐루프 드라이버, 모터, 강압 컨버터, 아두이노, 엔코더, 적외선 센서, 원점 센서, 서보"
     }
    },
    {
     "n": 11,
     "title": "아두이노와 센서",
     "goal": "아두이노가 공을 감지하고, 걸쇠를 열고, 모터와 센서를 다루게 합니다.",
     "steps": [
      "아두이노를 기둥 뒷면 드라이버 위에 붙입니다.",
      "적외선 센서를 공 자리 바로 아래 매트에 묻고(투명 아크릴 창), 원점 센서를 각도판 0° 자리에 답니다.",
      "아래 핀 배치표대로 연결합니다. 엔코더 A·B 는 풀업이 필요합니다 (내부 풀업, 노이즈가 있으면 4.7 kΩ 외부 풀업).",
      "적외선 센서의 감도 나사를 돌려, 공을 올리면 켜지고 공을 치우면 꺼지게 맞춥니다.",
      "동작 순서: ① 전원을 켜면 원점 센서로 0° 를 찾음 → ② 모터로 진자를 들어 걸쇠에 걸고 모터 힘을 풂(ENA) → ③ 적외선 센서가 공을 1.5초 동안 계속 감지 → ④ 서보로 걸쇠를 열어 중력으로 퍼팅 → ⑤ 서보 복귀, 다음 공을 기다림"
     ],
     "check": [
      "공을 놓고 1.5초 뒤에 퍼팅하는지, 그 전에 공을 치우면 취소되는지",
      "손을 센서 위로 스치기만 해서는 퍼팅하지 않는지",
      "원점 찾기: 전원을 켜면 진자가 천천히 움직여 원점 센서에서 0° 를 잡는지",
      "비상정지를 누르면 D9 가 HIGH 가 되고 펄스와 서보가 멈추는지",
      "엔코더 각도와 각도기로 잰 각도 차이가 0.5° 이내인지"
     ],
     "extras": [
      {
       "name": "점퍼선",
       "buyKeyword": "점퍼선 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=dupont%20jumper%20wire"
        }
       ]
      },
      {
       "name": "4.7kΩ 저항",
       "buyKeyword": "저항 4.7K",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=4.7k%20resistor"
        }
       ]
      },
      {
       "name": "투명 아크릴 판 2T (센서 창)",
       "buyKeyword": "아크릴판 2T 투명",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        }
       ]
      },
      {
       "name": "나사 단자 실드 (선택)",
       "buyKeyword": "아두이노 우노 터미널 실드",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=arduino%20uno%20screw%20terminal%20shield"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도"
     },
     "table": {
      "head": [
       "아두이노 핀",
       "연결",
       "설정과 쓰임"
      ],
      "rows": [
       [
        "D2",
        "축 엔코더 A (초록)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D3",
        "축 엔코더 B (흰색)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D4",
        "적외선 공 감지 센서 DO",
        "공이 있으면 LOW, 1.5초 연속이면 퍼팅"
       ],
       [
        "D5",
        "드라이버 PUL+",
        "스텝 펄스 출력"
       ],
       [
        "D6",
        "드라이버 DIR+",
        "방향 출력"
       ],
       [
        "D7",
        "드라이버 ENA+",
        "모터 힘 풀기 (걸쇠가 잡은 뒤, 중력 릴리스)"
       ],
       [
        "D8",
        "원점 센서 OUT",
        "스윙 0° 감지"
       ],
       [
        "D9",
        "비상정지 접점2 (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 HIGH → 즉시 정지"
       ],
       [
        "D10",
        "걸쇠 서보 SIG",
        "서보 제어 (걸쇠 열기·닫기)"
       ],
       [
        "D11",
        "안전 스위치 (다른 쪽은 GND)",
        "INPUT_PULLUP, 켜면 LOW → 모터 동작 허용"
       ],
       [
        "A0",
        "채널 버튼 ▲ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A1",
        "채널 버튼 ▼ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A4 (SDA)",
        "TF-Luna 3번 핀 SDA, OLED SDA",
        "I2C 데이터 (TF-Luna 0x10, OLED 0x3C)"
       ],
       [
        "A5 (SCL)",
        "TF-Luna 4번 핀 SCL, OLED SCL",
        "I2C 클록"
       ],
       [
        "5V",
        "엔코더 VCC, 적외선 센서 VCC, 원점 센서 VCC, TF-Luna 1번 핀",
        "센서 전원 (서보는 강압 5V 에서 직접)"
       ],
       [
        "3.3V",
        "OLED VCC",
        "I2C 풀업을 3.3V 로 둠 (TF-Luna 통신 전압)"
       ],
       [
        "GND",
        "모든 센서·서보·스위치 GND, TF-Luna 2번·5번 핀, 드라이버 PUL−·DIR−·ENA−, 강압 컨버터 GND",
        "공통 접지 (TF-Luna 5번 핀 GND = I2C 모드)"
       ],
       [
        "5V 핀 / USB",
        "강압 컨버터 5V / 컴퓨터 USB",
        "평소 전원은 강압 5V, USB 는 프로그램을 올릴 때만"
       ]
      ]
     }
    },
    {
     "n": 12,
     "title": "거리 센서와 조작부 (자동 퍼팅)",
     "goal": "TF-Luna 로 홀까지 거리를 재고, 그 거리에 맞는 백스윙으로 스스로 퍼팅합니다. 조작 상자에서 안전 스위치를 켜고 채널을 고릅니다.",
     "steps": [
      "거리 센서 지지대를 틸트 측판에 붙이고, 끝 받침에 TF-Luna 를 머리 왼쪽(홀 쪽)에 렌즈가 홀을 수평으로 보게 답니다. 5번 핀(CFG)을 GND 에 이어 I2C 모드로 씁니다.",
      "조작 상자(100 × 100 × 70)를 베이스 뒤 오른쪽에 고정하고, 윗면에 OLED 창, 안전 스위치, 채널 버튼 ▲▼ 구멍을 냅니다. 상자 선은 기둥 뒷면을 따라 아두이노로 보냅니다.",
      "핀 배치표대로 잇습니다. TF-Luna 와 OLED 는 I2C(A4·A5)를 같이 쓰고, OLED 전원은 3.3V 입니다. 안전 스위치는 D11, 채널 버튼은 A0·A1 입니다.",
      "홀에 깃대나 흰 표적판을 세워 TF-Luna 가 그것까지의 거리를 재게 합니다. 센서와 공 자리의 앞뒤 차이(약 8 cm)는 프로그램에서 빼 줍니다.",
      "자동 퍼팅 순서: ① 안전 스위치를 켬 (꺼져 있으면 모터가 움직이지 않음) → ② TF-Luna 로 홀까지 거리를 잼 → ③ 고른 채널의 보정표에서 백스윙 각도를 골라 OLED 에 거리·채널·각도를 표시 → ④ 모터로 진자를 그 각도까지 들어 유지 → ⑤ 적외선 센서가 공을 1.5초 감지하면 모터 힘을 풀어 중력으로 치거나(중력 릴리스), 모터로 침(모터 구동)",
      "자동 퍼팅에서는 각도가 매번 바뀌므로 걸쇠를 젖혀 두고 모터로 유지합니다. 모터가 유지하는 동안 10~20 W 를 쓰므로 배터리 시간이 줄어듭니다."
     ],
     "check": [
      "TF-Luna 가 3 m 깃대까지 거리를 ±6 cm 안으로 재는지 (OLED 로 확인)",
      "안전 스위치를 끄면 모터가 움직이지 않는지",
      "▲▼ 로 채널이 바뀌고 OLED 에 표시되는지",
      "백스윙 10~35° 에서 각도별 거리를 재서 채널별 보정표를 만들었는지",
      "비상정지가 눌리면 진자가 멈춘 채 있는지",
      "보조배터리 한 번 충전으로 몇 시간 쓰는지 기록"
     ],
     "extras": [
      {
       "name": "홀 깃대 (거리 측정 표적)",
       "buyKeyword": "퍼팅 연습 깃대",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20green%20flag"
        }
       ]
      },
      {
       "name": "M3 볼트·스페이서 (센서·OLED 고정)",
       "buyKeyword": "M3 볼트 스페이서 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M3%20standoff%20kit"
        }
       ]
      },
      {
       "name": "케이블 글랜드 (조작 상자 선 구멍)",
       "buyKeyword": "케이블 글랜드 PG7",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=cable%20gland%20PG7"
        }
       ]
      }
     ]
    },
    {
     "n": 13,
     "title": "외형 커버 (완성)",
     "goal": "사람 모습의 커버를 씌워 완성합니다. 기능에는 필요 없는 선택 단계입니다.",
     "steps": [
      "머리·배·골반·다리·신발은 고정부(기둥, 베이스, 거리 센서 지지대)에 붙입니다.",
      "가슴·팔·손 커버는 흔들리는 부분에 붙으므로 가벼운 폼으로 만듭니다.",
      "배와 골반 커버는 뒤쪽을 여닫게 만들어 제어 보드와 배선에 손이 닿게 합니다.",
      "커버를 단 뒤 흔들리는 부분의 무게를 다시 재서 모델에 반영하고, 보정표를 다시 확인합니다."
     ],
     "check": [
      "커버가 스윙 중 기둥·가새·각도판·서보에 닿지 않는지",
      "커버를 단 뒤에도 정지 자세가 0도인지 (좌우 무게 균형)",
      "머리 커버가 거리 센서의 렌즈를 가리지 않는지"
     ],
     "extras": [
      {
       "name": "티셔츠·바지 (어린이 큰 치수 등)",
       "buyKeyword": "골프 티셔츠",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        }
       ]
      },
      {
       "name": "골프 모자",
       "buyKeyword": "골프 모자",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20cap"
        }
       ]
      }
     ]
    }
   ],
   "parts": [
    {
     "id": "base",
     "stage": 1,
     "kind": "나무 부재",
     "name": "베이스 판",
     "geoms": [
      "base"
     ],
     "spec": "합판 18T",
     "size": "700 × 630 mm",
     "qty": "1",
     "note": "로봇 전체가 올라서는 바닥판입니다. 앞쪽 끝은 공에서 약 90 mm 떨어집니다."
    },
    {
     "id": "ballast",
     "stage": 1,
     "kind": "기성 부품",
     "name": "밸러스트",
     "geoms": [
      "ballast_left",
      "ballast_right"
     ],
     "spec": "추 또는 모래주머니",
     "size": "약 160 × 140 × 60 mm",
     "qty": "2",
     "note": "베이스 뒤쪽 좌우에 놓아 스윙할 때 로봇이 흔들리거나 밀리지 않게 합니다.",
     "buyKeyword": "모래주머니 웨이트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=sandbag%20weight"
      }
     ]
    },
    {
     "id": "column",
     "stage": 2,
     "kind": "나무 부재",
     "name": "기둥",
     "geoms": [
      "column"
     ],
     "spec": "구조목 2×4 두 겹 (76 × 89)",
     "size": "길이 약 1,150 mm",
     "qty": "1조",
     "note": "회전축 유닛을 받치는 등뼈입니다. 두 장을 본드와 나사로 겹쳐 붙입니다."
    },
    {
     "id": "brace_side",
     "stage": 2,
     "kind": "나무 부재",
     "name": "좌우 가새",
     "geoms": [
      "brace_left",
      "brace_right"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 590 mm",
     "qty": "2",
     "note": "기둥 아래쪽을 좌우에서 버팁니다. 스윙 방향(좌우)으로 기둥이 흔들리는 것을 막는 가장 중요한 보강재입니다."
    },
    {
     "id": "brace_rear",
     "stage": 2,
     "kind": "나무 부재",
     "name": "뒤 가새",
     "geoms": [
      "brace_rear"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 585 mm",
     "qty": "1",
     "note": "기둥이 앞뒤로 기우는 것을 막습니다."
    },
    {
     "id": "tilt_cheek",
     "stage": 3,
     "kind": "나무 부재",
     "name": "틸트 측판",
     "geoms": [
      "tilt_cheek_left",
      "tilt_cheek_right"
     ],
     "spec": "합판 12T",
     "size": "140 × 140 mm",
     "qty": "2",
     "note": "기둥 꼭대기 양옆에 붙여 틸트 힌지 볼트를 받칩니다."
    },
    {
     "id": "tilt_bolt",
     "stage": 3,
     "kind": "기성 부품",
     "name": "틸트 힌지 볼트",
     "geoms": [
      "tilt_bolt"
     ],
     "spec": "M10 볼트·너트",
     "size": "길이 약 130 mm 이상",
     "qty": "1",
     "note": "측판 두 장을 관통하는 힌지입니다. 축 유닛이 이 볼트를 중심으로 0~20도 기울어집니다.",
     "buyKeyword": "M10 육각볼트 130mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M10%20hex%20bolt%20130mm"
      }
     ]
    },
    {
     "id": "tilt_slot",
     "stage": 3,
     "kind": "제작 부품",
     "name": "틸트 고정 원호 구멍",
     "geoms": [],
     "spec": "측판에 뚫는 원호 긴 구멍, 폭 7 mm",
     "size": "힌지 볼트 중심에서 반지름 약 50 mm, 0~20°",
     "qty": "2",
     "note": "두 측판을 겹쳐 한 번에 뚫습니다. 4단계의 손잡이 볼트가 이 구멍을 지나 받침판을 잡아, 스윙 반동에도 틸트 각도가 밀리지 않게 합니다."
    },
    {
     "id": "shelf",
     "stage": 4,
     "kind": "나무 부재",
     "name": "받침판",
     "geoms": [
      "shelf"
     ],
     "spec": "합판 18T",
     "size": "89 × 230 mm",
     "qty": "1",
     "note": "베어링 두 개와 모터를 한 판 위에 올려 축 정렬을 유지합니다."
    },
    {
     "id": "tilt_block",
     "stage": 4,
     "kind": "나무 부재",
     "name": "틸트 블록",
     "geoms": [
      "tilt_block"
     ],
     "spec": "각재",
     "size": "89 × 60 × 34 mm",
     "qty": "1",
     "note": "받침판 아래에 붙어 틸트 힌지 볼트에 걸립니다."
    },
    {
     "id": "bearing",
     "stage": 4,
     "kind": "기성 부품",
     "name": "필로우 블록 베어링",
     "geoms": [
      "bearing_front",
      "bearing_rear"
     ],
     "spec": "KP08 (축 지름 8 mm)",
     "size": "간격 140 mm",
     "qty": "2",
     "note": "회전축을 앞뒤 두 곳에서 받칩니다. 두 베어링 구멍이 일직선이어야 축이 걸림 없이 돕니다.",
     "buyKeyword": "KP08 필로우블록 베어링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=KP08%20pillow%20block%20bearing"
      }
     ]
    },
    {
     "id": "tilt_knob",
     "stage": 4,
     "kind": "기성 부품",
     "name": "틸트 고정 손잡이 볼트",
     "geoms": [
      "tilt_knob_left",
      "tilt_knob_right"
     ],
     "spec": "M6 손잡이 볼트(노브) + 받침판 옆면 M6 인서트 너트",
     "size": "볼트 길이 약 30 mm",
     "qty": "2",
     "note": "측판의 원호 구멍을 지나 받침판 옆면의 인서트 너트에 조입니다. 풀면 틸트를 바꾸고, 조이면 각도가 고정됩니다.",
     "buyKeyword": "M6 손잡이 볼트 노브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20knob%20bolt"
      }
     ]
    },
    {
     "id": "axle",
     "stage": 5,
     "kind": "기성 부품",
     "name": "회전축",
     "geoms": [
      "axle"
     ],
     "spec": "8 mm 연마봉, 풀리·커플링·플랜지 자리에 D컷(평면)",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "로봇에서 유일하게 도는 관절입니다. 어깨·팔·퍼터 전체가 이 축 하나로 흔들립니다. 셋스크루는 D컷 평면에 조여야 최대 약 5 N·m 의 토크에도 미끄러지지 않습니다.",
     "buyKeyword": "8mm 연마봉 300mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20linear%20shaft%20300mm"
      }
     ]
    },
    {
     "id": "collar",
     "stage": 5,
     "kind": "기성 부품",
     "name": "샤프트 칼라",
     "geoms": [
      "collar_front",
      "collar_rear"
     ],
     "spec": "8 mm 축용 칼라 (셋스크루형)",
     "size": "외경 약 18 mm",
     "qty": "2",
     "note": "두 베어링 바깥쪽에 끼워 회전축이 앞뒤로 밀리지 않게 합니다.",
     "buyKeyword": "샤프트 칼라 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shaft%20collar%208mm"
      }
     ]
    },
    {
     "id": "flange",
     "stage": 5,
     "kind": "기성 부품",
     "name": "플랜지 커플링",
     "geoms": [
      "flange"
     ],
     "spec": "8 mm 축용 플랜지",
     "size": "지름 약 40 mm",
     "qty": "1",
     "note": "회전축을 어깨 바에 나사로 고정합니다.",
     "buyKeyword": "8mm 축 플랜지 커플링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20rigid%20flange%20coupling"
      }
     ]
    },
    {
     "id": "shoulder_bar",
     "stage": 5,
     "kind": "나무 부재",
     "name": "어깨 바",
     "geoms": [
      "shoulder_bar"
     ],
     "spec": "각재 30 × 40",
     "size": "길이 400 mm",
     "qty": "1",
     "note": "사람의 양 어깨에 해당합니다. 가운데에 플랜지, 양 끝 가까이에 팔이 붙습니다."
    },
    {
     "id": "axle_pulley",
     "stage": 5,
     "kind": "기성 부품",
     "name": "엔코더 구동 풀리",
     "geoms": [
      "axle_pulley"
     ],
     "spec": "GT2 20T, 구멍 8 mm, 벨트 폭 6 mm 용",
     "size": "피치 지름 약 12.7 mm",
     "qty": "1",
     "note": "두 베어링 사이 회전축에 끼웁니다. 축을 베어링에 넣을 때 미리 끼워 두어야 합니다. 9단계에서 엔코더와 벨트로 잇습니다.",
     "buyKeyword": "GT2 풀리 20T 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20pulley%2020T%208mm%20bore"
      }
     ]
    },
    {
     "id": "arm",
     "stage": 6,
     "kind": "나무 부재",
     "name": "팔 링크",
     "geoms": [
      "arm_left",
      "arm_right"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 약 580 mm",
     "qty": "2",
     "note": "어깨 바와 그립 클램프를 이어 삼각형을 만듭니다. 위쪽 볼트 간격은 320 mm 입니다."
    },
    {
     "id": "crossbar",
     "stage": 6,
     "kind": "나무 부재",
     "name": "가로 보강대",
     "geoms": [
      "crossbar"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 200 mm",
     "qty": "1",
     "note": "두 팔 중간을 이어 삼각형이 비틀리지 않게 합니다."
    },
    {
     "id": "grip_clamp",
     "stage": 6,
     "kind": "나무 부재",
     "name": "그립 클램프",
     "geoms": [
      "grip_clamp"
     ],
     "spec": "단단한 나무 블록 두 쪽",
     "size": "합쳐서 80 × 60 × 100 mm",
     "qty": "1조",
     "note": "퍼터 그립을 물어 잡는 '손'입니다. 회전축에서 클램프 중심까지 540 mm. M6 볼트와 나비너트, 고무 시트로 조입니다."
    },
    {
     "id": "putter",
     "stage": 7,
     "kind": "기성 부품",
     "name": "퍼터",
     "geoms": [
      "putter_grip",
      "putter_shaft",
      "putter_head"
     ],
     "spec": "34인치, 라이각 70도",
     "size": "헤드 350 g, 샤프트 110 g, 그립 60 g (모델 값)",
     "qty": "1",
     "note": "일반 퍼터를 그대로 씁니다. 클램프에 물렸을 때 헤드 바닥과 지면 사이가 5 mm 가 되게 높이를 맞춥니다.",
     "buyKeyword": "퍼터 34인치",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putter%2034%20inch"
      }
     ]
    },
    {
     "id": "ball",
     "stage": 7,
     "kind": "시험 용품",
     "name": "골프공",
     "geoms": [
      "ball",
      "ball_stripe"
     ],
     "spec": "일반 골프공",
     "size": "지름 42.67 mm, 45.93 g",
     "qty": "1",
     "note": "어드레스에서 페이스와 공 사이를 약 2 mm 띄웁니다.",
     "buyKeyword": "골프공",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20ball"
      }
     ]
    },
    {
     "id": "target",
     "stage": 7,
     "kind": "시험 용품",
     "name": "홀 표시",
     "geoms": [
      "target",
      "target_line"
     ],
     "spec": "그린 위 표시 (테이프 등)",
     "size": "3 m 지점, 지름 108 mm",
     "qty": "1",
     "note": "거리 시험용 표시입니다. 시뮬레이션에서는 공이 떨어지지 않습니다.",
     "buyKeyword": "퍼팅 매트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20mat"
      }
     ]
    },
    {
     "id": "t_angle",
     "stage": 8,
     "kind": "제작 부품",
     "name": "백스윙 각도판",
     "geoms": [
      "t_angle_plate"
     ],
     "spec": "합판 12T 부채꼴, 10~35° 를 5° 간격으로 구멍",
     "size": "반지름 약 130~220 mm (모델)",
     "qty": "1",
     "note": "받침판 앞쪽에 세워 고정합니다. 걸쇠와 서보를 원하는 각도 구멍에 달아 백스윙 각도를 정합니다. 0° 자리에는 원점 센서가 붙습니다."
    },
    {
     "id": "t_catch_pin",
     "stage": 8,
     "kind": "기성 부품",
     "name": "걸림 핀",
     "geoms": [
      "t_catch_pin"
     ],
     "spec": "M6 볼트 (어깨 바 오른쪽 끝)",
     "size": "회전축에서 170 mm",
     "qty": "1",
     "note": "진자를 들어 올리면 이 핀이 각도판 쪽으로 내려가 걸쇠에 걸립니다. 무게가 작아 스윙에는 거의 영향이 없습니다.",
     "buyKeyword": "M6 육각볼트 50mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%2050mm"
      }
     ]
    },
    {
     "id": "t_latch",
     "stage": 8,
     "kind": "제작 부품",
     "name": "걸쇠",
     "geoms": [
      "t_latch",
      "t_latch_pin"
     ],
     "spec": "알루미늄 판 3T 또는 단단한 나무, 경사면 + 복귀 스프링",
     "size": "약 28 × 18 × 14 mm",
     "qty": "1",
     "note": "핀이 내려오면 경사면으로 밀려 열렸다가 스프링으로 닫혀 핀을 잡습니다. 서보가 당기면 열립니다. 각도를 매번 바꾸는 자동 퍼팅에서는 젖혀서 고정해 둡니다.",
     "buyKeyword": "알루미늄 판 3T",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20plate%203mm"
      }
     ]
    },
    {
     "id": "e_servo",
     "stage": 8,
     "kind": "전자 부품",
     "name": "걸쇠 서보",
     "geoms": [
      "e_servo"
     ],
     "spec": "MG996R 정도 (메탈 기어, 5V)",
     "size": "약 41 × 20 × 43 mm",
     "qty": "1",
     "note": "아두이노 명령으로 걸쇠를 엽니다. 걸쇠를 여는 짧은 순간에만 힘을 써서 배터리 소모가 거의 없습니다. 전원은 강압 컨버터 5V 에서 직접 받습니다.",
     "buyKeyword": "MG996R 서보모터",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo"
      }
     ]
    },
    {
     "id": "t_servo_link",
     "stage": 8,
     "kind": "제작 부품",
     "name": "서보 연결 막대",
     "geoms": [
      "t_servo_link"
     ],
     "spec": "2 mm 강선(푸시로드) 또는 짧은 줄",
     "size": "길이 약 20 mm",
     "qty": "1",
     "note": "서보 혼과 걸쇠를 잇습니다. 걸쇠가 스프링으로 닫힐 수 있게 약간의 여유를 둡니다.",
     "buyKeyword": "RC 푸시로드 2mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=RC%20pushrod%202mm"
      }
     ]
    },
    {
     "id": "motor_plate",
     "stage": 9,
     "kind": "나무 부재",
     "name": "모터 고정판",
     "geoms": [
      "motor_plate"
     ],
     "spec": "합판 12T",
     "size": "90 × 90 mm",
     "qty": "1",
     "note": "받침판 뒤 끝에 세워 모터를 회전축과 일직선으로 고정합니다. 가운데 구멍은 모터 앞 돌출부에 맞춥니다 (NEMA 23: 지름 38.1 mm)."
    },
    {
     "id": "motor",
     "stage": 9,
     "kind": "기성 부품",
     "name": "모터",
     "geoms": [
      "motor"
     ],
     "spec": "NEMA 23 폐루프 스텝모터 3.0 N·m + CL57T 드라이버 세트 (예: 1-CL57T-S30A)",
     "size": "57 × 57 × 138 mm (엔코더 포함), 축 8 mm D컷",
     "qty": "1",
     "note": "회전축에 직결합니다. 진자를 붙잡아 두는 데 드는 토크는 8.2 N·m × sin(백스윙) 이라, 3.0 N·m 로는 약 21° 까지만 들어 올릴 수 있습니다. 그래서 이 샘플은 백스윙 20° 이하(중력 릴리스 약 2.6 m, 모터 구동 약 3.8 m)로 씁니다.",
     "buyKeyword": "NEMA23 폐루프 스텝모터",
     "buy": [
      {
       "shop": "StepperOnline 3.0 N·m 키트 (상품)",
       "url": "https://www.omc-stepperonline.com/ts-series-3-0-nm-424-92oz-in-1-axis-closed-loop-stepper-cnc-kit-nema-23-motor-driver-w-2m-cable-1-cl57t-s30a",
       "product": true
      },
      {
       "shop": "23HS45-4204D-E1000 사양 (상품)",
       "url": "https://www.omc-stepperonline.com/nema-23-closed-loop-stepper-motor-30nm425ozin-encoder-1000cpr-23hs45-4204d-e1000.html",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=NEMA23%20%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=NEMA23%20%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=NEMA23%20%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=NEMA23%20%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=NEMA23%20closed%20loop%20stepper%20kit%203Nm"
      }
     ]
    },
    {
     "id": "coupling",
     "stage": 9,
     "kind": "기성 부품",
     "name": "축 커플링",
     "geoms": [
      "coupling"
     ],
     "spec": "무백래시 디스크 커플링 8 mm ↔ 8 mm, 클램프형",
     "size": "외경 약 25 mm",
     "qty": "1",
     "note": "모터 축과 회전축을 잇습니다. 슬릿형(나선 홈)보다 비틀림이 적어 임팩트 때 헤드가 덜 흔들립니다.",
     "buyKeyword": "디스크 커플링 8mm 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%94%94%EC%8A%A4%ED%81%AC%20%EC%BB%A4%ED%94%8C%EB%A7%81%208mm%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%94%94%EC%8A%A4%ED%81%AC%20%EC%BB%A4%ED%94%8C%EB%A7%81%208mm%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%94%94%EC%8A%A4%ED%81%AC%20%EC%BB%A4%ED%94%8C%EB%A7%81%208mm%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%94%94%EC%8A%A4%ED%81%AC%20%EC%BB%A4%ED%94%8C%EB%A7%81%208mm%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=disc%20coupling%208mm%208mm"
      }
     ]
    },
    {
     "id": "encoder",
     "stage": 9,
     "kind": "전자 부품",
     "name": "축 엔코더",
     "geoms": [
      "encoder",
      "encoder_shaft"
     ],
     "spec": "증분형 로터리 엔코더 600P/R (A·B 2상, 5~24V, 축 6 mm)",
     "size": "지름 약 38 mm",
     "qty": "1",
     "note": "모터가 회전축 뒤 끝에 직결되어 있으므로, 회전축 위 59 mm 에 따로 달고 GT2 벨트 1:1 로 돌립니다. 4체배하면 한 바퀴 2,400 카운트(약 0.15°)입니다.",
     "buyKeyword": "로터리 엔코더 600P/R",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=rotary%20encoder%20600%20P/R"
      }
     ]
    },
    {
     "id": "encoder_pulley",
     "stage": 9,
     "kind": "기성 부품",
     "name": "엔코더 풀리",
     "geoms": [
      "encoder_pulley"
     ],
     "spec": "GT2 20T, 구멍 6 mm, 벨트 폭 6 mm 용",
     "size": "피치 지름 약 12.7 mm",
     "qty": "1",
     "note": "엔코더 축에 끼웁니다.",
     "buyKeyword": "GT2 풀리 20T 6mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20pulley%2020T%206mm%20bore"
      }
     ]
    },
    {
     "id": "encoder_belt",
     "stage": 9,
     "kind": "기성 부품",
     "name": "엔코더 벨트",
     "geoms": [],
     "spec": "GT2 폐루프 벨트, 폭 6 mm",
     "size": "둘레 약 158 mm (중심 간격 59 mm)",
     "qty": "1",
     "note": "회전축 풀리와 엔코더 풀리를 잇습니다. 힘을 전달하지 않으므로 살짝 팽팽하면 됩니다.",
     "buyKeyword": "GT2 폐쇄형 벨트 158mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20closed%20loop%20belt%20158mm%206mm"
      }
     ]
    },
    {
     "id": "encoder_bracket",
     "stage": 9,
     "kind": "제작 부품",
     "name": "엔코더 지지대",
     "geoms": [
      "encoder_bracket",
      "encoder_bracket_leg_left",
      "encoder_bracket_leg_right"
     ],
     "spec": "합판 6T 또는 알루미늄 판, 다리 2개 (회전축 양옆으로 내려와 받침판에 고정)",
     "size": "판 50 × 50 mm, 높이 약 100 mm",
     "qty": "1",
     "note": "엔코더를 회전축 위에 붙잡습니다. 엔코더 구멍을 위아래 긴 구멍으로 내 벨트 장력을 맞춥니다.",
     "buyKeyword": "엔코더 브라켓",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%97%94%EC%BD%94%EB%8D%94%20%EB%B8%8C%EB%9D%BC%EC%BC%93"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%97%94%EC%BD%94%EB%8D%94%20%EB%B8%8C%EB%9D%BC%EC%BC%93"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=rotary%20encoder%20mounting%20bracket"
      }
     ]
    },
    {
     "id": "e_powerbank",
     "stage": 10,
     "kind": "전자 부품",
     "name": "보조배터리",
     "geoms": [
      "e_powerbank"
     ],
     "spec": "20000 mAh, USB-C PD 20V 3A 출력 (65W 이상 표시)",
     "size": "160 × 75 × 28 mm (Coms UB459)",
     "qty": "1",
     "note": "전체 전원입니다. 약 74 Wh 로 퍼팅 수천 번 분량입니다. 아두이노·센서는 1 W 남짓이라, 사용 시간은 주로 모터가 진자를 들고 있는 시간이 정합니다. 18~22.5W 제품은 20V 가 나오지 않아 안 됩니다.",
     "buyKeyword": "보조배터리 20000mAh PD 65W",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=power%20bank%2020000mAh%20PD%2065W"
      }
     ]
    },
    {
     "id": "e_pd_trigger",
     "stage": 10,
     "kind": "전자 부품",
     "name": "PD 트리거 보드",
     "geoms": [
      "e_pd_trigger"
     ],
     "spec": "USB-C PD 트리거, 20V 고정",
     "size": "약 25 × 18 mm",
     "qty": "1",
     "note": "보조배터리에 20V 를 요청해 일반 전선 단자로 꺼냅니다. 전압 선택 점퍼나 납땜 패드를 20V 로 맞춥니다.",
     "buyKeyword": "PD 트리거 보드 20V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20PD%20trigger%2020V"
      }
     ]
    },
    {
     "id": "e_fuse",
     "stage": 10,
     "kind": "전자 부품",
     "name": "퓨즈와 퓨즈 홀더",
     "geoms": [
      "e_fuse"
     ],
     "spec": "인라인 블레이드 퓨즈 홀더 + 5A 퓨즈 (샘플3·3-1은 7.5A)",
     "size": "약 30 × 12 mm",
     "qty": "1",
     "note": "PD 트리거 바로 뒤에 넣어, 배선이 합선되면 보조배터리와 드라이버를 보호합니다.",
     "buyKeyword": "인라인 블레이드 퓨즈 홀더",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=inline%20blade%20fuse%20holder"
      }
     ]
    },
    {
     "id": "e_buck",
     "stage": 10,
     "kind": "전자 부품",
     "name": "강압 컨버터",
     "geoms": [
      "e_buck"
     ],
     "spec": "DC-DC 20V → 5V, 5A",
     "size": "54 × 23 × 15 mm (XL4015 모듈)",
     "qty": "1",
     "note": "아두이노·센서·서보의 5V 를 만듭니다. 출력을 5.1V 로 맞춘 뒤 연결합니다. 같은 20V 에서 쓰므로 보조배터리의 저전류 자동 꺼짐을 피합니다.",
     "buyKeyword": "DC-DC 강압 컨버터 5V 5A",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DC-DC%20buck%20converter%205V%205A"
      }
     ]
    },
    {
     "id": "e_estop",
     "stage": 10,
     "kind": "전자 부품",
     "name": "비상정지 스위치",
     "geoms": [
      "e_estop_box",
      "e_estop_button"
     ],
     "spec": "버섯형 22 mm, NC 접점 2개",
     "size": "상자 70 × 70 mm",
     "qty": "1",
     "note": "누르면 모터 전원을 끊고 아두이노에 알립니다. 시험할 때는 늘 손이 닿는 곳에 둡니다.",
     "buyKeyword": "비상정지 스위치 22mm 2NC",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=emergency%20stop%20button%2022mm"
      }
     ]
    },
    {
     "id": "e_wires_power",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전원·모터 배선",
     "geoms": [],
     "spec": "USB-C 케이블(PD 100W 지원), 전선 18AWG, 모터 연장 케이블",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "20V 와 모터 선은 굵은 선을 쓰고, 기둥 뒷면을 따라 케이블 타이로 묶습니다. 흔들리는 진자에 걸리지 않게 합니다.",
     "buyKeyword": "전선 18AWG",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=18AWG%20wire"
      }
     ]
    },
    {
     "id": "e_boost",
     "stage": 10,
     "kind": "전자 부품",
     "name": "승압 컨버터",
     "geoms": [
      "e_boost"
     ],
     "spec": "DC-DC 승압, 입력 20V → 출력 36V, 150 W 이상",
     "size": "약 65 × 50 mm",
     "qty": "1",
     "note": "폐루프 드라이버의 입력이 24V 이상이라 보조배터리 20V 를 바로 물릴 수 없습니다. 비상정지 뒤, 드라이버 앞에 넣고 출력을 36V (CL57T 대표값) 로 맞춥니다.",
     "buyKeyword": "DC-DC 승압 컨버터 150W",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DC%20DC%20boost%20converter%20150W"
      }
     ]
    },
    {
     "id": "e_capacitor",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전해 콘덴서",
     "geoms": [
      "e_capacitor"
     ],
     "spec": "1000 µF, 63V",
     "size": "지름 약 16 mm",
     "qty": "1",
     "note": "드라이버 입력(V+·GND)에 병렬로 달아, 모터가 갑자기 힘을 쓰거나 진자가 떨어지며 모터가 전기를 만들 때 전압 출렁임을 흡수합니다. 승압한 전압보다 정격이 충분히 높아야 합니다. 극성(−)을 꼭 확인합니다.",
     "buyKeyword": "전해 콘덴서 1000uF 63V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=electrolytic%20capacitor%201000uF%2063V"
      }
     ]
    },
    {
     "id": "e_driver",
     "stage": 10,
     "kind": "전자 부품",
     "name": "모터 드라이버",
     "geoms": [
      "e_driver"
     ],
     "spec": "CL57T 폐루프 드라이버 (모터 세트에 포함), 입력 24~48V (대표 36V)",
     "size": "116 × 69.2 × 26.5 mm (CL57T 설명서)",
     "qty": "1",
     "note": "아두이노의 펄스(PUL)·방향(DIR)·사용(ENA) 신호로 모터를 돌립니다. 설명서에서 신호 전압(5V)을 확인합니다.",
     "buyKeyword": "폐루프 스텝 드라이버",
     "buy": [
      {
       "shop": "CL57T 드라이버 (상품)",
       "url": "https://www.omc-stepperonline.com/closed-loop-stepper-driver-v4-1-0-8-0a-24-48vdc-for-nema-17-23-24-stepper-motor-cl57t-v41",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=closed%20loop%20stepper%20driver"
      }
     ]
    },
    {
     "id": "e_arduino",
     "stage": 11,
     "kind": "전자 부품",
     "name": "아두이노 우노",
     "geoms": [
      "e_arduino"
     ],
     "spec": "Arduino Uno R3 (호환 보드 가능)",
     "size": "68.6 × 53.4 mm",
     "qty": "1",
     "note": "모터 펄스를 만들고, 엔코더·적외선 공 감지·원점 센서·비상정지 상태를 읽고, 서보로 걸쇠를 엽니다. 공이 1.5초 동안 계속 감지돼야 치도록 해서 손을 뺄 시간을 줍니다.",
     "buyKeyword": "아두이노 우노 R3",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=Arduino%20Uno%20R3"
      }
     ]
    },
    {
     "id": "e_ir_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "적외선 공 감지 센서",
     "geoms": [
      "e_ir_sensor"
     ],
     "spec": "TCRT5000 반사형 적외선 센서 모듈 (디지털 출력, 감도 조절)",
     "size": "센서 약 10 × 6 mm",
     "qty": "1",
     "note": "공 자리 바로 아래 매트에 묻고 위를 보게 합니다. 흰 공 바닥이 2~5 mm 위에 오면 감지합니다. 매트 구멍은 투명 아크릴로 덮어 공이 빠지지 않게 하고, 감도 나사로 공만 감지되게 맞춥니다.",
     "buyKeyword": "TCRT5000 적외선 센서 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TCRT5000%20IR%20sensor%20module"
      }
     ]
    },
    {
     "id": "e_home_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "원점 센서",
     "geoms": [
      "e_home_sensor"
     ],
     "spec": "포토 인터럽터 모듈 (슬롯형)",
     "size": "약 24 × 16 × 20 mm",
     "qty": "1",
     "note": "각도판의 0° 자리에 달아 걸림 핀이 지나가는 것을 감지합니다. 전원을 켤 때 진자 각도 0° 를 맞추는 데 씁니다.",
     "buyKeyword": "포토 인터럽터 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=photo%20interrupter%20module"
      }
     ]
    },
    {
     "id": "e_wires_signal",
     "stage": 11,
     "kind": "전자 부품",
     "name": "신호 배선",
     "geoms": [],
     "spec": "점퍼선, 실드 4심 케이블 (엔코더), 3심 연장선 (센서·서보)",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "엔코더와 센서 선은 모터 선과 떨어뜨려 노이즈를 줄입니다. 공 감지 센서 선은 매트 밑으로 지나가게 합니다.",
     "buyKeyword": "실드 케이블 4심",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shielded%20cable%204%20core"
      }
     ]
    },
    {
     "id": "e_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "거리 센서 TF-Luna",
     "geoms": [
      "e_lidar",
      "e_lidar_lens_0",
      "e_lidar_lens_1"
     ],
     "spec": "TF-Luna 레이저 거리 센서 (0.2~8 m, I2C 모드)",
     "size": "35 × 21 × 12 mm",
     "qty": "1",
     "note": "머리 왼쪽(홀 쪽)에서 홀 깃대를 수평으로 겨눠 거리를 잽니다. 5번 핀(CFG)을 GND 에 이으면 I2C(주소 0x10)로 동작합니다. 통신 전압은 3.3V 입니다.",
     "buyKeyword": "TF-Luna 라이다",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TF-Luna%20lidar"
      }
     ]
    },
    {
     "id": "e_lidar_post",
     "stage": 12,
     "kind": "제작 부품",
     "name": "거리 센서 지지대",
     "geoms": [
      "e_lidar_post",
      "e_lidar_bracket"
     ],
     "spec": "알루미늄 봉 12 mm 또는 각재 + 끝에 센서 받침",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "틸트 측판(고정부)에 붙여 센서가 스윙과 상관없이 멈춰 있게 합니다. 머리 커버도 이 지지대에 붙습니다.",
     "buyKeyword": "알루미늄 환봉 12mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20rod%2012mm"
      }
     ]
    },
    {
     "id": "e_panel",
     "stage": 12,
     "kind": "기성 부품",
     "name": "조작 상자",
     "geoms": [
      "e_panel_box"
     ],
     "spec": "방수 하이박스 100 × 100 × 70",
     "size": "100 × 100 × 70 mm",
     "qty": "1",
     "note": "베이스 뒤 오른쪽에 고정하고, 윗면에 OLED·안전 스위치·채널 버튼 구멍을 냅니다.",
     "buyKeyword": "하이박스 100x100x70",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=junction%20box%20100x100x70"
      }
     ]
    },
    {
     "id": "e_oled",
     "stage": 12,
     "kind": "전자 부품",
     "name": "각도 표시 OLED",
     "geoms": [
      "e_oled",
      "e_oled_screen"
     ],
     "spec": "1.3인치 OLED, I2C 4핀 (SH1106 계열)",
     "size": "약 35 × 33 mm",
     "qty": "1",
     "note": "잰 홀 거리, 고른 채널, 백스윙 각도를 보여 줍니다. VCC 를 아두이노 3.3V 에 이어 I2C 선을 3.3V 로 둡니다 (TF-Luna 와 같은 선을 씀).",
     "buyKeyword": "1.3인치 OLED I2C",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=1.3%20inch%20OLED%20I2C"
      }
     ]
    },
    {
     "id": "e_arm_switch",
     "stage": 12,
     "kind": "전자 부품",
     "name": "안전 스위치",
     "geoms": [
      "e_arm_switch"
     ],
     "spec": "빨간 덮개 달린 토글 스위치",
     "size": "덮개 약 18 × 26 mm",
     "qty": "1",
     "note": "덮개를 올리고 켜야 모터가 움직입니다. 켜짐 상태를 아두이노 D11 로 읽습니다. 모터 전원을 끊는 일은 비상정지가 맡습니다. LED 단자(12V용)는 쓰지 않아도 됩니다.",
     "buyKeyword": "커버 토글 스위치",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=toggle%20switch%20with%20cover"
      }
     ]
    },
    {
     "id": "e_buttons",
     "stage": 12,
     "kind": "전자 부품",
     "name": "채널 버튼 ▲▼",
     "geoms": [
      "e_button_up",
      "e_button_down"
     ],
     "spec": "16 mm 메탈 푸시 버튼 (모멘터리)",
     "size": "지름 16 mm",
     "qty": "2",
     "note": "보정표 채널(그린 빠르기·매트마다 하나)을 바꿉니다. A0·A1 에서 INPUT_PULLUP 으로 읽습니다.",
     "buyKeyword": "16mm 메탈 푸시 버튼",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=16mm%20metal%20push%20button"
      }
     ]
    },
    {
     "id": "e_wires_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "센서·조작부 배선",
     "geoms": [],
     "spec": "4심 케이블 (I2C), 점퍼선",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "TF-Luna 선은 지지대를 따라, 조작 상자 선은 기둥 뒷면을 따라 아두이노로 갑니다. I2C 선은 1 m 안쪽으로 짧게 합니다.",
     "buyKeyword": "4심 케이블",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=4%20core%20cable"
      }
     ]
    },
    {
     "id": "h_head",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "머리와 모자",
     "geoms": [
      "h_head",
      "h_eye_left",
      "h_eye_right",
      "h_nose",
      "h_ear_left",
      "h_ear_right",
      "h_cap",
      "h_cap_brim",
      "h_neck"
     ],
     "spec": "제작 제안: 스티로폼 공 + 골프 모자",
     "size": "머리 약 160 × 190 × 210 mm (모델)",
     "qty": "1",
     "note": "거리 센서 지지대에 붙이므로 스윙에 영향이 없습니다. 왼쪽 볼에 붙은 거리 센서의 렌즈를 가리지 않게 합니다.",
     "buyKeyword": "스티로폼 공 200mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=styrofoam%20ball%20200mm"
      }
     ]
    },
    {
     "id": "h_chest",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "가슴과 어깨 커버",
     "geoms": [
      "h_chest",
      "h_shoulder_left",
      "h_shoulder_right"
     ],
     "spec": "제작 제안: EVA 폼을 깎아 만들고 티셔츠를 입힘",
     "size": "가슴 약 350 × 240 × 360 mm (모델)",
     "qty": "1",
     "note": "어깨 바에 붙어 함께 흔들립니다. 무게가 더해지면 스윙 속도와 거리가 바뀌므로 최대한 가볍게 만들고, 단 무게를 재서 모델에 반영하세요. 각도판·걸쇠를 가리지 않게 뒤를 터 둡니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_arm",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "팔 커버",
     "geoms": [
      "h_upper_arm_left",
      "h_upper_arm_right",
      "h_elbow_left",
      "h_elbow_right",
      "h_forearm_left",
      "h_forearm_right"
     ],
     "spec": "제작 제안: 폼 튜브(배관 보온재)를 팔 링크에 씌움",
     "size": "굵기 약 70~85 mm (모델)",
     "qty": "2",
     "note": "팔 링크와 함께 흔들립니다. 가슴 커버와 같은 이유로 가벼운 재료를 쓰세요.",
     "buyKeyword": "배관 보온재 폼 튜브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=foam%20pipe%20insulation"
      }
     ]
    },
    {
     "id": "h_hand",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "손 (장갑)",
     "geoms": [
      "h_hand_left",
      "h_hand_right"
     ],
     "spec": "제작 제안: 골프 장갑에 솜을 채워 클램프에 씌움",
     "size": "약 85 × 90 × 110 mm (모델)",
     "qty": "2",
     "note": "클램프 조임 볼트를 가리지 않게 만들어 퍼터를 바꾸기 쉽게 합니다.",
     "buyKeyword": "골프 장갑",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20glove"
      }
     ]
    },
    {
     "id": "h_body",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "배와 골반",
     "geoms": [
      "h_belly",
      "h_pelvis"
     ],
     "spec": "제작 제안: 폼 블록 + 셔츠·바지",
     "size": "골반 약 320 × 210 × 210 mm (모델)",
     "qty": "1",
     "note": "기둥에 고정합니다. 기둥 뒷면의 제어 보드에 손이 닿도록 뒤쪽을 여닫게 만듭니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_leg",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "다리",
     "geoms": [
      "h_thigh_left",
      "h_thigh_right",
      "h_knee_left",
      "h_knee_right",
      "h_shin_left",
      "h_shin_right"
     ],
     "spec": "제작 제안: 폼 튜브나 마네킹 다리 + 바지",
     "size": "허벅지 굵기 약 130 mm (모델)",
     "qty": "2",
     "note": "가새와 겹치는 자리는 홈을 파서 끼웁니다. 고정부라 스윙에 영향이 없습니다.",
     "buyKeyword": "마네킹 다리",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=mannequin%20legs"
      }
     ]
    },
    {
     "id": "h_shoe",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "신발",
     "geoms": [
      "h_shoe_left",
      "h_shoe_right"
     ],
     "spec": "제작 제안: 실제 골프화",
     "size": "약 110 × 260 mm (모델)",
     "qty": "2",
     "note": "베이스에 나사로 고정합니다. 전원 공급기와 비상정지 상자를 가리지 않게 놓습니다.",
     "buyKeyword": "골프화",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20shoes"
      }
     ]
    }
   ],
   "geomPart": {
    "base": "base",
    "ballast_left": "ballast",
    "ballast_right": "ballast",
    "column": "column",
    "brace_left": "brace_side",
    "brace_right": "brace_side",
    "brace_rear": "brace_rear",
    "tilt_cheek_left": "tilt_cheek",
    "tilt_cheek_right": "tilt_cheek",
    "tilt_bolt": "tilt_bolt",
    "tilt_slot_left_0": "tilt_slot",
    "tilt_slot_left_1": "tilt_slot",
    "tilt_slot_left_2": "tilt_slot",
    "tilt_slot_left_3": "tilt_slot",
    "tilt_slot_right_0": "tilt_slot",
    "tilt_slot_right_1": "tilt_slot",
    "tilt_slot_right_2": "tilt_slot",
    "tilt_slot_right_3": "tilt_slot",
    "shelf": "shelf",
    "tilt_block": "tilt_block",
    "bearing_front": "bearing",
    "bearing_rear": "bearing",
    "tilt_knob_left": "tilt_knob",
    "tilt_knob_right": "tilt_knob",
    "axle": "axle",
    "collar_front": "collar",
    "collar_rear": "collar",
    "flange": "flange",
    "shoulder_bar": "shoulder_bar",
    "axle_pulley": "axle_pulley",
    "arm_left": "arm",
    "arm_right": "arm",
    "crossbar": "crossbar",
    "grip_clamp": "grip_clamp",
    "putter_grip": "putter",
    "putter_shaft": "putter",
    "putter_head": "putter",
    "ball": "ball",
    "ball_stripe": "ball",
    "target": "target",
    "target_line": "target",
    "t_angle_plate": "t_angle",
    "t_catch_pin": "t_catch_pin",
    "t_latch": "t_latch",
    "t_latch_pin": "t_latch",
    "e_servo": "e_servo",
    "t_servo_link": "t_servo_link",
    "motor_plate": "motor_plate",
    "motor": "motor",
    "coupling": "coupling",
    "encoder": "encoder",
    "encoder_shaft": "encoder",
    "encoder_pulley": "encoder_pulley",
    "encoder_belt_0": "encoder_belt",
    "encoder_belt_1": "encoder_belt",
    "encoder_bracket": "encoder_bracket",
    "encoder_bracket_leg_left": "encoder_bracket",
    "encoder_bracket_leg_right": "encoder_bracket",
    "e_powerbank": "e_powerbank",
    "e_pd_trigger": "e_pd_trigger",
    "e_fuse": "e_fuse",
    "e_buck": "e_buck",
    "e_estop_box": "e_estop",
    "e_estop_button": "e_estop",
    "e_wire_power_0": "e_wires_power",
    "e_wire_power_1": "e_wires_power",
    "e_wire_power_2": "e_wires_power",
    "e_wire_estop_0": "e_wires_power",
    "e_wire_motor_0": "e_wires_power",
    "e_wire_motor_1": "e_wires_power",
    "e_boost": "e_boost",
    "e_capacitor": "e_capacitor",
    "e_driver": "e_driver",
    "e_arduino": "e_arduino",
    "e_ir_sensor": "e_ir_sensor",
    "e_home_sensor": "e_home_sensor",
    "e_wire_ir_0": "e_wires_signal",
    "e_wire_ir_1": "e_wires_signal",
    "e_wire_ir_2": "e_wires_signal",
    "e_wire_ir_3": "e_wires_signal",
    "e_wire_servo_0": "e_wires_signal",
    "e_wire_servo_1": "e_wires_signal",
    "e_wire_servo_2": "e_wires_signal",
    "e_wire_encoder_0": "e_wires_signal",
    "e_wire_encoder_1": "e_wires_signal",
    "e_lidar": "e_lidar",
    "e_lidar_lens_0": "e_lidar",
    "e_lidar_lens_1": "e_lidar",
    "e_lidar_post": "e_lidar_post",
    "e_lidar_bracket": "e_lidar_post",
    "e_panel_box": "e_panel",
    "e_oled": "e_oled",
    "e_oled_screen": "e_oled",
    "e_arm_switch": "e_arm_switch",
    "e_button_up": "e_buttons",
    "e_button_down": "e_buttons",
    "e_wire_lidar_0": "e_wires_lidar",
    "e_wire_lidar_1": "e_wires_lidar",
    "e_wire_lidar_2": "e_wires_lidar",
    "e_wire_lidar_3": "e_wires_lidar",
    "e_wire_panel_0": "e_wires_lidar",
    "e_wire_panel_1": "e_wires_lidar",
    "e_wire_panel_2": "e_wires_lidar",
    "h_head": "h_head",
    "h_eye_left": "h_head",
    "h_eye_right": "h_head",
    "h_nose": "h_head",
    "h_ear_left": "h_head",
    "h_ear_right": "h_head",
    "h_cap": "h_head",
    "h_cap_brim": "h_head",
    "h_neck": "h_head",
    "h_chest": "h_chest",
    "h_shoulder_left": "h_chest",
    "h_shoulder_right": "h_chest",
    "h_upper_arm_left": "h_arm",
    "h_upper_arm_right": "h_arm",
    "h_elbow_left": "h_arm",
    "h_elbow_right": "h_arm",
    "h_forearm_left": "h_arm",
    "h_forearm_right": "h_arm",
    "h_hand_left": "h_hand",
    "h_hand_right": "h_hand",
    "h_belly": "h_body",
    "h_pelvis": "h_body",
    "h_thigh_left": "h_leg",
    "h_thigh_right": "h_leg",
    "h_knee_left": "h_leg",
    "h_knee_right": "h_leg",
    "h_shin_left": "h_leg",
    "h_shin_right": "h_leg",
    "h_shoe_left": "h_shoe",
    "h_shoe_right": "h_shoe"
   },
   "hw": {
    "rows": [
     {
      "name": "폐루프 모터 + 드라이버 세트 NEMA 23 3.0 N·m",
      "item": "StepperOnline 1-CL57T-S30A (해외)",
      "qty": 1,
      "price": 150000,
      "shop": "StepperOnline 3.0 N·m 키트 (상품)",
      "url": "https://www.omc-stepperonline.com/ts-series-3-0-nm-424-92oz-in-1-axis-closed-loop-stepper-cnc-kit-nema-23-motor-driver-w-2m-cable-1-cl57t-s30a",
      "parts": [
       "motor",
       "e_driver"
      ],
      "approx": true,
      "note": "10만~20만 원"
     },
     {
      "name": "디스크 커플링 8↔8 mm",
      "item": "무백래시 디스크 커플링 8mm 8mm",
      "qty": 1,
      "price": 12000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EB%94%94%EC%8A%A4%ED%81%AC%20%EC%BB%A4%ED%94%8C%EB%A7%81%208mm%208mm",
      "parts": [
       "coupling"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 구동 풀리 GT2 20T 8 mm",
      "item": "GT2 풀리 20T 구멍 8mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm",
      "parts": [
       "axle_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 풀리 GT2 20T 6 mm",
      "item": "GT2 풀리 20T 구멍 6mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm",
      "parts": [
       "encoder_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 벨트 GT2 158 mm",
      "item": "GT2 폐쇄형 벨트 158mm 6mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm",
      "parts": [
       "encoder_belt"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "축 엔코더",
      "item": "증분형 광전 로터리 엔코더 400P/R [SEN0230]",
      "qty": 1,
      "price": 38610,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P008178822",
      "parts": [
       "encoder"
      ],
      "approx": false,
      "note": "600P/R 대신 400P/R. 디바이스마트 ENAB400-C 는 69,300원"
     },
     {
      "name": "승압 컨버터 20→36V",
      "item": "승압형 150W DC-DC 가변 컨버터 [SZH-PWSD-029]",
      "qty": 1,
      "price": 2640,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1321248",
      "parts": [
       "e_boost"
      ],
      "approx": false,
      "note": "디바이스마트 품절, 입고 확인 (대신 1200W 부스트 9,900원)"
     },
     {
      "name": "전해 콘덴서 1000 µF 63V",
      "item": "전해 콘덴서 1000uF 63V",
      "qty": 1,
      "price": 1000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V",
      "parts": [
       "e_capacitor"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "필로우 블록 베어링 KP08",
      "item": "베어링 블록 KP08",
      "qty": 2,
      "price": 4000,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P006190918",
      "parts": [
       "bearing"
      ],
      "approx": true,
      "note": "가격 미표시(견적 요청)"
     },
     {
      "name": "회전축 8 mm",
      "item": "8mm D컷 샤프트 D8 (길이 확인)",
      "qty": 1,
      "price": 9900,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16886324",
      "parts": [
       "axle"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "샤프트 칼라 8 mm",
      "item": "셋스크루형 샤프트 칼라",
      "qty": 2,
      "price": 2500,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm",
      "parts": [
       "collar"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "플랜지 커플링 8 mm",
      "item": "모터 플랜지커플링 MFC 내경 3~12파이 (8파이 선택)",
      "qty": 1,
      "price": 5500,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P017191063",
      "parts": [
       "flange"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 힌지 볼트 M10×130",
      "item": "고장력 육각 볼트 M10 130mm",
      "qty": 1,
      "price": 1310,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=18056644",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M10 너트",
      "item": "육각너트(스틸) M10 (판매 단위 확인)",
      "qty": 2,
      "price": 44,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16625357",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 고정 손잡이 볼트 M6",
      "item": "오각 노브볼트 M6x30",
      "qty": 2,
      "price": 660,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=10911392",
      "parts": [
       "tilt_knob"
      ],
      "approx": false,
      "note": "받침판 인서트 너트 깊이에 맞춰 길이 선택"
     },
     {
      "name": "M6 볼트 (걸림 핀·클램프)",
      "item": "철육각볼트 M6 (길이 선택)",
      "qty": 4,
      "price": 55,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=41151",
      "parts": [
       "t_catch_pin"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M6 나비너트 (그립 클램프)",
      "item": "나비 너트 - M6",
      "qty": 4,
      "price": 44,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1330965",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "걸쇠 복귀 스프링",
      "item": "인장 코일 스프링 8505",
      "qty": 1,
      "price": 1980,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15296403",
      "parts": [],
      "approx": false,
      "note": "치수 확인 (약하면 엘레파츠 1.5Ø/14Ø/60mm)"
     },
     {
      "name": "걸쇠 서보 MG996R",
      "item": "MG996R 호환 서보모터 180도 [VLT-MT056]",
      "qty": 1,
      "price": 7260,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961062",
      "parts": [
       "e_servo"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "보조배터리 PD 100W",
      "item": "Coms PD PPS 100W 보조배터리 20000mAh [UB459]",
      "qty": 1,
      "price": 80080,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15815126",
      "parts": [
       "e_powerbank"
      ],
      "approx": false,
      "note": "20V 출력 확인. 더 싸게: 아이씨뱅큐 엑티몬 PD65W 49,940원"
     },
     {
      "name": "PD 트리거 보드 20V",
      "item": "USB C PD 트리거 모듈 20V [HPRO-0010]",
      "qty": 1,
      "price": 3520,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=14993956",
      "parts": [
       "e_pd_trigger"
      ],
      "approx": false,
      "note": "디바이스마트 품절, 입고 확인"
     },
     {
      "name": "퓨즈와 퓨즈 홀더",
      "item": "자동차 블레이드 퓨즈 홀더 + 10A 퓨즈",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94",
      "parts": [
       "e_fuse"
      ],
      "approx": true,
      "note": "디바이스마트 품절"
     },
     {
      "name": "강압 컨버터 5V",
      "item": "XL4015 강하형 DC-DC 5A 가변 [SZH-PWSD-009]",
      "qty": 1,
      "price": 1650,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1321141",
      "parts": [
       "e_buck"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "비상정지 스위치 (2NC, 보호커버)",
      "item": "(PP-B275) 보호커버박스 일체형 비상정지스위치 (2B)",
      "qty": 1,
      "price": 36960,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019041521",
      "parts": [
       "e_estop"
      ],
      "approx": false,
      "note": "반품 불가 상품, 디바이스마트 품절"
     },
     {
      "name": "USB-C PD 100W 케이블",
      "item": "Coms USB 3.1 Type C PD 케이블 1M 100W 5A E-Marker [IF793]",
      "qty": 1,
      "price": 6050,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15816280",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "전원 전선 18AWG",
      "item": "UL2468 18AWG 2색 전원 케이블 키트 6M",
      "qty": 1,
      "price": 17600,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=12521271",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "아두이노 우노 R3",
      "item": "아두이노 우노 R3 호환 보드 (케이블 포함)",
      "qty": 1,
      "price": 14850,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007320613",
      "parts": [
       "e_arduino"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "적외선 공 감지 센서",
      "item": "(PP-A144) TCRT5000 모듈",
      "qty": 1,
      "price": 792,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019040557",
      "parts": [
       "e_ir_sensor"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "원점 센서 (포토 인터럽터)",
      "item": "포토 인터럽터 모듈 KY-010 [VLT-LCM019]",
      "qty": 1,
      "price": 1210,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15959474",
      "parts": [
       "e_home_sensor"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "엔코더 실드 케이블 4심",
      "item": "카나레 L-4E6S 1미터",
      "qty": 2,
      "price": 2860,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016613573",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 없음"
     },
     {
      "name": "점퍼선",
      "item": "점퍼 케이블 40pcs 20cm M/F",
      "qty": 1,
      "price": 3080,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007324313",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "케이블 타이",
      "item": "재사용 케이블타이 150mm (10개)",
      "qty": 2,
      "price": 209,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=12740846",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "거리 센서 TF-Luna",
      "item": "TF Luna I2C",
      "qty": 1,
      "price": 41836,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P013974134",
      "parts": [
       "e_lidar"
      ],
      "approx": false,
      "note": "디바이스마트는 176,000원 (구매대행)"
     },
     {
      "name": "안전 스위치 (커버 토글)",
      "item": "Illuminated Toggle Switch with Cover - Red [ada-3218]",
      "qty": 1,
      "price": 7920,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15819640",
      "parts": [
       "e_arm_switch"
      ],
      "approx": false,
      "note": "LED 12V용"
     },
     {
      "name": "채널 버튼 ▲▼",
      "item": "LED 메탈 푸쉬 스위치 링(파랑) [HX16-A3]",
      "qty": 2,
      "price": 4400,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1325031",
      "parts": [
       "e_buttons"
      ],
      "approx": false,
      "note": "모멘터리·5V LED 옵션 확인"
     },
     {
      "name": "각도 표시 OLED 1.3인치",
      "item": "아두이노 1.3인치 OLED 4핀 I2C 모듈 (WHITE) [VLT-OL002]",
      "qty": 1,
      "price": 9460,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961063",
      "parts": [
       "e_oled"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "조작 상자",
      "item": "Coms 하이박스 100x100x70 IP65",
      "qty": 1,
      "price": 2420,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016383262",
      "parts": [
       "e_panel"
      ],
      "approx": false,
      "note": "디바이스마트 하이박스는 재고 1개"
     }
    ],
    "total": 499370,
    "skip": {}
   }
  },
  "directd": {
   "stages": [
    {
     "n": 1,
     "title": "베이스와 밸러스트",
     "goal": "로봇이 올라설 평평하고 무거운 바닥을 만듭니다.",
     "steps": [
      "합판 18T 를 700 × 630 mm 로 재단합니다.",
      "바닥에 수평 조절 발을 달거나 수평인 자리를 고릅니다.",
      "뒤쪽 좌우에 밸러스트(추·모래주머니)를 고정합니다."
     ],
     "check": [
      "수평계로 앞뒤·좌우 수평 확인",
      "손으로 밀어도 바닥판이 미끄러지지 않는지"
     ],
     "extras": [
      {
       "name": "수평 조절 발 (선택)",
       "buyKeyword": "수평조절발 M8",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=leveling%20feet%20M8"
        }
       ]
      }
     ]
    },
    {
     "n": 2,
     "title": "기둥과 가새",
     "goal": "회전축을 받칠 기둥을 세우고 세 방향에서 버팁니다.",
     "steps": [
      "구조목 2×4 두 장을 본드와 나사로 겹쳐 길이 약 1,150 mm 기둥을 만듭니다.",
      "기둥을 베이스 뒤쪽 가운데에 세웁니다.",
      "좌우 가새 2개(약 590 mm)와 뒤 가새 1개(약 585 mm)로 기둥을 버팁니다."
     ],
     "check": [
      "기둥이 앞뒤·좌우로 수직인지 (수평계·다림추)",
      "기둥 꼭대기를 좌우로 밀었을 때 흔들림이 거의 없는지"
     ],
     "extras": [
      {
       "name": "목공 본드",
       "buyKeyword": "목공용 본드",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        }
       ]
      },
      {
       "name": "목재용 나사",
       "buyKeyword": "목재용 피스 75mm",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        }
       ]
      }
     ]
    },
    {
     "n": 3,
     "title": "틸트 브래킷",
     "goal": "축 유닛을 0~20도 기울일 수 있는 힌지를 만듭니다.",
     "steps": [
      "합판 12T 140 × 140 mm 측판 두 장을 겹쳐 놓고, M10 힌지 구멍과 원호 긴 구멍(힌지 구멍 중심에서 반지름 50 mm, 폭 7 mm, 0~20°)을 한 번에 뚫습니다.",
      "측판 두 장을 기둥 꼭대기 양옆에 붙입니다.",
      "M10 볼트를 끼웁니다 (아직 조이지 않음)."
     ],
     "check": [
      "볼트 중심 높이: 틸트 0도 모델 기준 지면에서 약 1,179 mm",
      "볼트가 좌우(스윙 방향)와 나란한지",
      "두 측판의 원호 구멍이 겹쳐 보았을 때 어긋나지 않는지"
     ],
     "extras": [
      {
       "name": "디지털 각도계 (틸트 맞춤)",
       "buyKeyword": "디지털 각도계 자석",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=digital%20angle%20gauge%20magnetic"
        }
       ]
      }
     ]
    },
    {
     "n": 4,
     "title": "축 유닛 (받침판과 베어링)",
     "goal": "회전축이 정확히 일직선으로 돌 자리를 만들고, 틸트 각도를 고정합니다.",
     "steps": [
      "받침판(89 × 230 mm) 아래에 틸트 블록을 붙이고 M10 볼트에 겁니다.",
      "KP08 베어링 두 개를 140 mm 간격으로 받침판 위에 올립니다.",
      "8 mm 봉을 두 베어링에 끼운 채로 베어링 나사를 조입니다 (정렬 맞춤).",
      "받침판 양옆(힌지 볼트에서 뒤로 40 mm, 위로 31 mm)에 M6 인서트 너트를 박고, 측판의 원호 구멍으로 손잡이 볼트를 끼웁니다.",
      "디지털 각도계를 받침판 위에 올려 0·10·20° 중 하나로 맞추고 손잡이 볼트를 조입니다."
     ],
     "check": [
      "봉을 손가락으로 돌렸을 때 걸림 없이 도는지",
      "틸트 0도에서 받침판이 수평인지",
      "손잡이 볼트를 조인 뒤 받침판 뒤를 눌러도 각도가 바뀌지 않는지"
     ],
     "extras": [
      {
       "name": "M6 인서트 너트 (나무용)",
       "buyKeyword": "M6 인서트 너트 목재용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20threaded%20insert%20wood"
        }
       ]
      }
     ]
    },
    {
     "n": 5,
     "title": "회전축과 어깨 바",
     "goal": "유일한 관절인 회전축에 어깨 바를 답니다.",
     "steps": [
      "8 mm 연마봉(약 280 mm)의 플랜지·풀리·커플링 자리에 줄로 D컷(평면, 깊이 약 0.5 mm)을 냅니다.",
      "앞 칼라, GT2 풀리, 뒤 칼라를 차례로 끼우며 회전축을 두 베어링에 넣고, 칼라로 앞뒤 움직임을 없앱니다.",
      "플랜지 커플링을 어깨 바(30 × 40 × 400 mm) 가운데에 나사로 고정합니다.",
      "플랜지를 회전축 앞쪽 끝 D컷에 맞춰 고정합니다."
     ],
     "check": [
      "회전축 높이: 틸트 0도에서 지면에서 약 1,234 mm",
      "어깨 바를 손으로 돌렸을 때 부드럽게 도는지",
      "칼라를 조인 뒤 축이 앞뒤로 밀리지 않는지",
      "셋스크루가 모두 D컷 평면에 닿아 있는지 (둥근 면에 조이면 큰 토크에 미끄러짐)"
     ],
     "extras": [
      {
       "name": "평줄 (D컷 가공)",
       "buyKeyword": "평줄 철공용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        }
       ]
      },
      {
       "name": "나사 고정제 (중강도)",
       "buyKeyword": "나사 고정제 록타이트 243",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        }
       ]
      }
     ]
    },
    {
     "n": 6,
     "title": "팔 삼각형과 그립 클램프",
     "goal": "어깨·두 팔·손이 하나의 단단한 삼각형이 되게 합니다.",
     "steps": [
      "팔 링크 두 개(20 × 30 × 약 580 mm)를 어깨 바에 M6 볼트로 답니다 (볼트 간격 320 mm).",
      "두 팔 아래 끝을 그립 클램프에 모아 고정합니다.",
      "두 팔 중간에 가로 보강대(200 mm)를 붙입니다. 이음부는 본드 + M6 볼트 4세트."
     ],
     "check": [
      "회전축에서 클램프 중심까지 540 mm",
      "클램프가 회전축 바로 아래에 오는지 (좌우 대칭이어야 정지 자세가 0도)",
      "삼각형을 비틀어도 이음부가 놀지 않는지"
     ],
     "extras": [
      {
       "name": "M6 볼트·와셔·너트 4세트",
       "buyKeyword": "M6 볼트 너트 와셔 세트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%20nut%20washer%20set"
        }
       ]
      }
     ]
    },
    {
     "n": 7,
     "title": "퍼터 장착과 진자 시험",
     "goal": "퍼터를 물리고, 손으로 들었다 놓아 진자 퍼팅을 시험합니다.",
     "steps": [
      "34인치 퍼터 그립을 고무 시트와 함께 클램프에 물리고 M6 볼트 + 나비너트로 조입니다.",
      "라이각 70도로 헤드가 바닥과 나란하고, 헤드 바닥과 지면 사이가 5 mm 가 되게 맞춥니다.",
      "3 m 지점에 홀 표시를 하고, 퍼터를 20도 들어 올렸다가 놓아 공을 칩니다."
     ],
     "check": [
      "놓으면 저절로 0도로 돌아와 멈추는지",
      "스윙 중 헤드가 바닥에 닿지 않는지",
      "20도에서 공이 굴러간 거리 (시뮬레이션: 스팀프 10 그린에서 약 2.6 m)"
     ],
     "extras": [
      {
       "name": "M6 나비너트",
       "buyKeyword": "M6 나비너트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20wing%20nut"
        }
       ]
      },
      {
       "name": "고무 시트 2T",
       "buyKeyword": "고무판 2T",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        }
       ]
      }
     ]
    },
    {
     "n": 8,
     "title": "백스윙 걸쇠와 서보",
     "goal": "진자를 백스윙 각도에 걸어 두었다가, 서보가 걸쇠를 열면 중력으로 칩니다.",
     "steps": [
      "각도판을 받침판 앞쪽에 세우고, 어깨 바 오른쪽 끝(축에서 170 mm)에 걸림 핀을 답니다.",
      "걸쇠를 원하는 각도 구멍(예: 20°)에 꽂습니다. 진자를 들어 올리면 핀이 걸쇠에 걸려 멈춥니다.",
      "걸쇠 옆 각도판 뒤쪽에 서보를 달고, 서보 혼과 걸쇠를 연결 막대로 잇습니다.",
      "아직 전원 없이 시험합니다: 진자를 걸어 두고, 서보 혼을 손으로 돌려 걸쇠를 열어 공을 칩니다."
     ],
     "check": [
      "진자를 들면 걸쇠가 소리 나게 확실히 걸리는지",
      "서보 혼을 조금만 돌려도 걸쇠가 열리는지 (서보 힘보다 훨씬 작은 힘)",
      "걸쇠가 열린 뒤 핀이 걸리지 않고 지나가는지",
      "열린 걸쇠가 스프링으로 다시 닫히는지"
     ],
     "extras": [
      {
       "name": "걸쇠 복귀 스프링",
       "buyKeyword": "압축 스프링 소형",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=small%20compression%20spring"
        }
       ]
      },
      {
       "name": "서보 브래킷",
       "buyKeyword": "MG996R 서보 브래킷",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo%20bracket"
        }
       ]
      }
     ]
    },
    {
     "n": 9,
     "title": "모터와 엔코더 (직결)",
     "goal": "모터를 회전축에 직결하고, 회전축 위에 엔코더를 따로 달아 진자 각도를 잽니다.",
     "steps": [
      "받침판 뒤 끝에 모터 고정판(합판 12T 90 × 90 mm)을 세우고 모터 돌출부 구멍을 회전축과 일직선으로 냅니다.",
      "NEMA 23 모터를 고정하고 모터 축 ↔ 8 mm 커플링으로 회전축과 잇습니다. 두 축 끝이 커플링 안에서 2~3 mm 떨어지게 합니다.",
      "두 베어링 사이 받침판에 엔코더 지지대를 세우고, 회전축 위 59 mm 에 600P/R 엔코더를 답니다.",
      "5단계에서 끼워 둔 회전축 GT2 풀리와 엔코더 풀리를 GT2 벨트(폭 6 mm, 둘레 약 158 mm)로 잇고 지지대의 긴 구멍으로 장력을 맞춥니다."
     ],
     "check": [
      "모터로 들 수 있는 백스윙은 약 19°(틸트 0°) 까지입니다. 15° 로 들어 1초 이상 버티는지 확인하고, 그 이상은 손으로 들어 걸쇠에 거세요",
      "오픈루프 모터라 들어 올리는 동안 '딱' 소리(스텝 누락)가 나지 않는지, 엔코더 각도와 스텝 수가 맞는지",
      "모터 힘을 푼 상태(ENA 끔)에서 손으로 돌렸을 때 저항이 작은지. 크면 중력 릴리스가 약해지므로 전자 클러치를 검토 (문서 02)",
      "커플링의 축심이 어긋나 덜컹거리지 않는지",
      "진자를 1° 움직이면 엔코더가 약 6.7 카운트(4체배) 바뀌는지"
     ],
     "extras": [
      {
       "name": "M5 볼트·와셔 (모터 고정)",
       "buyKeyword": "M5 16mm 육각볼트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M5%2016mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M5%2016mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M5%2016mm%20hex%20bolt"
        }
       ]
      }
     ]
    },
    {
     "n": 10,
     "title": "전원과 비상정지 (보조배터리)",
     "goal": "보조배터리의 PD 20V 를 승압해 모터 드라이버에, 강압해 제어 장치에 주고, 언제든 모터를 끊을 수 있게 합니다.",
     "steps": [
      "보조배터리, PD 트리거 보드, 퓨즈, 승압·강압 컨버터를 베이스 앞쪽 왼편에, 비상정지 상자를 앞쪽 오른편에 고정합니다.",
      "PD 트리거를 20V 로 맞추고, 테스터로 20V 가 나오는지 먼저 확인합니다.",
      "승압 컨버터에 20V 를 넣고 출력을 36V 로 맞춥니다. 드라이버를 연결하기 전에 테스터로 확인합니다.",
      "모터 드라이버를 기둥 뒷면에 붙이고 모터 선 4가닥(A+ A− B+ B−)을 연결합니다. 전류 딥스위치를 모터 정격에 맞춥니다.",
      "배선도대로 20V → 퓨즈 → 비상정지 접점1 → 승압 컨버터(36V) → 드라이버 V+ 로 잇고, 드라이버 입력에 1000 µF 63V 콘덴서를 극성에 맞게 답니다.",
      "강압 컨버터 출력을 5.1V 로 맞춘 뒤 아두이노·서보 전원으로 씁니다."
     ],
     "check": [
      "전원을 넣기 전에 테스터로 20V·36V·5V 극성과 단락 확인",
      "비상정지를 누르면 드라이버 전원이 꺼지는지",
      "대기 상태로 몇 분 두어도 보조배터리가 저절로 꺼지지 않는지",
      "모터를 갑자기 움직여도 아두이노가 리셋되지 않는지",
      "시험 중에는 보조배터리를 충전하면서 쓰지 않기 (충전 전환 순간 출력이 끊길 수 있음)",
      "배선이 흔들리는 진자·퍼터에 닿지 않는지"
     ],
     "extras": [
      {
       "name": "USB-C 케이블 (PD 100W, e-marker)",
       "buyKeyword": "USB C 케이블 100W",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20cable%20100W"
        }
       ]
      },
      {
       "name": "케이블 타이",
       "buyKeyword": "케이블 타이",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        }
       ]
      },
      {
       "name": "콘센트 전원으로 쓸 때: SMPS 36V",
       "buyKeyword": "SMPS 36V",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=SMPS%2036V"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=SMPS%2036V"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=SMPS%2036V"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=SMPS%2036V"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=36V%20power%20supply"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도: 보조배터리, PD 트리거, 퓨즈, 비상정지, 승압 컨버터, 폐루프 드라이버, 모터, 강압 컨버터, 아두이노, 엔코더, 적외선 센서, 원점 센서, 서보"
     }
    },
    {
     "n": 11,
     "title": "아두이노와 센서",
     "goal": "아두이노가 공을 감지하고, 걸쇠를 열고, 모터와 센서를 다루게 합니다.",
     "steps": [
      "아두이노를 기둥 뒷면 드라이버 위에 붙입니다.",
      "적외선 센서를 공 자리 바로 아래 매트에 묻고(투명 아크릴 창), 원점 센서를 각도판 0° 자리에 답니다.",
      "아래 핀 배치표대로 연결합니다. 엔코더 A·B 는 풀업이 필요합니다 (내부 풀업, 노이즈가 있으면 4.7 kΩ 외부 풀업).",
      "적외선 센서의 감도 나사를 돌려, 공을 올리면 켜지고 공을 치우면 꺼지게 맞춥니다.",
      "동작 순서: ① 전원을 켜면 원점 센서로 0° 를 찾음 → ② 모터로 진자를 들어 걸쇠에 걸고 모터 힘을 풂(ENA) → ③ 적외선 센서가 공을 1.5초 동안 계속 감지 → ④ 서보로 걸쇠를 열어 중력으로 퍼팅 → ⑤ 서보 복귀, 다음 공을 기다림"
     ],
     "check": [
      "공을 놓고 1.5초 뒤에 퍼팅하는지, 그 전에 공을 치우면 취소되는지",
      "손을 센서 위로 스치기만 해서는 퍼팅하지 않는지",
      "원점 찾기: 전원을 켜면 진자가 천천히 움직여 원점 센서에서 0° 를 잡는지",
      "비상정지를 누르면 D9 가 HIGH 가 되고 펄스와 서보가 멈추는지",
      "엔코더 각도와 각도기로 잰 각도 차이가 0.5° 이내인지"
     ],
     "extras": [
      {
       "name": "점퍼선",
       "buyKeyword": "점퍼선 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=dupont%20jumper%20wire"
        }
       ]
      },
      {
       "name": "4.7kΩ 저항",
       "buyKeyword": "저항 4.7K",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=4.7k%20resistor"
        }
       ]
      },
      {
       "name": "투명 아크릴 판 2T (센서 창)",
       "buyKeyword": "아크릴판 2T 투명",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        }
       ]
      },
      {
       "name": "나사 단자 실드 (선택)",
       "buyKeyword": "아두이노 우노 터미널 실드",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=arduino%20uno%20screw%20terminal%20shield"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도"
     },
     "table": {
      "head": [
       "아두이노 핀",
       "연결",
       "설정과 쓰임"
      ],
      "rows": [
       [
        "D2",
        "축 엔코더 A (초록)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D3",
        "축 엔코더 B (흰색)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D4",
        "적외선 공 감지 센서 DO",
        "공이 있으면 LOW, 1.5초 연속이면 퍼팅"
       ],
       [
        "D5",
        "드라이버 PUL+",
        "스텝 펄스 출력"
       ],
       [
        "D6",
        "드라이버 DIR+",
        "방향 출력"
       ],
       [
        "D7",
        "드라이버 ENA+",
        "모터 힘 풀기 (걸쇠가 잡은 뒤, 중력 릴리스)"
       ],
       [
        "D8",
        "원점 센서 OUT",
        "스윙 0° 감지"
       ],
       [
        "D9",
        "비상정지 접점2 (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 HIGH → 즉시 정지"
       ],
       [
        "D10",
        "걸쇠 서보 SIG",
        "서보 제어 (걸쇠 열기·닫기)"
       ],
       [
        "D11",
        "안전 스위치 (다른 쪽은 GND)",
        "INPUT_PULLUP, 켜면 LOW → 모터 동작 허용"
       ],
       [
        "A0",
        "채널 버튼 ▲ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A1",
        "채널 버튼 ▼ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A4 (SDA)",
        "TF-Luna 3번 핀 SDA, OLED SDA",
        "I2C 데이터 (TF-Luna 0x10, OLED 0x3C)"
       ],
       [
        "A5 (SCL)",
        "TF-Luna 4번 핀 SCL, OLED SCL",
        "I2C 클록"
       ],
       [
        "5V",
        "엔코더 VCC, 적외선 센서 VCC, 원점 센서 VCC, TF-Luna 1번 핀",
        "센서 전원 (서보는 강압 5V 에서 직접)"
       ],
       [
        "3.3V",
        "OLED VCC",
        "I2C 풀업을 3.3V 로 둠 (TF-Luna 통신 전압)"
       ],
       [
        "GND",
        "모든 센서·서보·스위치 GND, TF-Luna 2번·5번 핀, 드라이버 PUL−·DIR−·ENA−, 강압 컨버터 GND",
        "공통 접지 (TF-Luna 5번 핀 GND = I2C 모드)"
       ],
       [
        "5V 핀 / USB",
        "강압 컨버터 5V / 컴퓨터 USB",
        "평소 전원은 강압 5V, USB 는 프로그램을 올릴 때만"
       ]
      ]
     }
    },
    {
     "n": 12,
     "title": "거리 센서와 조작부 (자동 퍼팅)",
     "goal": "TF-Luna 로 홀까지 거리를 재고, 그 거리에 맞는 백스윙으로 스스로 퍼팅합니다. 조작 상자에서 안전 스위치를 켜고 채널을 고릅니다.",
     "steps": [
      "거리 센서 지지대를 틸트 측판에 붙이고, 끝 받침에 TF-Luna 를 머리 왼쪽(홀 쪽)에 렌즈가 홀을 수평으로 보게 답니다. 5번 핀(CFG)을 GND 에 이어 I2C 모드로 씁니다.",
      "조작 상자(100 × 100 × 70)를 베이스 뒤 오른쪽에 고정하고, 윗면에 OLED 창, 안전 스위치, 채널 버튼 ▲▼ 구멍을 냅니다. 상자 선은 기둥 뒷면을 따라 아두이노로 보냅니다.",
      "핀 배치표대로 잇습니다. TF-Luna 와 OLED 는 I2C(A4·A5)를 같이 쓰고, OLED 전원은 3.3V 입니다. 안전 스위치는 D11, 채널 버튼은 A0·A1 입니다.",
      "홀에 깃대나 흰 표적판을 세워 TF-Luna 가 그것까지의 거리를 재게 합니다. 센서와 공 자리의 앞뒤 차이(약 8 cm)는 프로그램에서 빼 줍니다.",
      "자동 퍼팅 순서: ① 안전 스위치를 켬 (꺼져 있으면 모터가 움직이지 않음) → ② TF-Luna 로 홀까지 거리를 잼 → ③ 고른 채널의 보정표에서 백스윙 각도를 골라 OLED 에 거리·채널·각도를 표시 → ④ 모터로 진자를 그 각도까지 들어 유지 → ⑤ 적외선 센서가 공을 1.5초 감지하면 모터 힘을 풀어 중력으로 치거나(중력 릴리스), 모터로 침(모터 구동)",
      "자동 퍼팅에서는 각도가 매번 바뀌므로 걸쇠를 젖혀 두고 모터로 유지합니다. 모터가 유지하는 동안 10~20 W 를 쓰므로 배터리 시간이 줄어듭니다."
     ],
     "check": [
      "TF-Luna 가 3 m 깃대까지 거리를 ±6 cm 안으로 재는지 (OLED 로 확인)",
      "안전 스위치를 끄면 모터가 움직이지 않는지",
      "▲▼ 로 채널이 바뀌고 OLED 에 표시되는지",
      "백스윙 10~35° 에서 각도별 거리를 재서 채널별 보정표를 만들었는지",
      "비상정지가 눌리면 진자가 멈춘 채 있는지",
      "보조배터리 한 번 충전으로 몇 시간 쓰는지 기록"
     ],
     "extras": [
      {
       "name": "홀 깃대 (거리 측정 표적)",
       "buyKeyword": "퍼팅 연습 깃대",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20green%20flag"
        }
       ]
      },
      {
       "name": "M3 볼트·스페이서 (센서·OLED 고정)",
       "buyKeyword": "M3 볼트 스페이서 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M3%20standoff%20kit"
        }
       ]
      },
      {
       "name": "케이블 글랜드 (조작 상자 선 구멍)",
       "buyKeyword": "케이블 글랜드 PG7",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=cable%20gland%20PG7"
        }
       ]
      }
     ]
    },
    {
     "n": 13,
     "title": "외형 커버 (완성)",
     "goal": "사람 모습의 커버를 씌워 완성합니다. 기능에는 필요 없는 선택 단계입니다.",
     "steps": [
      "머리·배·골반·다리·신발은 고정부(기둥, 베이스, 거리 센서 지지대)에 붙입니다.",
      "가슴·팔·손 커버는 흔들리는 부분에 붙으므로 가벼운 폼으로 만듭니다.",
      "배와 골반 커버는 뒤쪽을 여닫게 만들어 제어 보드와 배선에 손이 닿게 합니다.",
      "커버를 단 뒤 흔들리는 부분의 무게를 다시 재서 모델에 반영하고, 보정표를 다시 확인합니다."
     ],
     "check": [
      "커버가 스윙 중 기둥·가새·각도판·서보에 닿지 않는지",
      "커버를 단 뒤에도 정지 자세가 0도인지 (좌우 무게 균형)",
      "머리 커버가 거리 센서의 렌즈를 가리지 않는지"
     ],
     "extras": [
      {
       "name": "티셔츠·바지 (어린이 큰 치수 등)",
       "buyKeyword": "골프 티셔츠",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        }
       ]
      },
      {
       "name": "골프 모자",
       "buyKeyword": "골프 모자",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20cap"
        }
       ]
      }
     ]
    }
   ],
   "parts": [
    {
     "id": "base",
     "stage": 1,
     "kind": "나무 부재",
     "name": "베이스 판",
     "geoms": [
      "base"
     ],
     "spec": "합판 18T",
     "size": "700 × 630 mm",
     "qty": "1",
     "note": "로봇 전체가 올라서는 바닥판입니다. 앞쪽 끝은 공에서 약 90 mm 떨어집니다."
    },
    {
     "id": "ballast",
     "stage": 1,
     "kind": "기성 부품",
     "name": "밸러스트",
     "geoms": [
      "ballast_left",
      "ballast_right"
     ],
     "spec": "추 또는 모래주머니",
     "size": "약 160 × 140 × 60 mm",
     "qty": "2",
     "note": "베이스 뒤쪽 좌우에 놓아 스윙할 때 로봇이 흔들리거나 밀리지 않게 합니다.",
     "buyKeyword": "모래주머니 웨이트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=sandbag%20weight"
      }
     ]
    },
    {
     "id": "column",
     "stage": 2,
     "kind": "나무 부재",
     "name": "기둥",
     "geoms": [
      "column"
     ],
     "spec": "구조목 2×4 두 겹 (76 × 89)",
     "size": "길이 약 1,150 mm",
     "qty": "1조",
     "note": "회전축 유닛을 받치는 등뼈입니다. 두 장을 본드와 나사로 겹쳐 붙입니다."
    },
    {
     "id": "brace_side",
     "stage": 2,
     "kind": "나무 부재",
     "name": "좌우 가새",
     "geoms": [
      "brace_left",
      "brace_right"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 590 mm",
     "qty": "2",
     "note": "기둥 아래쪽을 좌우에서 버팁니다. 스윙 방향(좌우)으로 기둥이 흔들리는 것을 막는 가장 중요한 보강재입니다."
    },
    {
     "id": "brace_rear",
     "stage": 2,
     "kind": "나무 부재",
     "name": "뒤 가새",
     "geoms": [
      "brace_rear"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 585 mm",
     "qty": "1",
     "note": "기둥이 앞뒤로 기우는 것을 막습니다."
    },
    {
     "id": "tilt_cheek",
     "stage": 3,
     "kind": "나무 부재",
     "name": "틸트 측판",
     "geoms": [
      "tilt_cheek_left",
      "tilt_cheek_right"
     ],
     "spec": "합판 12T",
     "size": "140 × 140 mm",
     "qty": "2",
     "note": "기둥 꼭대기 양옆에 붙여 틸트 힌지 볼트를 받칩니다."
    },
    {
     "id": "tilt_bolt",
     "stage": 3,
     "kind": "기성 부품",
     "name": "틸트 힌지 볼트",
     "geoms": [
      "tilt_bolt"
     ],
     "spec": "M10 볼트·너트",
     "size": "길이 약 130 mm 이상",
     "qty": "1",
     "note": "측판 두 장을 관통하는 힌지입니다. 축 유닛이 이 볼트를 중심으로 0~20도 기울어집니다.",
     "buyKeyword": "M10 육각볼트 130mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M10%20hex%20bolt%20130mm"
      }
     ]
    },
    {
     "id": "tilt_slot",
     "stage": 3,
     "kind": "제작 부품",
     "name": "틸트 고정 원호 구멍",
     "geoms": [],
     "spec": "측판에 뚫는 원호 긴 구멍, 폭 7 mm",
     "size": "힌지 볼트 중심에서 반지름 약 50 mm, 0~20°",
     "qty": "2",
     "note": "두 측판을 겹쳐 한 번에 뚫습니다. 4단계의 손잡이 볼트가 이 구멍을 지나 받침판을 잡아, 스윙 반동에도 틸트 각도가 밀리지 않게 합니다."
    },
    {
     "id": "shelf",
     "stage": 4,
     "kind": "나무 부재",
     "name": "받침판",
     "geoms": [
      "shelf"
     ],
     "spec": "합판 18T",
     "size": "89 × 230 mm",
     "qty": "1",
     "note": "베어링 두 개와 모터를 한 판 위에 올려 축 정렬을 유지합니다."
    },
    {
     "id": "tilt_block",
     "stage": 4,
     "kind": "나무 부재",
     "name": "틸트 블록",
     "geoms": [
      "tilt_block"
     ],
     "spec": "각재",
     "size": "89 × 60 × 34 mm",
     "qty": "1",
     "note": "받침판 아래에 붙어 틸트 힌지 볼트에 걸립니다."
    },
    {
     "id": "bearing",
     "stage": 4,
     "kind": "기성 부품",
     "name": "필로우 블록 베어링",
     "geoms": [
      "bearing_front",
      "bearing_rear"
     ],
     "spec": "KP08 (축 지름 8 mm)",
     "size": "간격 140 mm",
     "qty": "2",
     "note": "회전축을 앞뒤 두 곳에서 받칩니다. 두 베어링 구멍이 일직선이어야 축이 걸림 없이 돕니다.",
     "buyKeyword": "KP08 필로우블록 베어링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=KP08%20pillow%20block%20bearing"
      }
     ]
    },
    {
     "id": "tilt_knob",
     "stage": 4,
     "kind": "기성 부품",
     "name": "틸트 고정 손잡이 볼트",
     "geoms": [
      "tilt_knob_left",
      "tilt_knob_right"
     ],
     "spec": "M6 손잡이 볼트(노브) + 받침판 옆면 M6 인서트 너트",
     "size": "볼트 길이 약 30 mm",
     "qty": "2",
     "note": "측판의 원호 구멍을 지나 받침판 옆면의 인서트 너트에 조입니다. 풀면 틸트를 바꾸고, 조이면 각도가 고정됩니다.",
     "buyKeyword": "M6 손잡이 볼트 노브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20knob%20bolt"
      }
     ]
    },
    {
     "id": "axle",
     "stage": 5,
     "kind": "기성 부품",
     "name": "회전축",
     "geoms": [
      "axle"
     ],
     "spec": "8 mm 연마봉, 풀리·커플링·플랜지 자리에 D컷(평면)",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "로봇에서 유일하게 도는 관절입니다. 어깨·팔·퍼터 전체가 이 축 하나로 흔들립니다. 셋스크루는 D컷 평면에 조여야 최대 약 5 N·m 의 토크에도 미끄러지지 않습니다.",
     "buyKeyword": "8mm 연마봉 300mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20linear%20shaft%20300mm"
      }
     ]
    },
    {
     "id": "collar",
     "stage": 5,
     "kind": "기성 부품",
     "name": "샤프트 칼라",
     "geoms": [
      "collar_front",
      "collar_rear"
     ],
     "spec": "8 mm 축용 칼라 (셋스크루형)",
     "size": "외경 약 18 mm",
     "qty": "2",
     "note": "두 베어링 바깥쪽에 끼워 회전축이 앞뒤로 밀리지 않게 합니다.",
     "buyKeyword": "샤프트 칼라 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shaft%20collar%208mm"
      }
     ]
    },
    {
     "id": "flange",
     "stage": 5,
     "kind": "기성 부품",
     "name": "플랜지 커플링",
     "geoms": [
      "flange"
     ],
     "spec": "8 mm 축용 플랜지",
     "size": "지름 약 40 mm",
     "qty": "1",
     "note": "회전축을 어깨 바에 나사로 고정합니다.",
     "buyKeyword": "8mm 축 플랜지 커플링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20rigid%20flange%20coupling"
      }
     ]
    },
    {
     "id": "shoulder_bar",
     "stage": 5,
     "kind": "나무 부재",
     "name": "어깨 바",
     "geoms": [
      "shoulder_bar"
     ],
     "spec": "각재 30 × 40",
     "size": "길이 400 mm",
     "qty": "1",
     "note": "사람의 양 어깨에 해당합니다. 가운데에 플랜지, 양 끝 가까이에 팔이 붙습니다."
    },
    {
     "id": "axle_pulley",
     "stage": 5,
     "kind": "기성 부품",
     "name": "엔코더 구동 풀리",
     "geoms": [
      "axle_pulley"
     ],
     "spec": "GT2 20T, 구멍 8 mm, 벨트 폭 6 mm 용",
     "size": "피치 지름 약 12.7 mm",
     "qty": "1",
     "note": "두 베어링 사이 회전축에 끼웁니다. 축을 베어링에 넣을 때 미리 끼워 두어야 합니다. 9단계에서 엔코더와 벨트로 잇습니다.",
     "buyKeyword": "GT2 풀리 20T 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20pulley%2020T%208mm%20bore"
      }
     ]
    },
    {
     "id": "arm",
     "stage": 6,
     "kind": "나무 부재",
     "name": "팔 링크",
     "geoms": [
      "arm_left",
      "arm_right"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 약 580 mm",
     "qty": "2",
     "note": "어깨 바와 그립 클램프를 이어 삼각형을 만듭니다. 위쪽 볼트 간격은 320 mm 입니다."
    },
    {
     "id": "crossbar",
     "stage": 6,
     "kind": "나무 부재",
     "name": "가로 보강대",
     "geoms": [
      "crossbar"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 200 mm",
     "qty": "1",
     "note": "두 팔 중간을 이어 삼각형이 비틀리지 않게 합니다."
    },
    {
     "id": "grip_clamp",
     "stage": 6,
     "kind": "나무 부재",
     "name": "그립 클램프",
     "geoms": [
      "grip_clamp"
     ],
     "spec": "단단한 나무 블록 두 쪽",
     "size": "합쳐서 80 × 60 × 100 mm",
     "qty": "1조",
     "note": "퍼터 그립을 물어 잡는 '손'입니다. 회전축에서 클램프 중심까지 540 mm. M6 볼트와 나비너트, 고무 시트로 조입니다."
    },
    {
     "id": "putter",
     "stage": 7,
     "kind": "기성 부품",
     "name": "퍼터",
     "geoms": [
      "putter_grip",
      "putter_shaft",
      "putter_head"
     ],
     "spec": "34인치, 라이각 70도",
     "size": "헤드 350 g, 샤프트 110 g, 그립 60 g (모델 값)",
     "qty": "1",
     "note": "일반 퍼터를 그대로 씁니다. 클램프에 물렸을 때 헤드 바닥과 지면 사이가 5 mm 가 되게 높이를 맞춥니다.",
     "buyKeyword": "퍼터 34인치",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putter%2034%20inch"
      }
     ]
    },
    {
     "id": "ball",
     "stage": 7,
     "kind": "시험 용품",
     "name": "골프공",
     "geoms": [
      "ball",
      "ball_stripe"
     ],
     "spec": "일반 골프공",
     "size": "지름 42.67 mm, 45.93 g",
     "qty": "1",
     "note": "어드레스에서 페이스와 공 사이를 약 2 mm 띄웁니다.",
     "buyKeyword": "골프공",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20ball"
      }
     ]
    },
    {
     "id": "target",
     "stage": 7,
     "kind": "시험 용품",
     "name": "홀 표시",
     "geoms": [
      "target",
      "target_line"
     ],
     "spec": "그린 위 표시 (테이프 등)",
     "size": "3 m 지점, 지름 108 mm",
     "qty": "1",
     "note": "거리 시험용 표시입니다. 시뮬레이션에서는 공이 떨어지지 않습니다.",
     "buyKeyword": "퍼팅 매트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20mat"
      }
     ]
    },
    {
     "id": "t_angle",
     "stage": 8,
     "kind": "제작 부품",
     "name": "백스윙 각도판",
     "geoms": [
      "t_angle_plate"
     ],
     "spec": "합판 12T 부채꼴, 10~35° 를 5° 간격으로 구멍",
     "size": "반지름 약 130~220 mm (모델)",
     "qty": "1",
     "note": "받침판 앞쪽에 세워 고정합니다. 걸쇠와 서보를 원하는 각도 구멍에 달아 백스윙 각도를 정합니다. 0° 자리에는 원점 센서가 붙습니다."
    },
    {
     "id": "t_catch_pin",
     "stage": 8,
     "kind": "기성 부품",
     "name": "걸림 핀",
     "geoms": [
      "t_catch_pin"
     ],
     "spec": "M6 볼트 (어깨 바 오른쪽 끝)",
     "size": "회전축에서 170 mm",
     "qty": "1",
     "note": "진자를 들어 올리면 이 핀이 각도판 쪽으로 내려가 걸쇠에 걸립니다. 무게가 작아 스윙에는 거의 영향이 없습니다.",
     "buyKeyword": "M6 육각볼트 50mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%2050mm"
      }
     ]
    },
    {
     "id": "t_latch",
     "stage": 8,
     "kind": "제작 부품",
     "name": "걸쇠",
     "geoms": [
      "t_latch",
      "t_latch_pin"
     ],
     "spec": "알루미늄 판 3T 또는 단단한 나무, 경사면 + 복귀 스프링",
     "size": "약 28 × 18 × 14 mm",
     "qty": "1",
     "note": "핀이 내려오면 경사면으로 밀려 열렸다가 스프링으로 닫혀 핀을 잡습니다. 서보가 당기면 열립니다. 각도를 매번 바꾸는 자동 퍼팅에서는 젖혀서 고정해 둡니다.",
     "buyKeyword": "알루미늄 판 3T",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20plate%203mm"
      }
     ]
    },
    {
     "id": "e_servo",
     "stage": 8,
     "kind": "전자 부품",
     "name": "걸쇠 서보",
     "geoms": [
      "e_servo"
     ],
     "spec": "MG996R 정도 (메탈 기어, 5V)",
     "size": "약 41 × 20 × 43 mm",
     "qty": "1",
     "note": "아두이노 명령으로 걸쇠를 엽니다. 걸쇠를 여는 짧은 순간에만 힘을 써서 배터리 소모가 거의 없습니다. 전원은 강압 컨버터 5V 에서 직접 받습니다.",
     "buyKeyword": "MG996R 서보모터",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo"
      }
     ]
    },
    {
     "id": "t_servo_link",
     "stage": 8,
     "kind": "제작 부품",
     "name": "서보 연결 막대",
     "geoms": [
      "t_servo_link"
     ],
     "spec": "2 mm 강선(푸시로드) 또는 짧은 줄",
     "size": "길이 약 20 mm",
     "qty": "1",
     "note": "서보 혼과 걸쇠를 잇습니다. 걸쇠가 스프링으로 닫힐 수 있게 약간의 여유를 둡니다.",
     "buyKeyword": "RC 푸시로드 2mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=RC%20pushrod%202mm"
      }
     ]
    },
    {
     "id": "motor_plate",
     "stage": 9,
     "kind": "나무 부재",
     "name": "모터 고정판",
     "geoms": [
      "motor_plate"
     ],
     "spec": "합판 12T",
     "size": "90 × 90 mm",
     "qty": "1",
     "note": "받침판 뒤 끝에 세워 모터를 회전축과 일직선으로 고정합니다. 가운데 구멍은 모터 앞 돌출부에 맞춥니다 (NEMA 23: 지름 38.1 mm)."
    },
    {
     "id": "motor",
     "stage": 9,
     "kind": "기성 부품",
     "name": "모터",
     "geoms": [
      "motor"
     ],
     "spec": "모터뱅크 56각 바이폴라 스텝모터 NK2342S28 (28 kgf·cm = 2.75 N·m, 2상 1.8°)",
     "size": "56 × 56 mm, 길이 112 mm, 축 지름 판매 도면 확인",
     "qty": "1",
     "note": "디바이스마트 56각(NEMA 23) 모터 중 토크가 가장 큽니다. 회전축에 직결하면 8.2 N·m × sin(백스윙) 을 버텨야 해서 약 19° 까지 들 수 있습니다. 그래서 이 샘플은 백스윙 15° 이하로 쓰고, 그 이상은 손으로 들어 걸쇠에 겁니다. 오픈루프라 회전축 엔코더로 각도를 확인합니다. 정격 전류를 판매자에게 확인해 DM860H 전류를 맞춥니다.",
     "buyKeyword": "NK2342S28",
     "buy": [
      {
       "shop": "디바이스마트 모터뱅크 NK2342S28 (상품)",
       "url": "https://www.devicemart.co.kr/goods/view?no=14262331",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=NK2342S28"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=NK2342S28"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=NK2342S28"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=NK2342S28"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=NEMA23%20stepper%202.8Nm%20112mm"
      }
     ]
    },
    {
     "id": "coupling",
     "stage": 9,
     "kind": "기성 부품",
     "name": "축 커플링",
     "geoms": [
      "coupling"
     ],
     "spec": "무백래시 디스크 커플링 (모터 축 지름) ↔ 8 mm, 클램프형",
     "size": "외경 약 25 mm",
     "qty": "1",
     "note": "모터 축과 회전축을 잇습니다. 모터 축 지름(6.35 또는 8 mm)을 판매 도면에서 확인해 고릅니다.",
     "buyKeyword": "디스크 커플링 8mm 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%94%94%EC%8A%A4%ED%81%AC%20%EC%BB%A4%ED%94%8C%EB%A7%81%208mm%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%94%94%EC%8A%A4%ED%81%AC%20%EC%BB%A4%ED%94%8C%EB%A7%81%208mm%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%94%94%EC%8A%A4%ED%81%AC%20%EC%BB%A4%ED%94%8C%EB%A7%81%208mm%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%94%94%EC%8A%A4%ED%81%AC%20%EC%BB%A4%ED%94%8C%EB%A7%81%208mm%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=disc%20coupling%208mm%208mm"
      }
     ]
    },
    {
     "id": "encoder",
     "stage": 9,
     "kind": "전자 부품",
     "name": "축 엔코더",
     "geoms": [
      "encoder",
      "encoder_shaft"
     ],
     "spec": "증분형 로터리 엔코더 600P/R (A·B 2상, 5~24V, 축 6 mm)",
     "size": "지름 약 38 mm",
     "qty": "1",
     "note": "모터가 회전축 뒤 끝에 직결되어 있으므로, 회전축 위 59 mm 에 따로 달고 GT2 벨트 1:1 로 돌립니다. 4체배하면 한 바퀴 2,400 카운트(약 0.15°)입니다.",
     "buyKeyword": "로터리 엔코더 600P/R",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=rotary%20encoder%20600%20P/R"
      }
     ]
    },
    {
     "id": "encoder_pulley",
     "stage": 9,
     "kind": "기성 부품",
     "name": "엔코더 풀리",
     "geoms": [
      "encoder_pulley"
     ],
     "spec": "GT2 20T, 구멍 6 mm, 벨트 폭 6 mm 용",
     "size": "피치 지름 약 12.7 mm",
     "qty": "1",
     "note": "엔코더 축에 끼웁니다.",
     "buyKeyword": "GT2 풀리 20T 6mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20pulley%2020T%206mm%20bore"
      }
     ]
    },
    {
     "id": "encoder_belt",
     "stage": 9,
     "kind": "기성 부품",
     "name": "엔코더 벨트",
     "geoms": [],
     "spec": "GT2 폐루프 벨트, 폭 6 mm",
     "size": "둘레 약 158 mm (중심 간격 59 mm)",
     "qty": "1",
     "note": "회전축 풀리와 엔코더 풀리를 잇습니다. 힘을 전달하지 않으므로 살짝 팽팽하면 됩니다.",
     "buyKeyword": "GT2 폐쇄형 벨트 158mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20closed%20loop%20belt%20158mm%206mm"
      }
     ]
    },
    {
     "id": "encoder_bracket",
     "stage": 9,
     "kind": "제작 부품",
     "name": "엔코더 지지대",
     "geoms": [
      "encoder_bracket",
      "encoder_bracket_leg_left",
      "encoder_bracket_leg_right"
     ],
     "spec": "합판 6T 또는 알루미늄 판, 다리 2개 (회전축 양옆으로 내려와 받침판에 고정)",
     "size": "판 50 × 50 mm, 높이 약 100 mm",
     "qty": "1",
     "note": "엔코더를 회전축 위에 붙잡습니다. 엔코더 구멍을 위아래 긴 구멍으로 내 벨트 장력을 맞춥니다.",
     "buyKeyword": "엔코더 브라켓",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%97%94%EC%BD%94%EB%8D%94%20%EB%B8%8C%EB%9D%BC%EC%BC%93"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%97%94%EC%BD%94%EB%8D%94%20%EB%B8%8C%EB%9D%BC%EC%BC%93"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=rotary%20encoder%20mounting%20bracket"
      }
     ]
    },
    {
     "id": "e_powerbank",
     "stage": 10,
     "kind": "전자 부품",
     "name": "보조배터리",
     "geoms": [
      "e_powerbank"
     ],
     "spec": "20000 mAh, USB-C PD 20V 3A 출력 (65W 이상 표시)",
     "size": "160 × 75 × 28 mm (Coms UB459)",
     "qty": "1",
     "note": "전체 전원입니다. 약 74 Wh 로 퍼팅 수천 번 분량입니다. 아두이노·센서는 1 W 남짓이라, 사용 시간은 주로 모터가 진자를 들고 있는 시간이 정합니다. 18~22.5W 제품은 20V 가 나오지 않아 안 됩니다.",
     "buyKeyword": "보조배터리 20000mAh PD 65W",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=power%20bank%2020000mAh%20PD%2065W"
      }
     ]
    },
    {
     "id": "e_pd_trigger",
     "stage": 10,
     "kind": "전자 부품",
     "name": "PD 트리거 보드",
     "geoms": [
      "e_pd_trigger"
     ],
     "spec": "USB-C PD 트리거, 20V 고정",
     "size": "약 25 × 18 mm",
     "qty": "1",
     "note": "보조배터리에 20V 를 요청해 일반 전선 단자로 꺼냅니다. 전압 선택 점퍼나 납땜 패드를 20V 로 맞춥니다.",
     "buyKeyword": "PD 트리거 보드 20V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20PD%20trigger%2020V"
      }
     ]
    },
    {
     "id": "e_fuse",
     "stage": 10,
     "kind": "전자 부품",
     "name": "퓨즈와 퓨즈 홀더",
     "geoms": [
      "e_fuse"
     ],
     "spec": "인라인 블레이드 퓨즈 홀더 + 5A 퓨즈 (샘플3·3-1은 7.5A)",
     "size": "약 30 × 12 mm",
     "qty": "1",
     "note": "PD 트리거 바로 뒤에 넣어, 배선이 합선되면 보조배터리와 드라이버를 보호합니다.",
     "buyKeyword": "인라인 블레이드 퓨즈 홀더",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=inline%20blade%20fuse%20holder"
      }
     ]
    },
    {
     "id": "e_buck",
     "stage": 10,
     "kind": "전자 부품",
     "name": "강압 컨버터",
     "geoms": [
      "e_buck"
     ],
     "spec": "DC-DC 20V → 5V, 5A",
     "size": "54 × 23 × 15 mm (XL4015 모듈)",
     "qty": "1",
     "note": "아두이노·센서·서보의 5V 를 만듭니다. 출력을 5.1V 로 맞춘 뒤 연결합니다. 같은 20V 에서 쓰므로 보조배터리의 저전류 자동 꺼짐을 피합니다.",
     "buyKeyword": "DC-DC 강압 컨버터 5V 5A",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DC-DC%20buck%20converter%205V%205A"
      }
     ]
    },
    {
     "id": "e_estop",
     "stage": 10,
     "kind": "전자 부품",
     "name": "비상정지 스위치",
     "geoms": [
      "e_estop_box",
      "e_estop_button"
     ],
     "spec": "버섯형 22 mm, NC 접점 2개",
     "size": "상자 70 × 70 mm",
     "qty": "1",
     "note": "누르면 모터 전원을 끊고 아두이노에 알립니다. 시험할 때는 늘 손이 닿는 곳에 둡니다.",
     "buyKeyword": "비상정지 스위치 22mm 2NC",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=emergency%20stop%20button%2022mm"
      }
     ]
    },
    {
     "id": "e_wires_power",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전원·모터 배선",
     "geoms": [],
     "spec": "USB-C 케이블(PD 100W 지원), 전선 18AWG, 모터 연장 케이블",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "20V 와 모터 선은 굵은 선을 쓰고, 기둥 뒷면을 따라 케이블 타이로 묶습니다. 흔들리는 진자에 걸리지 않게 합니다.",
     "buyKeyword": "전선 18AWG",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=18AWG%20wire"
      }
     ]
    },
    {
     "id": "e_boost",
     "stage": 10,
     "kind": "전자 부품",
     "name": "승압 컨버터",
     "geoms": [
      "e_boost"
     ],
     "spec": "DC-DC 승압, 입력 20V → 출력 36V, 150 W 이상",
     "size": "약 65 × 50 mm",
     "qty": "1",
     "note": "DM860H의 입력이 24V 이상이라 보조배터리 20V 를 바로 물릴 수 없습니다. 비상정지 뒤, 드라이버 앞에 넣고 출력을 36V (DM860H) 로 맞춥니다.",
     "buyKeyword": "DC-DC 승압 컨버터 150W",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DC%20DC%20boost%20converter%20150W"
      }
     ]
    },
    {
     "id": "e_capacitor",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전해 콘덴서",
     "geoms": [
      "e_capacitor"
     ],
     "spec": "1000 µF, 63V",
     "size": "지름 약 16 mm",
     "qty": "1",
     "note": "드라이버 입력(V+·GND)에 병렬로 달아, 모터가 갑자기 힘을 쓰거나 진자가 떨어지며 모터가 전기를 만들 때 전압 출렁임을 흡수합니다. 승압한 전압보다 정격이 충분히 높아야 합니다. 극성(−)을 꼭 확인합니다.",
     "buyKeyword": "전해 콘덴서 1000uF 63V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=electrolytic%20capacitor%201000uF%2063V"
      }
     ]
    },
    {
     "id": "e_driver",
     "stage": 10,
     "kind": "전자 부품",
     "name": "모터 드라이버",
     "geoms": [
      "e_driver"
     ],
     "spec": "렉스봇 DM860H 스텝모터 드라이버 (최대 7.2 A, 입력 DC 24V 이상, 판매 페이지 확인)",
     "size": "약 151 × 97 × 48 mm (판매 도면 확인)",
     "qty": "1",
     "note": "아두이노의 펄스(PUL)·방향(DIR)·사용(ENA) 신호로 모터를 돌립니다. 전류 딥스위치를 모터 정격에 맞추고, 신호 전압(5V)을 설명서에서 확인합니다. 모터 세트가 아니므로 따로 삽니다.",
     "buyKeyword": "DM860H 스텝 드라이버",
     "buy": [
      {
       "shop": "디바이스마트 렉스봇 DM860H (상품)",
       "url": "https://www.devicemart.co.kr/goods/view?no=16095900",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DM860H%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DM860H%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DM860H%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DM860H%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DM860H%20stepper%20driver"
      }
     ]
    },
    {
     "id": "e_arduino",
     "stage": 11,
     "kind": "전자 부품",
     "name": "아두이노 우노",
     "geoms": [
      "e_arduino"
     ],
     "spec": "Arduino Uno R3 (호환 보드 가능)",
     "size": "68.6 × 53.4 mm",
     "qty": "1",
     "note": "모터 펄스를 만들고, 엔코더·적외선 공 감지·원점 센서·비상정지 상태를 읽고, 서보로 걸쇠를 엽니다. 공이 1.5초 동안 계속 감지돼야 치도록 해서 손을 뺄 시간을 줍니다.",
     "buyKeyword": "아두이노 우노 R3",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=Arduino%20Uno%20R3"
      }
     ]
    },
    {
     "id": "e_ir_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "적외선 공 감지 센서",
     "geoms": [
      "e_ir_sensor"
     ],
     "spec": "TCRT5000 반사형 적외선 센서 모듈 (디지털 출력, 감도 조절)",
     "size": "센서 약 10 × 6 mm",
     "qty": "1",
     "note": "공 자리 바로 아래 매트에 묻고 위를 보게 합니다. 흰 공 바닥이 2~5 mm 위에 오면 감지합니다. 매트 구멍은 투명 아크릴로 덮어 공이 빠지지 않게 하고, 감도 나사로 공만 감지되게 맞춥니다.",
     "buyKeyword": "TCRT5000 적외선 센서 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TCRT5000%20IR%20sensor%20module"
      }
     ]
    },
    {
     "id": "e_home_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "원점 센서",
     "geoms": [
      "e_home_sensor"
     ],
     "spec": "포토 인터럽터 모듈 (슬롯형)",
     "size": "약 24 × 16 × 20 mm",
     "qty": "1",
     "note": "각도판의 0° 자리에 달아 걸림 핀이 지나가는 것을 감지합니다. 전원을 켤 때 진자 각도 0° 를 맞추는 데 씁니다.",
     "buyKeyword": "포토 인터럽터 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=photo%20interrupter%20module"
      }
     ]
    },
    {
     "id": "e_wires_signal",
     "stage": 11,
     "kind": "전자 부품",
     "name": "신호 배선",
     "geoms": [],
     "spec": "점퍼선, 실드 4심 케이블 (엔코더), 3심 연장선 (센서·서보)",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "엔코더와 센서 선은 모터 선과 떨어뜨려 노이즈를 줄입니다. 공 감지 센서 선은 매트 밑으로 지나가게 합니다.",
     "buyKeyword": "실드 케이블 4심",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shielded%20cable%204%20core"
      }
     ]
    },
    {
     "id": "e_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "거리 센서 TF-Luna",
     "geoms": [
      "e_lidar",
      "e_lidar_lens_0",
      "e_lidar_lens_1"
     ],
     "spec": "TF-Luna 레이저 거리 센서 (0.2~8 m, I2C 모드)",
     "size": "35 × 21 × 12 mm",
     "qty": "1",
     "note": "머리 왼쪽(홀 쪽)에서 홀 깃대를 수평으로 겨눠 거리를 잽니다. 5번 핀(CFG)을 GND 에 이으면 I2C(주소 0x10)로 동작합니다. 통신 전압은 3.3V 입니다.",
     "buyKeyword": "TF-Luna 라이다",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TF-Luna%20lidar"
      }
     ]
    },
    {
     "id": "e_lidar_post",
     "stage": 12,
     "kind": "제작 부품",
     "name": "거리 센서 지지대",
     "geoms": [
      "e_lidar_post",
      "e_lidar_bracket"
     ],
     "spec": "알루미늄 봉 12 mm 또는 각재 + 끝에 센서 받침",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "틸트 측판(고정부)에 붙여 센서가 스윙과 상관없이 멈춰 있게 합니다. 머리 커버도 이 지지대에 붙습니다.",
     "buyKeyword": "알루미늄 환봉 12mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20rod%2012mm"
      }
     ]
    },
    {
     "id": "e_panel",
     "stage": 12,
     "kind": "기성 부품",
     "name": "조작 상자",
     "geoms": [
      "e_panel_box"
     ],
     "spec": "방수 하이박스 100 × 100 × 70",
     "size": "100 × 100 × 70 mm",
     "qty": "1",
     "note": "베이스 뒤 오른쪽에 고정하고, 윗면에 OLED·안전 스위치·채널 버튼 구멍을 냅니다.",
     "buyKeyword": "하이박스 100x100x70",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=junction%20box%20100x100x70"
      }
     ]
    },
    {
     "id": "e_oled",
     "stage": 12,
     "kind": "전자 부품",
     "name": "각도 표시 OLED",
     "geoms": [
      "e_oled",
      "e_oled_screen"
     ],
     "spec": "1.3인치 OLED, I2C 4핀 (SH1106 계열)",
     "size": "약 35 × 33 mm",
     "qty": "1",
     "note": "잰 홀 거리, 고른 채널, 백스윙 각도를 보여 줍니다. VCC 를 아두이노 3.3V 에 이어 I2C 선을 3.3V 로 둡니다 (TF-Luna 와 같은 선을 씀).",
     "buyKeyword": "1.3인치 OLED I2C",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=1.3%20inch%20OLED%20I2C"
      }
     ]
    },
    {
     "id": "e_arm_switch",
     "stage": 12,
     "kind": "전자 부품",
     "name": "안전 스위치",
     "geoms": [
      "e_arm_switch"
     ],
     "spec": "빨간 덮개 달린 토글 스위치",
     "size": "덮개 약 18 × 26 mm",
     "qty": "1",
     "note": "덮개를 올리고 켜야 모터가 움직입니다. 켜짐 상태를 아두이노 D11 로 읽습니다. 모터 전원을 끊는 일은 비상정지가 맡습니다. LED 단자(12V용)는 쓰지 않아도 됩니다.",
     "buyKeyword": "커버 토글 스위치",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=toggle%20switch%20with%20cover"
      }
     ]
    },
    {
     "id": "e_buttons",
     "stage": 12,
     "kind": "전자 부품",
     "name": "채널 버튼 ▲▼",
     "geoms": [
      "e_button_up",
      "e_button_down"
     ],
     "spec": "16 mm 메탈 푸시 버튼 (모멘터리)",
     "size": "지름 16 mm",
     "qty": "2",
     "note": "보정표 채널(그린 빠르기·매트마다 하나)을 바꿉니다. A0·A1 에서 INPUT_PULLUP 으로 읽습니다.",
     "buyKeyword": "16mm 메탈 푸시 버튼",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=16mm%20metal%20push%20button"
      }
     ]
    },
    {
     "id": "e_wires_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "센서·조작부 배선",
     "geoms": [],
     "spec": "4심 케이블 (I2C), 점퍼선",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "TF-Luna 선은 지지대를 따라, 조작 상자 선은 기둥 뒷면을 따라 아두이노로 갑니다. I2C 선은 1 m 안쪽으로 짧게 합니다.",
     "buyKeyword": "4심 케이블",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=4%20core%20cable"
      }
     ]
    },
    {
     "id": "h_head",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "머리와 모자",
     "geoms": [
      "h_head",
      "h_eye_left",
      "h_eye_right",
      "h_nose",
      "h_ear_left",
      "h_ear_right",
      "h_cap",
      "h_cap_brim",
      "h_neck"
     ],
     "spec": "제작 제안: 스티로폼 공 + 골프 모자",
     "size": "머리 약 160 × 190 × 210 mm (모델)",
     "qty": "1",
     "note": "거리 센서 지지대에 붙이므로 스윙에 영향이 없습니다. 왼쪽 볼에 붙은 거리 센서의 렌즈를 가리지 않게 합니다.",
     "buyKeyword": "스티로폼 공 200mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=styrofoam%20ball%20200mm"
      }
     ]
    },
    {
     "id": "h_chest",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "가슴과 어깨 커버",
     "geoms": [
      "h_chest",
      "h_shoulder_left",
      "h_shoulder_right"
     ],
     "spec": "제작 제안: EVA 폼을 깎아 만들고 티셔츠를 입힘",
     "size": "가슴 약 350 × 240 × 360 mm (모델)",
     "qty": "1",
     "note": "어깨 바에 붙어 함께 흔들립니다. 무게가 더해지면 스윙 속도와 거리가 바뀌므로 최대한 가볍게 만들고, 단 무게를 재서 모델에 반영하세요. 각도판·걸쇠를 가리지 않게 뒤를 터 둡니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_arm",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "팔 커버",
     "geoms": [
      "h_upper_arm_left",
      "h_upper_arm_right",
      "h_elbow_left",
      "h_elbow_right",
      "h_forearm_left",
      "h_forearm_right"
     ],
     "spec": "제작 제안: 폼 튜브(배관 보온재)를 팔 링크에 씌움",
     "size": "굵기 약 70~85 mm (모델)",
     "qty": "2",
     "note": "팔 링크와 함께 흔들립니다. 가슴 커버와 같은 이유로 가벼운 재료를 쓰세요.",
     "buyKeyword": "배관 보온재 폼 튜브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=foam%20pipe%20insulation"
      }
     ]
    },
    {
     "id": "h_hand",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "손 (장갑)",
     "geoms": [
      "h_hand_left",
      "h_hand_right"
     ],
     "spec": "제작 제안: 골프 장갑에 솜을 채워 클램프에 씌움",
     "size": "약 85 × 90 × 110 mm (모델)",
     "qty": "2",
     "note": "클램프 조임 볼트를 가리지 않게 만들어 퍼터를 바꾸기 쉽게 합니다.",
     "buyKeyword": "골프 장갑",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20glove"
      }
     ]
    },
    {
     "id": "h_body",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "배와 골반",
     "geoms": [
      "h_belly",
      "h_pelvis"
     ],
     "spec": "제작 제안: 폼 블록 + 셔츠·바지",
     "size": "골반 약 320 × 210 × 210 mm (모델)",
     "qty": "1",
     "note": "기둥에 고정합니다. 기둥 뒷면의 제어 보드에 손이 닿도록 뒤쪽을 여닫게 만듭니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_leg",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "다리",
     "geoms": [
      "h_thigh_left",
      "h_thigh_right",
      "h_knee_left",
      "h_knee_right",
      "h_shin_left",
      "h_shin_right"
     ],
     "spec": "제작 제안: 폼 튜브나 마네킹 다리 + 바지",
     "size": "허벅지 굵기 약 130 mm (모델)",
     "qty": "2",
     "note": "가새와 겹치는 자리는 홈을 파서 끼웁니다. 고정부라 스윙에 영향이 없습니다.",
     "buyKeyword": "마네킹 다리",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=mannequin%20legs"
      }
     ]
    },
    {
     "id": "h_shoe",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "신발",
     "geoms": [
      "h_shoe_left",
      "h_shoe_right"
     ],
     "spec": "제작 제안: 실제 골프화",
     "size": "약 110 × 260 mm (모델)",
     "qty": "2",
     "note": "베이스에 나사로 고정합니다. 전원 공급기와 비상정지 상자를 가리지 않게 놓습니다.",
     "buyKeyword": "골프화",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20shoes"
      }
     ]
    }
   ],
   "geomPart": {
    "base": "base",
    "ballast_left": "ballast",
    "ballast_right": "ballast",
    "column": "column",
    "brace_left": "brace_side",
    "brace_right": "brace_side",
    "brace_rear": "brace_rear",
    "tilt_cheek_left": "tilt_cheek",
    "tilt_cheek_right": "tilt_cheek",
    "tilt_bolt": "tilt_bolt",
    "tilt_slot_left_0": "tilt_slot",
    "tilt_slot_left_1": "tilt_slot",
    "tilt_slot_left_2": "tilt_slot",
    "tilt_slot_left_3": "tilt_slot",
    "tilt_slot_right_0": "tilt_slot",
    "tilt_slot_right_1": "tilt_slot",
    "tilt_slot_right_2": "tilt_slot",
    "tilt_slot_right_3": "tilt_slot",
    "shelf": "shelf",
    "tilt_block": "tilt_block",
    "bearing_front": "bearing",
    "bearing_rear": "bearing",
    "tilt_knob_left": "tilt_knob",
    "tilt_knob_right": "tilt_knob",
    "axle": "axle",
    "collar_front": "collar",
    "collar_rear": "collar",
    "flange": "flange",
    "shoulder_bar": "shoulder_bar",
    "axle_pulley": "axle_pulley",
    "arm_left": "arm",
    "arm_right": "arm",
    "crossbar": "crossbar",
    "grip_clamp": "grip_clamp",
    "putter_grip": "putter",
    "putter_shaft": "putter",
    "putter_head": "putter",
    "ball": "ball",
    "ball_stripe": "ball",
    "target": "target",
    "target_line": "target",
    "t_angle_plate": "t_angle",
    "t_catch_pin": "t_catch_pin",
    "t_latch": "t_latch",
    "t_latch_pin": "t_latch",
    "e_servo": "e_servo",
    "t_servo_link": "t_servo_link",
    "motor_plate": "motor_plate",
    "motor": "motor",
    "coupling": "coupling",
    "encoder": "encoder",
    "encoder_shaft": "encoder",
    "encoder_pulley": "encoder_pulley",
    "encoder_belt_0": "encoder_belt",
    "encoder_belt_1": "encoder_belt",
    "encoder_bracket": "encoder_bracket",
    "encoder_bracket_leg_left": "encoder_bracket",
    "encoder_bracket_leg_right": "encoder_bracket",
    "e_powerbank": "e_powerbank",
    "e_pd_trigger": "e_pd_trigger",
    "e_fuse": "e_fuse",
    "e_buck": "e_buck",
    "e_estop_box": "e_estop",
    "e_estop_button": "e_estop",
    "e_wire_power_0": "e_wires_power",
    "e_wire_power_1": "e_wires_power",
    "e_wire_power_2": "e_wires_power",
    "e_wire_estop_0": "e_wires_power",
    "e_wire_motor_0": "e_wires_power",
    "e_wire_motor_1": "e_wires_power",
    "e_boost": "e_boost",
    "e_capacitor": "e_capacitor",
    "e_driver": "e_driver",
    "e_arduino": "e_arduino",
    "e_ir_sensor": "e_ir_sensor",
    "e_home_sensor": "e_home_sensor",
    "e_wire_ir_0": "e_wires_signal",
    "e_wire_ir_1": "e_wires_signal",
    "e_wire_ir_2": "e_wires_signal",
    "e_wire_ir_3": "e_wires_signal",
    "e_wire_servo_0": "e_wires_signal",
    "e_wire_servo_1": "e_wires_signal",
    "e_wire_servo_2": "e_wires_signal",
    "e_wire_encoder_0": "e_wires_signal",
    "e_wire_encoder_1": "e_wires_signal",
    "e_lidar": "e_lidar",
    "e_lidar_lens_0": "e_lidar",
    "e_lidar_lens_1": "e_lidar",
    "e_lidar_post": "e_lidar_post",
    "e_lidar_bracket": "e_lidar_post",
    "e_panel_box": "e_panel",
    "e_oled": "e_oled",
    "e_oled_screen": "e_oled",
    "e_arm_switch": "e_arm_switch",
    "e_button_up": "e_buttons",
    "e_button_down": "e_buttons",
    "e_wire_lidar_0": "e_wires_lidar",
    "e_wire_lidar_1": "e_wires_lidar",
    "e_wire_lidar_2": "e_wires_lidar",
    "e_wire_lidar_3": "e_wires_lidar",
    "e_wire_panel_0": "e_wires_lidar",
    "e_wire_panel_1": "e_wires_lidar",
    "e_wire_panel_2": "e_wires_lidar",
    "h_head": "h_head",
    "h_eye_left": "h_head",
    "h_eye_right": "h_head",
    "h_nose": "h_head",
    "h_ear_left": "h_head",
    "h_ear_right": "h_head",
    "h_cap": "h_head",
    "h_cap_brim": "h_head",
    "h_neck": "h_head",
    "h_chest": "h_chest",
    "h_shoulder_left": "h_chest",
    "h_shoulder_right": "h_chest",
    "h_upper_arm_left": "h_arm",
    "h_upper_arm_right": "h_arm",
    "h_elbow_left": "h_arm",
    "h_elbow_right": "h_arm",
    "h_forearm_left": "h_arm",
    "h_forearm_right": "h_arm",
    "h_hand_left": "h_hand",
    "h_hand_right": "h_hand",
    "h_belly": "h_body",
    "h_pelvis": "h_body",
    "h_thigh_left": "h_leg",
    "h_thigh_right": "h_leg",
    "h_knee_left": "h_leg",
    "h_knee_right": "h_leg",
    "h_shin_left": "h_leg",
    "h_shin_right": "h_leg",
    "h_shoe_left": "h_shoe",
    "h_shoe_right": "h_shoe"
   },
   "hw": {
    "rows": [
     {
      "name": "모터뱅크 NEMA 23 스텝모터 2.75 N·m",
      "item": "56각 112mm 28Kgf.cm 바이폴라 스텝모터 NK2342S28 2상 1.8도",
      "qty": 1,
      "price": 90530,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=14262331",
      "parts": [
       "motor"
      ],
      "approx": false,
      "note": "재고 99개, 정격 전류·축 지름 확인"
     },
     {
      "name": "DM860H 스텝모터 드라이버",
      "item": "렉스봇 DM860H 스텝 모터드라이버 7.2A",
      "qty": 1,
      "price": 12650,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=16095900",
      "parts": [
       "e_driver"
      ],
      "approx": false,
      "note": "재고 15개, 입력 전압 확인"
     },
     {
      "name": "디스크 커플링 (모터 축)↔8 mm",
      "item": "무백래시 디스크 커플링 (모터 축 지름 확인) 8mm",
      "qty": 1,
      "price": 12000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EB%94%94%EC%8A%A4%ED%81%AC%20%EC%BB%A4%ED%94%8C%EB%A7%81%208mm%208mm",
      "parts": [
       "coupling"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 구동 풀리 GT2 20T 8 mm",
      "item": "GT2 풀리 20T 구멍 8mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm",
      "parts": [
       "axle_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 풀리 GT2 20T 6 mm",
      "item": "GT2 풀리 20T 구멍 6mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm",
      "parts": [
       "encoder_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 벨트 GT2 158 mm",
      "item": "GT2 폐쇄형 벨트 158mm 6mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm",
      "parts": [
       "encoder_belt"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "축 엔코더",
      "item": "증분형 광전 로터리 엔코더 400P/R [SEN0230]",
      "qty": 1,
      "price": 38610,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P008178822",
      "parts": [
       "encoder"
      ],
      "approx": false,
      "note": "600P/R 대신 400P/R. 디바이스마트 ENAB400-C 는 69,300원"
     },
     {
      "name": "승압 컨버터 20→36V",
      "item": "승압형 150W DC-DC 가변 컨버터 [SZH-PWSD-029]",
      "qty": 1,
      "price": 2640,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1321248",
      "parts": [
       "e_boost"
      ],
      "approx": false,
      "note": "디바이스마트 품절, 입고 확인 (대신 1200W 부스트 9,900원)"
     },
     {
      "name": "전해 콘덴서 1000 µF 63V",
      "item": "전해 콘덴서 1000uF 63V",
      "qty": 1,
      "price": 1000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%2063V",
      "parts": [
       "e_capacitor"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "필로우 블록 베어링 KP08",
      "item": "베어링 블록 KP08",
      "qty": 2,
      "price": 4000,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P006190918",
      "parts": [
       "bearing"
      ],
      "approx": true,
      "note": "가격 미표시(견적 요청)"
     },
     {
      "name": "회전축 8 mm",
      "item": "8mm D컷 샤프트 D8 (길이 확인)",
      "qty": 1,
      "price": 9900,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16886324",
      "parts": [
       "axle"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "샤프트 칼라 8 mm",
      "item": "셋스크루형 샤프트 칼라",
      "qty": 2,
      "price": 2500,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm",
      "parts": [
       "collar"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "플랜지 커플링 8 mm",
      "item": "모터 플랜지커플링 MFC 내경 3~12파이 (8파이 선택)",
      "qty": 1,
      "price": 5500,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P017191063",
      "parts": [
       "flange"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 힌지 볼트 M10×130",
      "item": "고장력 육각 볼트 M10 130mm",
      "qty": 1,
      "price": 1310,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=18056644",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M10 너트",
      "item": "육각너트(스틸) M10 (판매 단위 확인)",
      "qty": 2,
      "price": 44,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16625357",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 고정 손잡이 볼트 M6",
      "item": "오각 노브볼트 M6x30",
      "qty": 2,
      "price": 660,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=10911392",
      "parts": [
       "tilt_knob"
      ],
      "approx": false,
      "note": "받침판 인서트 너트 깊이에 맞춰 길이 선택"
     },
     {
      "name": "M6 볼트 (걸림 핀·클램프)",
      "item": "철육각볼트 M6 (길이 선택)",
      "qty": 4,
      "price": 55,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=41151",
      "parts": [
       "t_catch_pin"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M6 나비너트 (그립 클램프)",
      "item": "나비 너트 - M6",
      "qty": 4,
      "price": 44,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1330965",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "걸쇠 복귀 스프링",
      "item": "인장 코일 스프링 8505",
      "qty": 1,
      "price": 1980,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15296403",
      "parts": [],
      "approx": false,
      "note": "치수 확인 (약하면 엘레파츠 1.5Ø/14Ø/60mm)"
     },
     {
      "name": "걸쇠 서보 MG996R",
      "item": "MG996R 호환 서보모터 180도 [VLT-MT056]",
      "qty": 1,
      "price": 7260,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961062",
      "parts": [
       "e_servo"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "보조배터리 PD 100W",
      "item": "Coms PD PPS 100W 보조배터리 20000mAh [UB459]",
      "qty": 1,
      "price": 80080,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15815126",
      "parts": [
       "e_powerbank"
      ],
      "approx": false,
      "note": "20V 출력 확인. 더 싸게: 아이씨뱅큐 엑티몬 PD65W 49,940원"
     },
     {
      "name": "PD 트리거 보드 20V",
      "item": "USB C PD 트리거 모듈 20V [HPRO-0010]",
      "qty": 1,
      "price": 3520,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=14993956",
      "parts": [
       "e_pd_trigger"
      ],
      "approx": false,
      "note": "디바이스마트 품절, 입고 확인"
     },
     {
      "name": "퓨즈와 퓨즈 홀더",
      "item": "자동차 블레이드 퓨즈 홀더 + 10A 퓨즈",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94",
      "parts": [
       "e_fuse"
      ],
      "approx": true,
      "note": "디바이스마트 품절"
     },
     {
      "name": "강압 컨버터 5V",
      "item": "XL4015 강하형 DC-DC 5A 가변 [SZH-PWSD-009]",
      "qty": 1,
      "price": 1650,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1321141",
      "parts": [
       "e_buck"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "비상정지 스위치 (2NC, 보호커버)",
      "item": "(PP-B275) 보호커버박스 일체형 비상정지스위치 (2B)",
      "qty": 1,
      "price": 36960,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019041521",
      "parts": [
       "e_estop"
      ],
      "approx": false,
      "note": "반품 불가 상품, 디바이스마트 품절"
     },
     {
      "name": "USB-C PD 100W 케이블",
      "item": "Coms USB 3.1 Type C PD 케이블 1M 100W 5A E-Marker [IF793]",
      "qty": 1,
      "price": 6050,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15816280",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "전원 전선 18AWG",
      "item": "UL2468 18AWG 2색 전원 케이블 키트 6M",
      "qty": 1,
      "price": 17600,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=12521271",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "아두이노 우노 R3",
      "item": "아두이노 우노 R3 호환 보드 (케이블 포함)",
      "qty": 1,
      "price": 14850,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007320613",
      "parts": [
       "e_arduino"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "적외선 공 감지 센서",
      "item": "(PP-A144) TCRT5000 모듈",
      "qty": 1,
      "price": 792,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019040557",
      "parts": [
       "e_ir_sensor"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "원점 센서 (포토 인터럽터)",
      "item": "포토 인터럽터 모듈 KY-010 [VLT-LCM019]",
      "qty": 1,
      "price": 1210,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15959474",
      "parts": [
       "e_home_sensor"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "엔코더 실드 케이블 4심",
      "item": "카나레 L-4E6S 1미터",
      "qty": 2,
      "price": 2860,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016613573",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 없음"
     },
     {
      "name": "점퍼선",
      "item": "점퍼 케이블 40pcs 20cm M/F",
      "qty": 1,
      "price": 3080,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007324313",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "케이블 타이",
      "item": "재사용 케이블타이 150mm (10개)",
      "qty": 2,
      "price": 209,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=12740846",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "거리 센서 TF-Luna",
      "item": "TF Luna I2C",
      "qty": 1,
      "price": 41836,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P013974134",
      "parts": [
       "e_lidar"
      ],
      "approx": false,
      "note": "디바이스마트는 176,000원 (구매대행)"
     },
     {
      "name": "안전 스위치 (커버 토글)",
      "item": "Illuminated Toggle Switch with Cover - Red [ada-3218]",
      "qty": 1,
      "price": 7920,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15819640",
      "parts": [
       "e_arm_switch"
      ],
      "approx": false,
      "note": "LED 12V용"
     },
     {
      "name": "채널 버튼 ▲▼",
      "item": "LED 메탈 푸쉬 스위치 링(파랑) [HX16-A3]",
      "qty": 2,
      "price": 4400,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1325031",
      "parts": [
       "e_buttons"
      ],
      "approx": false,
      "note": "모멘터리·5V LED 옵션 확인"
     },
     {
      "name": "각도 표시 OLED 1.3인치",
      "item": "아두이노 1.3인치 OLED 4핀 I2C 모듈 (WHITE) [VLT-OL002]",
      "qty": 1,
      "price": 9460,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961063",
      "parts": [
       "e_oled"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "조작 상자",
      "item": "Coms 하이박스 100x100x70 IP65",
      "qty": 1,
      "price": 2420,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016383262",
      "parts": [
       "e_panel"
      ],
      "approx": false,
      "note": "디바이스마트 하이박스는 재고 1개"
     }
    ],
    "total": 452550,
    "skip": {}
   }
  },
  "nema34": {
   "stages": [
    {
     "n": 1,
     "title": "베이스와 밸러스트",
     "goal": "로봇이 올라설 평평하고 무거운 바닥을 만듭니다.",
     "steps": [
      "합판 18T 를 700 × 630 mm 로 재단합니다.",
      "바닥에 수평 조절 발을 달거나 수평인 자리를 고릅니다.",
      "뒤쪽 좌우에 밸러스트(추·모래주머니)를 고정합니다."
     ],
     "check": [
      "수평계로 앞뒤·좌우 수평 확인",
      "손으로 밀어도 바닥판이 미끄러지지 않는지"
     ],
     "extras": [
      {
       "name": "수평 조절 발 (선택)",
       "buyKeyword": "수평조절발 M8",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=leveling%20feet%20M8"
        }
       ]
      }
     ]
    },
    {
     "n": 2,
     "title": "기둥과 가새",
     "goal": "회전축을 받칠 기둥을 세우고 세 방향에서 버팁니다.",
     "steps": [
      "구조목 2×4 두 장을 본드와 나사로 겹쳐 길이 약 1,150 mm 기둥을 만듭니다.",
      "기둥을 베이스 뒤쪽 가운데에 세웁니다.",
      "좌우 가새 2개(약 590 mm)와 뒤 가새 1개(약 585 mm)로 기둥을 버팁니다."
     ],
     "check": [
      "기둥이 앞뒤·좌우로 수직인지 (수평계·다림추)",
      "기둥 꼭대기를 좌우로 밀었을 때 흔들림이 거의 없는지"
     ],
     "extras": [
      {
       "name": "목공 본드",
       "buyKeyword": "목공용 본드",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        }
       ]
      },
      {
       "name": "목재용 나사",
       "buyKeyword": "목재용 피스 75mm",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        }
       ]
      }
     ]
    },
    {
     "n": 3,
     "title": "틸트 브래킷",
     "goal": "축 유닛을 0~20도 기울일 수 있는 힌지를 만듭니다.",
     "steps": [
      "합판 12T 140 × 140 mm 측판 두 장을 겹쳐 놓고, M10 힌지 구멍과 원호 긴 구멍(힌지 구멍 중심에서 반지름 50 mm, 폭 7 mm, 0~20°)을 한 번에 뚫습니다.",
      "측판 두 장을 기둥 꼭대기 양옆에 붙입니다.",
      "M10 볼트를 끼웁니다 (아직 조이지 않음)."
     ],
     "check": [
      "볼트 중심 높이: 틸트 0도 모델 기준 지면에서 약 1,179 mm",
      "볼트가 좌우(스윙 방향)와 나란한지",
      "두 측판의 원호 구멍이 겹쳐 보았을 때 어긋나지 않는지"
     ],
     "extras": [
      {
       "name": "디지털 각도계 (틸트 맞춤)",
       "buyKeyword": "디지털 각도계 자석",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=digital%20angle%20gauge%20magnetic"
        }
       ]
      }
     ]
    },
    {
     "n": 4,
     "title": "축 유닛 (받침판과 베어링)",
     "goal": "회전축이 정확히 일직선으로 돌 자리를 만들고, 틸트 각도를 고정합니다.",
     "steps": [
      "받침판(89 × 230 mm) 아래에 틸트 블록을 붙이고 M10 볼트에 겁니다.",
      "KP08 베어링 두 개를 140 mm 간격으로 받침판 위에 올립니다.",
      "8 mm 봉을 두 베어링에 끼운 채로 베어링 나사를 조입니다 (정렬 맞춤).",
      "받침판 양옆(힌지 볼트에서 뒤로 40 mm, 위로 31 mm)에 M6 인서트 너트를 박고, 측판의 원호 구멍으로 손잡이 볼트를 끼웁니다.",
      "디지털 각도계를 받침판 위에 올려 0·10·20° 중 하나로 맞추고 손잡이 볼트를 조입니다."
     ],
     "check": [
      "봉을 손가락으로 돌렸을 때 걸림 없이 도는지",
      "틸트 0도에서 받침판이 수평인지",
      "손잡이 볼트를 조인 뒤 받침판 뒤를 눌러도 각도가 바뀌지 않는지"
     ],
     "extras": [
      {
       "name": "M6 인서트 너트 (나무용)",
       "buyKeyword": "M6 인서트 너트 목재용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20threaded%20insert%20wood"
        }
       ]
      }
     ]
    },
    {
     "n": 5,
     "title": "회전축과 어깨 바",
     "goal": "유일한 관절인 회전축에 어깨 바를 답니다.",
     "steps": [
      "8 mm 연마봉(약 280 mm)의 플랜지·풀리·커플링 자리에 줄로 D컷(평면, 깊이 약 0.5 mm)을 냅니다.",
      "앞 칼라, GT2 풀리, 뒤 칼라를 차례로 끼우며 회전축을 두 베어링에 넣고, 칼라로 앞뒤 움직임을 없앱니다.",
      "플랜지 커플링을 어깨 바(30 × 40 × 400 mm) 가운데에 나사로 고정합니다.",
      "플랜지를 회전축 앞쪽 끝 D컷에 맞춰 고정합니다."
     ],
     "check": [
      "회전축 높이: 틸트 0도에서 지면에서 약 1,234 mm",
      "어깨 바를 손으로 돌렸을 때 부드럽게 도는지",
      "칼라를 조인 뒤 축이 앞뒤로 밀리지 않는지",
      "셋스크루가 모두 D컷 평면에 닿아 있는지 (둥근 면에 조이면 큰 토크에 미끄러짐)"
     ],
     "extras": [
      {
       "name": "평줄 (D컷 가공)",
       "buyKeyword": "평줄 철공용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        }
       ]
      },
      {
       "name": "나사 고정제 (중강도)",
       "buyKeyword": "나사 고정제 록타이트 243",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        }
       ]
      }
     ]
    },
    {
     "n": 6,
     "title": "팔 삼각형과 그립 클램프",
     "goal": "어깨·두 팔·손이 하나의 단단한 삼각형이 되게 합니다.",
     "steps": [
      "팔 링크 두 개(20 × 30 × 약 580 mm)를 어깨 바에 M6 볼트로 답니다 (볼트 간격 320 mm).",
      "두 팔 아래 끝을 그립 클램프에 모아 고정합니다.",
      "두 팔 중간에 가로 보강대(200 mm)를 붙입니다. 이음부는 본드 + M6 볼트 4세트."
     ],
     "check": [
      "회전축에서 클램프 중심까지 540 mm",
      "클램프가 회전축 바로 아래에 오는지 (좌우 대칭이어야 정지 자세가 0도)",
      "삼각형을 비틀어도 이음부가 놀지 않는지"
     ],
     "extras": [
      {
       "name": "M6 볼트·와셔·너트 4세트",
       "buyKeyword": "M6 볼트 너트 와셔 세트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%20nut%20washer%20set"
        }
       ]
      }
     ]
    },
    {
     "n": 7,
     "title": "퍼터 장착과 진자 시험",
     "goal": "퍼터를 물리고, 손으로 들었다 놓아 진자 퍼팅을 시험합니다.",
     "steps": [
      "34인치 퍼터 그립을 고무 시트와 함께 클램프에 물리고 M6 볼트 + 나비너트로 조입니다.",
      "라이각 70도로 헤드가 바닥과 나란하고, 헤드 바닥과 지면 사이가 5 mm 가 되게 맞춥니다.",
      "3 m 지점에 홀 표시를 하고, 퍼터를 20도 들어 올렸다가 놓아 공을 칩니다."
     ],
     "check": [
      "놓으면 저절로 0도로 돌아와 멈추는지",
      "스윙 중 헤드가 바닥에 닿지 않는지",
      "20도에서 공이 굴러간 거리 (시뮬레이션: 스팀프 10 그린에서 약 2.6 m)"
     ],
     "extras": [
      {
       "name": "M6 나비너트",
       "buyKeyword": "M6 나비너트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20wing%20nut"
        }
       ]
      },
      {
       "name": "고무 시트 2T",
       "buyKeyword": "고무판 2T",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        }
       ]
      }
     ]
    },
    {
     "n": 8,
     "title": "백스윙 걸쇠와 서보",
     "goal": "진자를 백스윙 각도에 걸어 두었다가, 서보가 걸쇠를 열면 중력으로 칩니다.",
     "steps": [
      "각도판을 받침판 앞쪽에 세우고, 어깨 바 오른쪽 끝(축에서 170 mm)에 걸림 핀을 답니다.",
      "걸쇠를 원하는 각도 구멍(예: 20°)에 꽂습니다. 진자를 들어 올리면 핀이 걸쇠에 걸려 멈춥니다.",
      "걸쇠 옆 각도판 뒤쪽에 서보를 달고, 서보 혼과 걸쇠를 연결 막대로 잇습니다.",
      "아직 전원 없이 시험합니다: 진자를 걸어 두고, 서보 혼을 손으로 돌려 걸쇠를 열어 공을 칩니다."
     ],
     "check": [
      "진자를 들면 걸쇠가 소리 나게 확실히 걸리는지",
      "서보 혼을 조금만 돌려도 걸쇠가 열리는지 (서보 힘보다 훨씬 작은 힘)",
      "걸쇠가 열린 뒤 핀이 걸리지 않고 지나가는지",
      "열린 걸쇠가 스프링으로 다시 닫히는지"
     ],
     "extras": [
      {
       "name": "걸쇠 복귀 스프링",
       "buyKeyword": "압축 스프링 소형",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=small%20compression%20spring"
        }
       ]
      },
      {
       "name": "서보 브래킷",
       "buyKeyword": "MG996R 서보 브래킷",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo%20bracket"
        }
       ]
      }
     ]
    },
    {
     "n": 9,
     "title": "모터와 엔코더 (직결) — NEMA 34",
     "goal": "모터를 회전축에 직결하고, 회전축 위에 엔코더를 따로 달아 진자 각도를 잽니다.",
     "steps": [
      "받침판 뒤 끝에 모터 고정판(합판 18T 120 × 120 mm)을 세우고 모터 돌출부 구멍을 회전축과 일직선으로 냅니다.",
      "NEMA 34 모터를 고정하고 14↔8 mm 커플링으로 회전축과 잇습니다. 두 축 끝이 커플링 안에서 2~3 mm 떨어지게 합니다.",
      "두 베어링 사이 받침판에 엔코더 지지대를 세우고, 회전축 위 59 mm 에 600P/R 엔코더를 답니다.",
      "5단계에서 끼워 둔 회전축 GT2 풀리와 엔코더 풀리를 GT2 벨트(폭 6 mm, 둘레 약 158 mm)로 잇고 지지대의 긴 구멍으로 장력을 맞춥니다.",
      "모터가 무거우므로 받침판 뒤쪽 아래에 각재를 덧대고, 틸트 손잡이 볼트를 단단히 조입니다."
     ],
     "check": [
      "35° 까지 들어 올려 1초 이상 버티는지 (회전축 약 4.7 N·m)",
      "모터 힘을 푼 상태(ENA 끔)에서 손으로 돌렸을 때 저항이 작은지. 크면 중력 릴리스가 약해지므로 전자 클러치를 검토 (문서 02)",
      "커플링의 축심이 어긋나 덜컹거리지 않는지",
      "진자를 1° 움직이면 엔코더가 약 6.7 카운트(4체배) 바뀌는지"
     ],
     "extras": [
      {
       "name": "M6 볼트·와셔 (NEMA 34 고정)",
       "buyKeyword": "M6 20mm 육각볼트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%2020mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%2020mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%2020mm%20hex%20bolt"
        }
       ]
      }
     ]
    },
    {
     "n": 10,
     "title": "전원과 비상정지 (보조배터리)",
     "goal": "보조배터리의 PD 20V 를 승압해 모터 드라이버에, 강압해 제어 장치에 주고, 언제든 모터를 끊을 수 있게 합니다.",
     "steps": [
      "보조배터리, PD 트리거 보드, 퓨즈, 승압·강압 컨버터를 베이스 앞쪽 왼편에, 비상정지 상자를 앞쪽 오른편에 고정합니다.",
      "PD 트리거를 20V 로 맞추고, 테스터로 20V 가 나오는지 먼저 확인합니다.",
      "승압 컨버터에 20V 를 넣고 출력을 48V 로 맞춥니다. 드라이버를 연결하기 전에 테스터로 확인합니다.",
      "모터 드라이버를 기둥 뒷면에 붙이고 모터 선 4가닥(A+ A− B+ B−)과 모터 엔코더 선을 연결합니다.",
      "배선도대로 20V → 퓨즈 → 비상정지 접점1 → 승압 컨버터(48V) → 드라이버 V+ 로 잇고, 드라이버 입력에 1000 µF 100V 콘덴서를 극성에 맞게 답니다.",
      "강압 컨버터 출력을 5.1V 로 맞춘 뒤 아두이노·서보 전원으로 씁니다."
     ],
     "check": [
      "전원을 넣기 전에 테스터로 20V·48V·5V 극성과 단락 확인",
      "비상정지를 누르면 드라이버 전원이 꺼지는지",
      "대기 상태로 몇 분 두어도 보조배터리가 저절로 꺼지지 않는지",
      "모터를 갑자기 움직여도 아두이노가 리셋되지 않는지",
      "시험 중에는 보조배터리를 충전하면서 쓰지 않기 (충전 전환 순간 출력이 끊길 수 있음)",
      "배선이 흔들리는 진자·퍼터에 닿지 않는지",
      "NEMA 34 는 전류가 커서 65 W 보조배터리가 꺼질 수 있습니다. 100 W 급 보조배터리나 콘센트 전원(SMPS 48V)을 쓰세요."
     ],
     "extras": [
      {
       "name": "USB-C 케이블 (PD 100W, e-marker)",
       "buyKeyword": "USB C 케이블 100W",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20cable%20100W"
        }
       ]
      },
      {
       "name": "케이블 타이",
       "buyKeyword": "케이블 타이",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        }
       ]
      },
      {
       "name": "콘센트 전원으로 쓸 때: SMPS 48V",
       "buyKeyword": "SMPS 48V",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=SMPS%2048V"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=SMPS%2048V"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=SMPS%2048V"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=SMPS%2048V"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=48V%20power%20supply"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도: 보조배터리, PD 트리거, 퓨즈, 비상정지, 승압 컨버터, 폐루프 드라이버, 모터, 강압 컨버터, 아두이노, 엔코더, 적외선 센서, 원점 센서, 서보"
     }
    },
    {
     "n": 11,
     "title": "아두이노와 센서",
     "goal": "아두이노가 공을 감지하고, 걸쇠를 열고, 모터와 센서를 다루게 합니다.",
     "steps": [
      "아두이노를 기둥 뒷면 드라이버 위에 붙입니다.",
      "적외선 센서를 공 자리 바로 아래 매트에 묻고(투명 아크릴 창), 원점 센서를 각도판 0° 자리에 답니다.",
      "아래 핀 배치표대로 연결합니다. 엔코더 A·B 는 풀업이 필요합니다 (내부 풀업, 노이즈가 있으면 4.7 kΩ 외부 풀업).",
      "적외선 센서의 감도 나사를 돌려, 공을 올리면 켜지고 공을 치우면 꺼지게 맞춥니다.",
      "동작 순서: ① 전원을 켜면 원점 센서로 0° 를 찾음 → ② 모터로 진자를 들어 걸쇠에 걸고 모터 힘을 풂(ENA) → ③ 적외선 센서가 공을 1.5초 동안 계속 감지 → ④ 서보로 걸쇠를 열어 중력으로 퍼팅 → ⑤ 서보 복귀, 다음 공을 기다림"
     ],
     "check": [
      "공을 놓고 1.5초 뒤에 퍼팅하는지, 그 전에 공을 치우면 취소되는지",
      "손을 센서 위로 스치기만 해서는 퍼팅하지 않는지",
      "원점 찾기: 전원을 켜면 진자가 천천히 움직여 원점 센서에서 0° 를 잡는지",
      "비상정지를 누르면 D9 가 HIGH 가 되고 펄스와 서보가 멈추는지",
      "엔코더 각도와 각도기로 잰 각도 차이가 0.5° 이내인지"
     ],
     "extras": [
      {
       "name": "점퍼선",
       "buyKeyword": "점퍼선 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=dupont%20jumper%20wire"
        }
       ]
      },
      {
       "name": "4.7kΩ 저항",
       "buyKeyword": "저항 4.7K",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=4.7k%20resistor"
        }
       ]
      },
      {
       "name": "투명 아크릴 판 2T (센서 창)",
       "buyKeyword": "아크릴판 2T 투명",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        }
       ]
      },
      {
       "name": "나사 단자 실드 (선택)",
       "buyKeyword": "아두이노 우노 터미널 실드",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=arduino%20uno%20screw%20terminal%20shield"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도"
     },
     "table": {
      "head": [
       "아두이노 핀",
       "연결",
       "설정과 쓰임"
      ],
      "rows": [
       [
        "D2",
        "축 엔코더 A (초록)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D3",
        "축 엔코더 B (흰색)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D4",
        "적외선 공 감지 센서 DO",
        "공이 있으면 LOW, 1.5초 연속이면 퍼팅"
       ],
       [
        "D5",
        "드라이버 PUL+",
        "스텝 펄스 출력"
       ],
       [
        "D6",
        "드라이버 DIR+",
        "방향 출력"
       ],
       [
        "D7",
        "드라이버 ENA+",
        "모터 힘 풀기 (걸쇠가 잡은 뒤, 중력 릴리스)"
       ],
       [
        "D8",
        "원점 센서 OUT",
        "스윙 0° 감지"
       ],
       [
        "D9",
        "비상정지 접점2 (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 HIGH → 즉시 정지"
       ],
       [
        "D10",
        "걸쇠 서보 SIG",
        "서보 제어 (걸쇠 열기·닫기)"
       ],
       [
        "D11",
        "안전 스위치 (다른 쪽은 GND)",
        "INPUT_PULLUP, 켜면 LOW → 모터 동작 허용"
       ],
       [
        "A0",
        "채널 버튼 ▲ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A1",
        "채널 버튼 ▼ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A4 (SDA)",
        "TF-Luna 3번 핀 SDA, OLED SDA",
        "I2C 데이터 (TF-Luna 0x10, OLED 0x3C)"
       ],
       [
        "A5 (SCL)",
        "TF-Luna 4번 핀 SCL, OLED SCL",
        "I2C 클록"
       ],
       [
        "5V",
        "엔코더 VCC, 적외선 센서 VCC, 원점 센서 VCC, TF-Luna 1번 핀",
        "센서 전원 (서보는 강압 5V 에서 직접)"
       ],
       [
        "3.3V",
        "OLED VCC",
        "I2C 풀업을 3.3V 로 둠 (TF-Luna 통신 전압)"
       ],
       [
        "GND",
        "모든 센서·서보·스위치 GND, TF-Luna 2번·5번 핀, 드라이버 PUL−·DIR−·ENA−, 강압 컨버터 GND",
        "공통 접지 (TF-Luna 5번 핀 GND = I2C 모드)"
       ],
       [
        "5V 핀 / USB",
        "강압 컨버터 5V / 컴퓨터 USB",
        "평소 전원은 강압 5V, USB 는 프로그램을 올릴 때만"
       ]
      ]
     }
    },
    {
     "n": 12,
     "title": "거리 센서와 조작부 (자동 퍼팅)",
     "goal": "TF-Luna 로 홀까지 거리를 재고, 그 거리에 맞는 백스윙으로 스스로 퍼팅합니다. 조작 상자에서 안전 스위치를 켜고 채널을 고릅니다.",
     "steps": [
      "거리 센서 지지대를 틸트 측판에 붙이고, 끝 받침에 TF-Luna 를 머리 왼쪽(홀 쪽)에 렌즈가 홀을 수평으로 보게 답니다. 5번 핀(CFG)을 GND 에 이어 I2C 모드로 씁니다.",
      "조작 상자(100 × 100 × 70)를 베이스 뒤 오른쪽에 고정하고, 윗면에 OLED 창, 안전 스위치, 채널 버튼 ▲▼ 구멍을 냅니다. 상자 선은 기둥 뒷면을 따라 아두이노로 보냅니다.",
      "핀 배치표대로 잇습니다. TF-Luna 와 OLED 는 I2C(A4·A5)를 같이 쓰고, OLED 전원은 3.3V 입니다. 안전 스위치는 D11, 채널 버튼은 A0·A1 입니다.",
      "홀에 깃대나 흰 표적판을 세워 TF-Luna 가 그것까지의 거리를 재게 합니다. 센서와 공 자리의 앞뒤 차이(약 8 cm)는 프로그램에서 빼 줍니다.",
      "자동 퍼팅 순서: ① 안전 스위치를 켬 (꺼져 있으면 모터가 움직이지 않음) → ② TF-Luna 로 홀까지 거리를 잼 → ③ 고른 채널의 보정표에서 백스윙 각도를 골라 OLED 에 거리·채널·각도를 표시 → ④ 모터로 진자를 그 각도까지 들어 유지 → ⑤ 적외선 센서가 공을 1.5초 감지하면 모터 힘을 풀어 중력으로 치거나(중력 릴리스), 모터로 침(모터 구동)",
      "자동 퍼팅에서는 각도가 매번 바뀌므로 걸쇠를 젖혀 두고 모터로 유지합니다. 모터가 유지하는 동안 10~20 W 를 쓰므로 배터리 시간이 줄어듭니다."
     ],
     "check": [
      "TF-Luna 가 3 m 깃대까지 거리를 ±6 cm 안으로 재는지 (OLED 로 확인)",
      "안전 스위치를 끄면 모터가 움직이지 않는지",
      "▲▼ 로 채널이 바뀌고 OLED 에 표시되는지",
      "백스윙 10~35° 에서 각도별 거리를 재서 채널별 보정표를 만들었는지",
      "비상정지가 눌리면 진자가 멈춘 채 있는지",
      "보조배터리 한 번 충전으로 몇 시간 쓰는지 기록"
     ],
     "extras": [
      {
       "name": "홀 깃대 (거리 측정 표적)",
       "buyKeyword": "퍼팅 연습 깃대",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20green%20flag"
        }
       ]
      },
      {
       "name": "M3 볼트·스페이서 (센서·OLED 고정)",
       "buyKeyword": "M3 볼트 스페이서 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M3%20standoff%20kit"
        }
       ]
      },
      {
       "name": "케이블 글랜드 (조작 상자 선 구멍)",
       "buyKeyword": "케이블 글랜드 PG7",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=cable%20gland%20PG7"
        }
       ]
      }
     ]
    },
    {
     "n": 13,
     "title": "외형 커버 (완성)",
     "goal": "사람 모습의 커버를 씌워 완성합니다. 기능에는 필요 없는 선택 단계입니다.",
     "steps": [
      "머리·배·골반·다리·신발은 고정부(기둥, 베이스, 거리 센서 지지대)에 붙입니다.",
      "가슴·팔·손 커버는 흔들리는 부분에 붙으므로 가벼운 폼으로 만듭니다.",
      "배와 골반 커버는 뒤쪽을 여닫게 만들어 제어 보드와 배선에 손이 닿게 합니다.",
      "커버를 단 뒤 흔들리는 부분의 무게를 다시 재서 모델에 반영하고, 보정표를 다시 확인합니다."
     ],
     "check": [
      "커버가 스윙 중 기둥·가새·각도판·서보에 닿지 않는지",
      "커버를 단 뒤에도 정지 자세가 0도인지 (좌우 무게 균형)",
      "머리 커버가 거리 센서의 렌즈를 가리지 않는지"
     ],
     "extras": [
      {
       "name": "티셔츠·바지 (어린이 큰 치수 등)",
       "buyKeyword": "골프 티셔츠",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        }
       ]
      },
      {
       "name": "골프 모자",
       "buyKeyword": "골프 모자",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20cap"
        }
       ]
      }
     ]
    }
   ],
   "parts": [
    {
     "id": "base",
     "stage": 1,
     "kind": "나무 부재",
     "name": "베이스 판",
     "geoms": [
      "base"
     ],
     "spec": "합판 18T",
     "size": "700 × 630 mm",
     "qty": "1",
     "note": "로봇 전체가 올라서는 바닥판입니다. 앞쪽 끝은 공에서 약 90 mm 떨어집니다."
    },
    {
     "id": "ballast",
     "stage": 1,
     "kind": "기성 부품",
     "name": "밸러스트",
     "geoms": [
      "ballast_left",
      "ballast_right"
     ],
     "spec": "추 또는 모래주머니",
     "size": "약 160 × 140 × 60 mm",
     "qty": "2",
     "note": "베이스 뒤쪽 좌우에 놓아 스윙할 때 로봇이 흔들리거나 밀리지 않게 합니다.",
     "buyKeyword": "모래주머니 웨이트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=sandbag%20weight"
      }
     ]
    },
    {
     "id": "column",
     "stage": 2,
     "kind": "나무 부재",
     "name": "기둥",
     "geoms": [
      "column"
     ],
     "spec": "구조목 2×4 두 겹 (76 × 89)",
     "size": "길이 약 1,150 mm",
     "qty": "1조",
     "note": "회전축 유닛을 받치는 등뼈입니다. 두 장을 본드와 나사로 겹쳐 붙입니다."
    },
    {
     "id": "brace_side",
     "stage": 2,
     "kind": "나무 부재",
     "name": "좌우 가새",
     "geoms": [
      "brace_left",
      "brace_right"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 590 mm",
     "qty": "2",
     "note": "기둥 아래쪽을 좌우에서 버팁니다. 스윙 방향(좌우)으로 기둥이 흔들리는 것을 막는 가장 중요한 보강재입니다."
    },
    {
     "id": "brace_rear",
     "stage": 2,
     "kind": "나무 부재",
     "name": "뒤 가새",
     "geoms": [
      "brace_rear"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 585 mm",
     "qty": "1",
     "note": "기둥이 앞뒤로 기우는 것을 막습니다."
    },
    {
     "id": "tilt_cheek",
     "stage": 3,
     "kind": "나무 부재",
     "name": "틸트 측판",
     "geoms": [
      "tilt_cheek_left",
      "tilt_cheek_right"
     ],
     "spec": "합판 12T",
     "size": "140 × 140 mm",
     "qty": "2",
     "note": "기둥 꼭대기 양옆에 붙여 틸트 힌지 볼트를 받칩니다."
    },
    {
     "id": "tilt_bolt",
     "stage": 3,
     "kind": "기성 부품",
     "name": "틸트 힌지 볼트",
     "geoms": [
      "tilt_bolt"
     ],
     "spec": "M10 볼트·너트",
     "size": "길이 약 130 mm 이상",
     "qty": "1",
     "note": "측판 두 장을 관통하는 힌지입니다. 축 유닛이 이 볼트를 중심으로 0~20도 기울어집니다.",
     "buyKeyword": "M10 육각볼트 130mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M10%20hex%20bolt%20130mm"
      }
     ]
    },
    {
     "id": "tilt_slot",
     "stage": 3,
     "kind": "제작 부품",
     "name": "틸트 고정 원호 구멍",
     "geoms": [],
     "spec": "측판에 뚫는 원호 긴 구멍, 폭 7 mm",
     "size": "힌지 볼트 중심에서 반지름 약 50 mm, 0~20°",
     "qty": "2",
     "note": "두 측판을 겹쳐 한 번에 뚫습니다. 4단계의 손잡이 볼트가 이 구멍을 지나 받침판을 잡아, 스윙 반동에도 틸트 각도가 밀리지 않게 합니다."
    },
    {
     "id": "shelf",
     "stage": 4,
     "kind": "나무 부재",
     "name": "받침판",
     "geoms": [
      "shelf"
     ],
     "spec": "합판 18T",
     "size": "89 × 230 mm",
     "qty": "1",
     "note": "베어링 두 개와 모터를 한 판 위에 올려 축 정렬을 유지합니다."
    },
    {
     "id": "tilt_block",
     "stage": 4,
     "kind": "나무 부재",
     "name": "틸트 블록",
     "geoms": [
      "tilt_block"
     ],
     "spec": "각재",
     "size": "89 × 60 × 34 mm",
     "qty": "1",
     "note": "받침판 아래에 붙어 틸트 힌지 볼트에 걸립니다."
    },
    {
     "id": "bearing",
     "stage": 4,
     "kind": "기성 부품",
     "name": "필로우 블록 베어링",
     "geoms": [
      "bearing_front",
      "bearing_rear"
     ],
     "spec": "KP08 (축 지름 8 mm)",
     "size": "간격 140 mm",
     "qty": "2",
     "note": "회전축을 앞뒤 두 곳에서 받칩니다. 두 베어링 구멍이 일직선이어야 축이 걸림 없이 돕니다.",
     "buyKeyword": "KP08 필로우블록 베어링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=KP08%20pillow%20block%20bearing"
      }
     ]
    },
    {
     "id": "tilt_knob",
     "stage": 4,
     "kind": "기성 부품",
     "name": "틸트 고정 손잡이 볼트",
     "geoms": [
      "tilt_knob_left",
      "tilt_knob_right"
     ],
     "spec": "M6 손잡이 볼트(노브) + 받침판 옆면 M6 인서트 너트",
     "size": "볼트 길이 약 30 mm",
     "qty": "2",
     "note": "측판의 원호 구멍을 지나 받침판 옆면의 인서트 너트에 조입니다. 풀면 틸트를 바꾸고, 조이면 각도가 고정됩니다.",
     "buyKeyword": "M6 손잡이 볼트 노브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20knob%20bolt"
      }
     ]
    },
    {
     "id": "axle",
     "stage": 5,
     "kind": "기성 부품",
     "name": "회전축",
     "geoms": [
      "axle"
     ],
     "spec": "8 mm 연마봉, 풀리·커플링·플랜지 자리에 D컷(평면)",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "로봇에서 유일하게 도는 관절입니다. 어깨·팔·퍼터 전체가 이 축 하나로 흔들립니다. 셋스크루는 D컷 평면에 조여야 최대 약 5 N·m 의 토크에도 미끄러지지 않습니다.",
     "buyKeyword": "8mm 연마봉 300mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20linear%20shaft%20300mm"
      }
     ]
    },
    {
     "id": "collar",
     "stage": 5,
     "kind": "기성 부품",
     "name": "샤프트 칼라",
     "geoms": [
      "collar_front",
      "collar_rear"
     ],
     "spec": "8 mm 축용 칼라 (셋스크루형)",
     "size": "외경 약 18 mm",
     "qty": "2",
     "note": "두 베어링 바깥쪽에 끼워 회전축이 앞뒤로 밀리지 않게 합니다.",
     "buyKeyword": "샤프트 칼라 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shaft%20collar%208mm"
      }
     ]
    },
    {
     "id": "flange",
     "stage": 5,
     "kind": "기성 부품",
     "name": "플랜지 커플링",
     "geoms": [
      "flange"
     ],
     "spec": "8 mm 축용 플랜지",
     "size": "지름 약 40 mm",
     "qty": "1",
     "note": "회전축을 어깨 바에 나사로 고정합니다.",
     "buyKeyword": "8mm 축 플랜지 커플링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20rigid%20flange%20coupling"
      }
     ]
    },
    {
     "id": "shoulder_bar",
     "stage": 5,
     "kind": "나무 부재",
     "name": "어깨 바",
     "geoms": [
      "shoulder_bar"
     ],
     "spec": "각재 30 × 40",
     "size": "길이 400 mm",
     "qty": "1",
     "note": "사람의 양 어깨에 해당합니다. 가운데에 플랜지, 양 끝 가까이에 팔이 붙습니다."
    },
    {
     "id": "axle_pulley",
     "stage": 5,
     "kind": "기성 부품",
     "name": "엔코더 구동 풀리",
     "geoms": [
      "axle_pulley"
     ],
     "spec": "GT2 20T, 구멍 8 mm, 벨트 폭 6 mm 용",
     "size": "피치 지름 약 12.7 mm",
     "qty": "1",
     "note": "두 베어링 사이 회전축에 끼웁니다. 축을 베어링에 넣을 때 미리 끼워 두어야 합니다. 9단계에서 엔코더와 벨트로 잇습니다.",
     "buyKeyword": "GT2 풀리 20T 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20pulley%2020T%208mm%20bore"
      }
     ]
    },
    {
     "id": "arm",
     "stage": 6,
     "kind": "나무 부재",
     "name": "팔 링크",
     "geoms": [
      "arm_left",
      "arm_right"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 약 580 mm",
     "qty": "2",
     "note": "어깨 바와 그립 클램프를 이어 삼각형을 만듭니다. 위쪽 볼트 간격은 320 mm 입니다."
    },
    {
     "id": "crossbar",
     "stage": 6,
     "kind": "나무 부재",
     "name": "가로 보강대",
     "geoms": [
      "crossbar"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 200 mm",
     "qty": "1",
     "note": "두 팔 중간을 이어 삼각형이 비틀리지 않게 합니다."
    },
    {
     "id": "grip_clamp",
     "stage": 6,
     "kind": "나무 부재",
     "name": "그립 클램프",
     "geoms": [
      "grip_clamp"
     ],
     "spec": "단단한 나무 블록 두 쪽",
     "size": "합쳐서 80 × 60 × 100 mm",
     "qty": "1조",
     "note": "퍼터 그립을 물어 잡는 '손'입니다. 회전축에서 클램프 중심까지 540 mm. M6 볼트와 나비너트, 고무 시트로 조입니다."
    },
    {
     "id": "putter",
     "stage": 7,
     "kind": "기성 부품",
     "name": "퍼터",
     "geoms": [
      "putter_grip",
      "putter_shaft",
      "putter_head"
     ],
     "spec": "34인치, 라이각 70도",
     "size": "헤드 350 g, 샤프트 110 g, 그립 60 g (모델 값)",
     "qty": "1",
     "note": "일반 퍼터를 그대로 씁니다. 클램프에 물렸을 때 헤드 바닥과 지면 사이가 5 mm 가 되게 높이를 맞춥니다.",
     "buyKeyword": "퍼터 34인치",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putter%2034%20inch"
      }
     ]
    },
    {
     "id": "ball",
     "stage": 7,
     "kind": "시험 용품",
     "name": "골프공",
     "geoms": [
      "ball",
      "ball_stripe"
     ],
     "spec": "일반 골프공",
     "size": "지름 42.67 mm, 45.93 g",
     "qty": "1",
     "note": "어드레스에서 페이스와 공 사이를 약 2 mm 띄웁니다.",
     "buyKeyword": "골프공",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20ball"
      }
     ]
    },
    {
     "id": "target",
     "stage": 7,
     "kind": "시험 용품",
     "name": "홀 표시",
     "geoms": [
      "target",
      "target_line"
     ],
     "spec": "그린 위 표시 (테이프 등)",
     "size": "3 m 지점, 지름 108 mm",
     "qty": "1",
     "note": "거리 시험용 표시입니다. 시뮬레이션에서는 공이 떨어지지 않습니다.",
     "buyKeyword": "퍼팅 매트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20mat"
      }
     ]
    },
    {
     "id": "t_angle",
     "stage": 8,
     "kind": "제작 부품",
     "name": "백스윙 각도판",
     "geoms": [
      "t_angle_plate"
     ],
     "spec": "합판 12T 부채꼴, 10~35° 를 5° 간격으로 구멍",
     "size": "반지름 약 130~220 mm (모델)",
     "qty": "1",
     "note": "받침판 앞쪽에 세워 고정합니다. 걸쇠와 서보를 원하는 각도 구멍에 달아 백스윙 각도를 정합니다. 0° 자리에는 원점 센서가 붙습니다."
    },
    {
     "id": "t_catch_pin",
     "stage": 8,
     "kind": "기성 부품",
     "name": "걸림 핀",
     "geoms": [
      "t_catch_pin"
     ],
     "spec": "M6 볼트 (어깨 바 오른쪽 끝)",
     "size": "회전축에서 170 mm",
     "qty": "1",
     "note": "진자를 들어 올리면 이 핀이 각도판 쪽으로 내려가 걸쇠에 걸립니다. 무게가 작아 스윙에는 거의 영향이 없습니다.",
     "buyKeyword": "M6 육각볼트 50mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%2050mm"
      }
     ]
    },
    {
     "id": "t_latch",
     "stage": 8,
     "kind": "제작 부품",
     "name": "걸쇠",
     "geoms": [
      "t_latch",
      "t_latch_pin"
     ],
     "spec": "알루미늄 판 3T 또는 단단한 나무, 경사면 + 복귀 스프링",
     "size": "약 28 × 18 × 14 mm",
     "qty": "1",
     "note": "핀이 내려오면 경사면으로 밀려 열렸다가 스프링으로 닫혀 핀을 잡습니다. 서보가 당기면 열립니다. 각도를 매번 바꾸는 자동 퍼팅에서는 젖혀서 고정해 둡니다.",
     "buyKeyword": "알루미늄 판 3T",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20plate%203mm"
      }
     ]
    },
    {
     "id": "e_servo",
     "stage": 8,
     "kind": "전자 부품",
     "name": "걸쇠 서보",
     "geoms": [
      "e_servo"
     ],
     "spec": "MG996R 정도 (메탈 기어, 5V)",
     "size": "약 41 × 20 × 43 mm",
     "qty": "1",
     "note": "아두이노 명령으로 걸쇠를 엽니다. 걸쇠를 여는 짧은 순간에만 힘을 써서 배터리 소모가 거의 없습니다. 전원은 강압 컨버터 5V 에서 직접 받습니다.",
     "buyKeyword": "MG996R 서보모터",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo"
      }
     ]
    },
    {
     "id": "t_servo_link",
     "stage": 8,
     "kind": "제작 부품",
     "name": "서보 연결 막대",
     "geoms": [
      "t_servo_link"
     ],
     "spec": "2 mm 강선(푸시로드) 또는 짧은 줄",
     "size": "길이 약 20 mm",
     "qty": "1",
     "note": "서보 혼과 걸쇠를 잇습니다. 걸쇠가 스프링으로 닫힐 수 있게 약간의 여유를 둡니다.",
     "buyKeyword": "RC 푸시로드 2mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=RC%20pushrod%202mm"
      }
     ]
    },
    {
     "id": "motor_plate",
     "stage": 9,
     "kind": "나무 부재",
     "name": "모터 고정판",
     "geoms": [
      "motor_plate"
     ],
     "spec": "합판 18T (모터가 무거움)",
     "size": "120 × 120 mm",
     "qty": "1",
     "note": "받침판 뒤 끝에 세워 모터를 회전축과 일직선으로 고정합니다. 가운데 구멍은 모터 앞 돌출부에 맞춥니다 (NEMA 34: 지름 73 mm, 볼트 간격 69.6 mm, 판매 도면 확인)."
    },
    {
     "id": "motor",
     "stage": 9,
     "kind": "기성 부품",
     "name": "모터",
     "geoms": [
      "motor"
     ],
     "spec": "NEMA 34 폐루프 스텝모터 8.5~9 N·m + CL86T 계열 드라이버 세트",
     "size": "86 × 86 mm, 몸통 116.5 mm + 엔코더 덮개 26 mm, 축 14 mm 키 홈 (34HS46-6004D-E1000 도면)",
     "qty": "1",
     "note": "회전축에 직결합니다. 8.5 N·m 로 백스윙 35° 에 붙잡아 두는 데 드는 4.7 N·m 를 넉넉히 넘습니다. 모터가 약 3~4 kg 이라 축 유닛 뒤쪽이 무거워지고, 드라이버 전압이 높아 승압을 48V 로 합니다.",
     "buyKeyword": "NEMA34 폐루프 스텝모터 8.5Nm",
     "buy": [
      {
       "shop": "StepperOnline NEMA 34 9 N·m 키트 (상품)",
       "url": "https://www.omc-stepperonline.com/ts-series-9-nm-1274-76oz-in-1-axis-closed-loop-stepper-cnc-kit-nema-34-motor-driver-1-cl86t-s90-v41",
       "product": true
      },
      {
       "shop": "NEMA 34 8.5 N·m 키트 (상품)",
       "url": "https://ozrobotics.com/shop/tp-series-1-axis-closed-loop-stepper-cnc-kit-8-5nm-1203-7oz-in-nema-34-motor-and-driver/",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=NEMA34%20%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%208.5Nm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=NEMA34%20%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%208.5Nm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=NEMA34%20%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%208.5Nm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=NEMA34%20%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%208.5Nm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=NEMA34%20closed%20loop%20stepper%20kit%208.5Nm"
      }
     ]
    },
    {
     "id": "coupling",
     "stage": 9,
     "kind": "기성 부품",
     "name": "축 커플링",
     "geoms": [
      "coupling"
     ],
     "spec": "조(jaw) 또는 디스크 커플링 14 mm ↔ 8 mm, 클램프형",
     "size": "외경 약 32 mm",
     "qty": "1",
     "note": "모터 축(14 mm)과 회전축(8 mm)을 잇습니다. 8 mm 쪽은 클램프형으로 고르고 회전축 D컷에 맞춥니다.",
     "buyKeyword": "커플링 14mm 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BB%A4%ED%94%8C%EB%A7%81%2014mm%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BB%A4%ED%94%8C%EB%A7%81%2014mm%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%ED%94%8C%EB%A7%81%2014mm%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%BB%A4%ED%94%8C%EB%A7%81%2014mm%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=jaw%20coupling%2014mm%208mm"
      }
     ]
    },
    {
     "id": "encoder",
     "stage": 9,
     "kind": "전자 부품",
     "name": "축 엔코더",
     "geoms": [
      "encoder",
      "encoder_shaft"
     ],
     "spec": "증분형 로터리 엔코더 600P/R (A·B 2상, 5~24V, 축 6 mm)",
     "size": "지름 약 38 mm",
     "qty": "1",
     "note": "모터가 회전축 뒤 끝에 직결되어 있으므로, 회전축 위 59 mm 에 따로 달고 GT2 벨트 1:1 로 돌립니다. 4체배하면 한 바퀴 2,400 카운트(약 0.15°)입니다.",
     "buyKeyword": "로터리 엔코더 600P/R",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=rotary%20encoder%20600%20P/R"
      }
     ]
    },
    {
     "id": "encoder_pulley",
     "stage": 9,
     "kind": "기성 부품",
     "name": "엔코더 풀리",
     "geoms": [
      "encoder_pulley"
     ],
     "spec": "GT2 20T, 구멍 6 mm, 벨트 폭 6 mm 용",
     "size": "피치 지름 약 12.7 mm",
     "qty": "1",
     "note": "엔코더 축에 끼웁니다.",
     "buyKeyword": "GT2 풀리 20T 6mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20pulley%2020T%206mm%20bore"
      }
     ]
    },
    {
     "id": "encoder_belt",
     "stage": 9,
     "kind": "기성 부품",
     "name": "엔코더 벨트",
     "geoms": [],
     "spec": "GT2 폐루프 벨트, 폭 6 mm",
     "size": "둘레 약 158 mm (중심 간격 59 mm)",
     "qty": "1",
     "note": "회전축 풀리와 엔코더 풀리를 잇습니다. 힘을 전달하지 않으므로 살짝 팽팽하면 됩니다.",
     "buyKeyword": "GT2 폐쇄형 벨트 158mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20closed%20loop%20belt%20158mm%206mm"
      }
     ]
    },
    {
     "id": "encoder_bracket",
     "stage": 9,
     "kind": "제작 부품",
     "name": "엔코더 지지대",
     "geoms": [
      "encoder_bracket",
      "encoder_bracket_leg_left",
      "encoder_bracket_leg_right"
     ],
     "spec": "합판 6T 또는 알루미늄 판, 다리 2개 (회전축 양옆으로 내려와 받침판에 고정)",
     "size": "판 50 × 50 mm, 높이 약 100 mm",
     "qty": "1",
     "note": "엔코더를 회전축 위에 붙잡습니다. 엔코더 구멍을 위아래 긴 구멍으로 내 벨트 장력을 맞춥니다.",
     "buyKeyword": "엔코더 브라켓",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%97%94%EC%BD%94%EB%8D%94%20%EB%B8%8C%EB%9D%BC%EC%BC%93"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%97%94%EC%BD%94%EB%8D%94%20%EB%B8%8C%EB%9D%BC%EC%BC%93"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=rotary%20encoder%20mounting%20bracket"
      }
     ]
    },
    {
     "id": "e_powerbank",
     "stage": 10,
     "kind": "전자 부품",
     "name": "보조배터리",
     "geoms": [
      "e_powerbank"
     ],
     "spec": "20000 mAh, USB-C PD 20V 3A 출력 (65W 이상 표시)",
     "size": "160 × 75 × 28 mm (Coms UB459)",
     "qty": "1",
     "note": "전체 전원입니다. 약 74 Wh 로 퍼팅 수천 번 분량입니다. 아두이노·센서는 1 W 남짓이라, 사용 시간은 주로 모터가 진자를 들고 있는 시간이 정합니다. 18~22.5W 제품은 20V 가 나오지 않아 안 됩니다.",
     "buyKeyword": "보조배터리 20000mAh PD 65W",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=power%20bank%2020000mAh%20PD%2065W"
      }
     ]
    },
    {
     "id": "e_pd_trigger",
     "stage": 10,
     "kind": "전자 부품",
     "name": "PD 트리거 보드",
     "geoms": [
      "e_pd_trigger"
     ],
     "spec": "USB-C PD 트리거, 20V 고정",
     "size": "약 25 × 18 mm",
     "qty": "1",
     "note": "보조배터리에 20V 를 요청해 일반 전선 단자로 꺼냅니다. 전압 선택 점퍼나 납땜 패드를 20V 로 맞춥니다.",
     "buyKeyword": "PD 트리거 보드 20V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20PD%20trigger%2020V"
      }
     ]
    },
    {
     "id": "e_fuse",
     "stage": 10,
     "kind": "전자 부품",
     "name": "퓨즈와 퓨즈 홀더",
     "geoms": [
      "e_fuse"
     ],
     "spec": "인라인 블레이드 퓨즈 홀더 + 5A 퓨즈 (샘플3·3-1은 7.5A)",
     "size": "약 30 × 12 mm",
     "qty": "1",
     "note": "PD 트리거 바로 뒤에 넣어, 배선이 합선되면 보조배터리와 드라이버를 보호합니다.",
     "buyKeyword": "인라인 블레이드 퓨즈 홀더",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=inline%20blade%20fuse%20holder"
      }
     ]
    },
    {
     "id": "e_buck",
     "stage": 10,
     "kind": "전자 부품",
     "name": "강압 컨버터",
     "geoms": [
      "e_buck"
     ],
     "spec": "DC-DC 20V → 5V, 5A",
     "size": "54 × 23 × 15 mm (XL4015 모듈)",
     "qty": "1",
     "note": "아두이노·센서·서보의 5V 를 만듭니다. 출력을 5.1V 로 맞춘 뒤 연결합니다. 같은 20V 에서 쓰므로 보조배터리의 저전류 자동 꺼짐을 피합니다.",
     "buyKeyword": "DC-DC 강압 컨버터 5V 5A",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DC-DC%20buck%20converter%205V%205A"
      }
     ]
    },
    {
     "id": "e_estop",
     "stage": 10,
     "kind": "전자 부품",
     "name": "비상정지 스위치",
     "geoms": [
      "e_estop_box",
      "e_estop_button"
     ],
     "spec": "버섯형 22 mm, NC 접점 2개",
     "size": "상자 70 × 70 mm",
     "qty": "1",
     "note": "누르면 모터 전원을 끊고 아두이노에 알립니다. 시험할 때는 늘 손이 닿는 곳에 둡니다.",
     "buyKeyword": "비상정지 스위치 22mm 2NC",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=emergency%20stop%20button%2022mm"
      }
     ]
    },
    {
     "id": "e_wires_power",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전원·모터 배선",
     "geoms": [],
     "spec": "USB-C 케이블(PD 100W 지원), 전선 18AWG, 모터 연장 케이블",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "20V 와 모터 선은 굵은 선을 쓰고, 기둥 뒷면을 따라 케이블 타이로 묶습니다. 흔들리는 진자에 걸리지 않게 합니다.",
     "buyKeyword": "전선 18AWG",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=18AWG%20wire"
      }
     ]
    },
    {
     "id": "e_boost",
     "stage": 10,
     "kind": "전자 부품",
     "name": "승압 컨버터",
     "geoms": [
      "e_boost"
     ],
     "spec": "DC-DC 승압, 입력 20V → 출력 48V, 150 W 이상",
     "size": "약 65 × 50 mm",
     "qty": "1",
     "note": "폐루프 드라이버의 입력이 24V 이상이라 보조배터리 20V 를 바로 물릴 수 없습니다. 비상정지 뒤, 드라이버 앞에 넣고 출력을 48V (CL86T 대표값) 로 맞춥니다.",
     "buyKeyword": "DC-DC 승압 컨버터 150W",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DC%20DC%20boost%20converter%20150W"
      }
     ]
    },
    {
     "id": "e_capacitor",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전해 콘덴서",
     "geoms": [
      "e_capacitor"
     ],
     "spec": "1000 µF, 100V",
     "size": "지름 약 16 mm",
     "qty": "1",
     "note": "드라이버 입력(V+·GND)에 병렬로 달아, 모터가 갑자기 힘을 쓰거나 진자가 떨어지며 모터가 전기를 만들 때 전압 출렁임을 흡수합니다. 승압한 전압보다 정격이 충분히 높아야 합니다. 극성(−)을 꼭 확인합니다.",
     "buyKeyword": "전해 콘덴서 1000uF 100V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%20100V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%20100V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%20100V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%20100V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=electrolytic%20capacitor%201000uF%20100V"
      }
     ]
    },
    {
     "id": "e_driver",
     "stage": 10,
     "kind": "전자 부품",
     "name": "모터 드라이버",
     "geoms": [
      "e_driver"
     ],
     "spec": "CL86T 계열 폐루프 드라이버 (모터 세트에 포함), 입력 24V 이상 (설명서 확인, 대표 48V)",
     "size": "151 × 97 × 53 mm (CL86T 설명서)",
     "qty": "1",
     "note": "아두이노의 펄스(PUL)·방향(DIR)·사용(ENA) 신호로 모터를 돌립니다. 설명서에서 신호 전압(5V)을 확인합니다.",
     "buyKeyword": "폐루프 스텝 드라이버",
     "buy": [
      {
       "shop": "CL86T 드라이버 (상품)",
       "url": "https://www.omc-stepperonline.com/closed-loop-stepper-driver-0-8-2a-24-80vdc-for-nema-34-stepper-motor-cl86t",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8F%90%EB%A3%A8%ED%94%84%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=closed%20loop%20stepper%20driver"
      }
     ]
    },
    {
     "id": "e_arduino",
     "stage": 11,
     "kind": "전자 부품",
     "name": "아두이노 우노",
     "geoms": [
      "e_arduino"
     ],
     "spec": "Arduino Uno R3 (호환 보드 가능)",
     "size": "68.6 × 53.4 mm",
     "qty": "1",
     "note": "모터 펄스를 만들고, 엔코더·적외선 공 감지·원점 센서·비상정지 상태를 읽고, 서보로 걸쇠를 엽니다. 공이 1.5초 동안 계속 감지돼야 치도록 해서 손을 뺄 시간을 줍니다.",
     "buyKeyword": "아두이노 우노 R3",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=Arduino%20Uno%20R3"
      }
     ]
    },
    {
     "id": "e_ir_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "적외선 공 감지 센서",
     "geoms": [
      "e_ir_sensor"
     ],
     "spec": "TCRT5000 반사형 적외선 센서 모듈 (디지털 출력, 감도 조절)",
     "size": "센서 약 10 × 6 mm",
     "qty": "1",
     "note": "공 자리 바로 아래 매트에 묻고 위를 보게 합니다. 흰 공 바닥이 2~5 mm 위에 오면 감지합니다. 매트 구멍은 투명 아크릴로 덮어 공이 빠지지 않게 하고, 감도 나사로 공만 감지되게 맞춥니다.",
     "buyKeyword": "TCRT5000 적외선 센서 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TCRT5000%20IR%20sensor%20module"
      }
     ]
    },
    {
     "id": "e_home_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "원점 센서",
     "geoms": [
      "e_home_sensor"
     ],
     "spec": "포토 인터럽터 모듈 (슬롯형)",
     "size": "약 24 × 16 × 20 mm",
     "qty": "1",
     "note": "각도판의 0° 자리에 달아 걸림 핀이 지나가는 것을 감지합니다. 전원을 켤 때 진자 각도 0° 를 맞추는 데 씁니다.",
     "buyKeyword": "포토 인터럽터 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=photo%20interrupter%20module"
      }
     ]
    },
    {
     "id": "e_wires_signal",
     "stage": 11,
     "kind": "전자 부품",
     "name": "신호 배선",
     "geoms": [],
     "spec": "점퍼선, 실드 4심 케이블 (엔코더), 3심 연장선 (센서·서보)",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "엔코더와 센서 선은 모터 선과 떨어뜨려 노이즈를 줄입니다. 공 감지 센서 선은 매트 밑으로 지나가게 합니다.",
     "buyKeyword": "실드 케이블 4심",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shielded%20cable%204%20core"
      }
     ]
    },
    {
     "id": "e_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "거리 센서 TF-Luna",
     "geoms": [
      "e_lidar",
      "e_lidar_lens_0",
      "e_lidar_lens_1"
     ],
     "spec": "TF-Luna 레이저 거리 센서 (0.2~8 m, I2C 모드)",
     "size": "35 × 21 × 12 mm",
     "qty": "1",
     "note": "머리 왼쪽(홀 쪽)에서 홀 깃대를 수평으로 겨눠 거리를 잽니다. 5번 핀(CFG)을 GND 에 이으면 I2C(주소 0x10)로 동작합니다. 통신 전압은 3.3V 입니다.",
     "buyKeyword": "TF-Luna 라이다",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TF-Luna%20lidar"
      }
     ]
    },
    {
     "id": "e_lidar_post",
     "stage": 12,
     "kind": "제작 부품",
     "name": "거리 센서 지지대",
     "geoms": [
      "e_lidar_post",
      "e_lidar_bracket"
     ],
     "spec": "알루미늄 봉 12 mm 또는 각재 + 끝에 센서 받침",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "틸트 측판(고정부)에 붙여 센서가 스윙과 상관없이 멈춰 있게 합니다. 머리 커버도 이 지지대에 붙습니다.",
     "buyKeyword": "알루미늄 환봉 12mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20rod%2012mm"
      }
     ]
    },
    {
     "id": "e_panel",
     "stage": 12,
     "kind": "기성 부품",
     "name": "조작 상자",
     "geoms": [
      "e_panel_box"
     ],
     "spec": "방수 하이박스 100 × 100 × 70",
     "size": "100 × 100 × 70 mm",
     "qty": "1",
     "note": "베이스 뒤 오른쪽에 고정하고, 윗면에 OLED·안전 스위치·채널 버튼 구멍을 냅니다.",
     "buyKeyword": "하이박스 100x100x70",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=junction%20box%20100x100x70"
      }
     ]
    },
    {
     "id": "e_oled",
     "stage": 12,
     "kind": "전자 부품",
     "name": "각도 표시 OLED",
     "geoms": [
      "e_oled",
      "e_oled_screen"
     ],
     "spec": "1.3인치 OLED, I2C 4핀 (SH1106 계열)",
     "size": "약 35 × 33 mm",
     "qty": "1",
     "note": "잰 홀 거리, 고른 채널, 백스윙 각도를 보여 줍니다. VCC 를 아두이노 3.3V 에 이어 I2C 선을 3.3V 로 둡니다 (TF-Luna 와 같은 선을 씀).",
     "buyKeyword": "1.3인치 OLED I2C",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=1.3%20inch%20OLED%20I2C"
      }
     ]
    },
    {
     "id": "e_arm_switch",
     "stage": 12,
     "kind": "전자 부품",
     "name": "안전 스위치",
     "geoms": [
      "e_arm_switch"
     ],
     "spec": "빨간 덮개 달린 토글 스위치",
     "size": "덮개 약 18 × 26 mm",
     "qty": "1",
     "note": "덮개를 올리고 켜야 모터가 움직입니다. 켜짐 상태를 아두이노 D11 로 읽습니다. 모터 전원을 끊는 일은 비상정지가 맡습니다. LED 단자(12V용)는 쓰지 않아도 됩니다.",
     "buyKeyword": "커버 토글 스위치",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=toggle%20switch%20with%20cover"
      }
     ]
    },
    {
     "id": "e_buttons",
     "stage": 12,
     "kind": "전자 부품",
     "name": "채널 버튼 ▲▼",
     "geoms": [
      "e_button_up",
      "e_button_down"
     ],
     "spec": "16 mm 메탈 푸시 버튼 (모멘터리)",
     "size": "지름 16 mm",
     "qty": "2",
     "note": "보정표 채널(그린 빠르기·매트마다 하나)을 바꿉니다. A0·A1 에서 INPUT_PULLUP 으로 읽습니다.",
     "buyKeyword": "16mm 메탈 푸시 버튼",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=16mm%20metal%20push%20button"
      }
     ]
    },
    {
     "id": "e_wires_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "센서·조작부 배선",
     "geoms": [],
     "spec": "4심 케이블 (I2C), 점퍼선",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "TF-Luna 선은 지지대를 따라, 조작 상자 선은 기둥 뒷면을 따라 아두이노로 갑니다. I2C 선은 1 m 안쪽으로 짧게 합니다.",
     "buyKeyword": "4심 케이블",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=4%20core%20cable"
      }
     ]
    },
    {
     "id": "h_head",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "머리와 모자",
     "geoms": [
      "h_head",
      "h_eye_left",
      "h_eye_right",
      "h_nose",
      "h_ear_left",
      "h_ear_right",
      "h_cap",
      "h_cap_brim",
      "h_neck"
     ],
     "spec": "제작 제안: 스티로폼 공 + 골프 모자",
     "size": "머리 약 160 × 190 × 210 mm (모델)",
     "qty": "1",
     "note": "거리 센서 지지대에 붙이므로 스윙에 영향이 없습니다. 왼쪽 볼에 붙은 거리 센서의 렌즈를 가리지 않게 합니다.",
     "buyKeyword": "스티로폼 공 200mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=styrofoam%20ball%20200mm"
      }
     ]
    },
    {
     "id": "h_chest",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "가슴과 어깨 커버",
     "geoms": [
      "h_chest",
      "h_shoulder_left",
      "h_shoulder_right"
     ],
     "spec": "제작 제안: EVA 폼을 깎아 만들고 티셔츠를 입힘",
     "size": "가슴 약 350 × 240 × 360 mm (모델)",
     "qty": "1",
     "note": "어깨 바에 붙어 함께 흔들립니다. 무게가 더해지면 스윙 속도와 거리가 바뀌므로 최대한 가볍게 만들고, 단 무게를 재서 모델에 반영하세요. 각도판·걸쇠를 가리지 않게 뒤를 터 둡니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_arm",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "팔 커버",
     "geoms": [
      "h_upper_arm_left",
      "h_upper_arm_right",
      "h_elbow_left",
      "h_elbow_right",
      "h_forearm_left",
      "h_forearm_right"
     ],
     "spec": "제작 제안: 폼 튜브(배관 보온재)를 팔 링크에 씌움",
     "size": "굵기 약 70~85 mm (모델)",
     "qty": "2",
     "note": "팔 링크와 함께 흔들립니다. 가슴 커버와 같은 이유로 가벼운 재료를 쓰세요.",
     "buyKeyword": "배관 보온재 폼 튜브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=foam%20pipe%20insulation"
      }
     ]
    },
    {
     "id": "h_hand",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "손 (장갑)",
     "geoms": [
      "h_hand_left",
      "h_hand_right"
     ],
     "spec": "제작 제안: 골프 장갑에 솜을 채워 클램프에 씌움",
     "size": "약 85 × 90 × 110 mm (모델)",
     "qty": "2",
     "note": "클램프 조임 볼트를 가리지 않게 만들어 퍼터를 바꾸기 쉽게 합니다.",
     "buyKeyword": "골프 장갑",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20glove"
      }
     ]
    },
    {
     "id": "h_body",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "배와 골반",
     "geoms": [
      "h_belly",
      "h_pelvis"
     ],
     "spec": "제작 제안: 폼 블록 + 셔츠·바지",
     "size": "골반 약 320 × 210 × 210 mm (모델)",
     "qty": "1",
     "note": "기둥에 고정합니다. 기둥 뒷면의 제어 보드에 손이 닿도록 뒤쪽을 여닫게 만듭니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_leg",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "다리",
     "geoms": [
      "h_thigh_left",
      "h_thigh_right",
      "h_knee_left",
      "h_knee_right",
      "h_shin_left",
      "h_shin_right"
     ],
     "spec": "제작 제안: 폼 튜브나 마네킹 다리 + 바지",
     "size": "허벅지 굵기 약 130 mm (모델)",
     "qty": "2",
     "note": "가새와 겹치는 자리는 홈을 파서 끼웁니다. 고정부라 스윙에 영향이 없습니다.",
     "buyKeyword": "마네킹 다리",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=mannequin%20legs"
      }
     ]
    },
    {
     "id": "h_shoe",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "신발",
     "geoms": [
      "h_shoe_left",
      "h_shoe_right"
     ],
     "spec": "제작 제안: 실제 골프화",
     "size": "약 110 × 260 mm (모델)",
     "qty": "2",
     "note": "베이스에 나사로 고정합니다. 전원 공급기와 비상정지 상자를 가리지 않게 놓습니다.",
     "buyKeyword": "골프화",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20shoes"
      }
     ]
    }
   ],
   "geomPart": {
    "base": "base",
    "ballast_left": "ballast",
    "ballast_right": "ballast",
    "column": "column",
    "brace_left": "brace_side",
    "brace_right": "brace_side",
    "brace_rear": "brace_rear",
    "tilt_cheek_left": "tilt_cheek",
    "tilt_cheek_right": "tilt_cheek",
    "tilt_bolt": "tilt_bolt",
    "tilt_slot_left_0": "tilt_slot",
    "tilt_slot_left_1": "tilt_slot",
    "tilt_slot_left_2": "tilt_slot",
    "tilt_slot_left_3": "tilt_slot",
    "tilt_slot_right_0": "tilt_slot",
    "tilt_slot_right_1": "tilt_slot",
    "tilt_slot_right_2": "tilt_slot",
    "tilt_slot_right_3": "tilt_slot",
    "shelf": "shelf",
    "tilt_block": "tilt_block",
    "bearing_front": "bearing",
    "bearing_rear": "bearing",
    "tilt_knob_left": "tilt_knob",
    "tilt_knob_right": "tilt_knob",
    "axle": "axle",
    "collar_front": "collar",
    "collar_rear": "collar",
    "flange": "flange",
    "shoulder_bar": "shoulder_bar",
    "axle_pulley": "axle_pulley",
    "arm_left": "arm",
    "arm_right": "arm",
    "crossbar": "crossbar",
    "grip_clamp": "grip_clamp",
    "putter_grip": "putter",
    "putter_shaft": "putter",
    "putter_head": "putter",
    "ball": "ball",
    "ball_stripe": "ball",
    "target": "target",
    "target_line": "target",
    "t_angle_plate": "t_angle",
    "t_catch_pin": "t_catch_pin",
    "t_latch": "t_latch",
    "t_latch_pin": "t_latch",
    "e_servo": "e_servo",
    "t_servo_link": "t_servo_link",
    "motor_plate": "motor_plate",
    "motor": "motor",
    "coupling": "coupling",
    "encoder": "encoder",
    "encoder_shaft": "encoder",
    "encoder_pulley": "encoder_pulley",
    "encoder_belt_0": "encoder_belt",
    "encoder_belt_1": "encoder_belt",
    "encoder_bracket": "encoder_bracket",
    "encoder_bracket_leg_left": "encoder_bracket",
    "encoder_bracket_leg_right": "encoder_bracket",
    "e_powerbank": "e_powerbank",
    "e_pd_trigger": "e_pd_trigger",
    "e_fuse": "e_fuse",
    "e_buck": "e_buck",
    "e_estop_box": "e_estop",
    "e_estop_button": "e_estop",
    "e_wire_power_0": "e_wires_power",
    "e_wire_power_1": "e_wires_power",
    "e_wire_power_2": "e_wires_power",
    "e_wire_estop_0": "e_wires_power",
    "e_wire_motor_0": "e_wires_power",
    "e_wire_motor_1": "e_wires_power",
    "e_boost": "e_boost",
    "e_capacitor": "e_capacitor",
    "e_driver": "e_driver",
    "e_arduino": "e_arduino",
    "e_ir_sensor": "e_ir_sensor",
    "e_home_sensor": "e_home_sensor",
    "e_wire_ir_0": "e_wires_signal",
    "e_wire_ir_1": "e_wires_signal",
    "e_wire_ir_2": "e_wires_signal",
    "e_wire_ir_3": "e_wires_signal",
    "e_wire_servo_0": "e_wires_signal",
    "e_wire_servo_1": "e_wires_signal",
    "e_wire_servo_2": "e_wires_signal",
    "e_wire_encoder_0": "e_wires_signal",
    "e_wire_encoder_1": "e_wires_signal",
    "e_lidar": "e_lidar",
    "e_lidar_lens_0": "e_lidar",
    "e_lidar_lens_1": "e_lidar",
    "e_lidar_post": "e_lidar_post",
    "e_lidar_bracket": "e_lidar_post",
    "e_panel_box": "e_panel",
    "e_oled": "e_oled",
    "e_oled_screen": "e_oled",
    "e_arm_switch": "e_arm_switch",
    "e_button_up": "e_buttons",
    "e_button_down": "e_buttons",
    "e_wire_lidar_0": "e_wires_lidar",
    "e_wire_lidar_1": "e_wires_lidar",
    "e_wire_lidar_2": "e_wires_lidar",
    "e_wire_lidar_3": "e_wires_lidar",
    "e_wire_panel_0": "e_wires_lidar",
    "e_wire_panel_1": "e_wires_lidar",
    "e_wire_panel_2": "e_wires_lidar",
    "h_head": "h_head",
    "h_eye_left": "h_head",
    "h_eye_right": "h_head",
    "h_nose": "h_head",
    "h_ear_left": "h_head",
    "h_ear_right": "h_head",
    "h_cap": "h_head",
    "h_cap_brim": "h_head",
    "h_neck": "h_head",
    "h_chest": "h_chest",
    "h_shoulder_left": "h_chest",
    "h_shoulder_right": "h_chest",
    "h_upper_arm_left": "h_arm",
    "h_upper_arm_right": "h_arm",
    "h_elbow_left": "h_arm",
    "h_elbow_right": "h_arm",
    "h_forearm_left": "h_arm",
    "h_forearm_right": "h_arm",
    "h_hand_left": "h_hand",
    "h_hand_right": "h_hand",
    "h_belly": "h_body",
    "h_pelvis": "h_body",
    "h_thigh_left": "h_leg",
    "h_thigh_right": "h_leg",
    "h_knee_left": "h_leg",
    "h_knee_right": "h_leg",
    "h_shin_left": "h_leg",
    "h_shin_right": "h_leg",
    "h_shoe_left": "h_shoe",
    "h_shoe_right": "h_shoe"
   },
   "hw": {
    "rows": [
     {
      "name": "폐루프 모터 + 드라이버 세트 NEMA 34 8.5 N·m",
      "item": "StepperOnline NEMA 34 9 N·m 키트 (해외)",
      "qty": 1,
      "price": 260000,
      "shop": "StepperOnline NEMA 34 9 N·m 키트 (상품)",
      "url": "https://www.omc-stepperonline.com/ts-series-9-nm-1274-76oz-in-1-axis-closed-loop-stepper-cnc-kit-nema-34-motor-driver-1-cl86t-s90-v41",
      "parts": [
       "motor",
       "e_driver"
      ],
      "approx": true,
      "note": "18만~35만 원"
     },
     {
      "name": "커플링 14↔8 mm",
      "item": "조 커플링 14mm 8mm",
      "qty": 1,
      "price": 16000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%ED%94%8C%EB%A7%81%2014mm%208mm",
      "parts": [
       "coupling"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 구동 풀리 GT2 20T 8 mm",
      "item": "GT2 풀리 20T 구멍 8mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm",
      "parts": [
       "axle_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 풀리 GT2 20T 6 mm",
      "item": "GT2 풀리 20T 구멍 6mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm",
      "parts": [
       "encoder_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 벨트 GT2 158 mm",
      "item": "GT2 폐쇄형 벨트 158mm 6mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm",
      "parts": [
       "encoder_belt"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "축 엔코더",
      "item": "증분형 광전 로터리 엔코더 400P/R [SEN0230]",
      "qty": 1,
      "price": 38610,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P008178822",
      "parts": [
       "encoder"
      ],
      "approx": false,
      "note": "600P/R 대신 400P/R. 디바이스마트 ENAB400-C 는 69,300원"
     },
     {
      "name": "승압 컨버터 20→48V",
      "item": "20A 1200W DC-DC 부스트 컨버터",
      "qty": 1,
      "price": 9900,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15382258",
      "parts": [
       "e_boost"
      ],
      "approx": false,
      "note": "입출력 전압 범위 확인 (20V → 48V)"
     },
     {
      "name": "전해 콘덴서 1000 µF 100V",
      "item": "전해 콘덴서 1000uF 100V",
      "qty": 1,
      "price": 1500,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%20100V",
      "parts": [
       "e_capacitor"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "필로우 블록 베어링 KP08",
      "item": "베어링 블록 KP08",
      "qty": 2,
      "price": 4000,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P006190918",
      "parts": [
       "bearing"
      ],
      "approx": true,
      "note": "가격 미표시(견적 요청)"
     },
     {
      "name": "회전축 8 mm",
      "item": "8mm D컷 샤프트 D8 (길이 확인)",
      "qty": 1,
      "price": 9900,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16886324",
      "parts": [
       "axle"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "샤프트 칼라 8 mm",
      "item": "셋스크루형 샤프트 칼라",
      "qty": 2,
      "price": 2500,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm",
      "parts": [
       "collar"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "플랜지 커플링 8 mm",
      "item": "모터 플랜지커플링 MFC 내경 3~12파이 (8파이 선택)",
      "qty": 1,
      "price": 5500,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P017191063",
      "parts": [
       "flange"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 힌지 볼트 M10×130",
      "item": "고장력 육각 볼트 M10 130mm",
      "qty": 1,
      "price": 1310,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=18056644",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M10 너트",
      "item": "육각너트(스틸) M10 (판매 단위 확인)",
      "qty": 2,
      "price": 44,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16625357",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 고정 손잡이 볼트 M6",
      "item": "오각 노브볼트 M6x30",
      "qty": 2,
      "price": 660,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=10911392",
      "parts": [
       "tilt_knob"
      ],
      "approx": false,
      "note": "받침판 인서트 너트 깊이에 맞춰 길이 선택"
     },
     {
      "name": "M6 볼트 (걸림 핀·클램프)",
      "item": "철육각볼트 M6 (길이 선택)",
      "qty": 4,
      "price": 55,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=41151",
      "parts": [
       "t_catch_pin"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M6 나비너트 (그립 클램프)",
      "item": "나비 너트 - M6",
      "qty": 4,
      "price": 44,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1330965",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "걸쇠 복귀 스프링",
      "item": "인장 코일 스프링 8505",
      "qty": 1,
      "price": 1980,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15296403",
      "parts": [],
      "approx": false,
      "note": "치수 확인 (약하면 엘레파츠 1.5Ø/14Ø/60mm)"
     },
     {
      "name": "걸쇠 서보 MG996R",
      "item": "MG996R 호환 서보모터 180도 [VLT-MT056]",
      "qty": 1,
      "price": 7260,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961062",
      "parts": [
       "e_servo"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "보조배터리 PD 100W",
      "item": "Coms PD PPS 100W 보조배터리 20000mAh [UB459]",
      "qty": 1,
      "price": 80080,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15815126",
      "parts": [
       "e_powerbank"
      ],
      "approx": false,
      "note": "20V 출력 확인. 더 싸게: 아이씨뱅큐 엑티몬 PD65W 49,940원"
     },
     {
      "name": "PD 트리거 보드 20V",
      "item": "USB C PD 트리거 모듈 20V [HPRO-0010]",
      "qty": 1,
      "price": 3520,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=14993956",
      "parts": [
       "e_pd_trigger"
      ],
      "approx": false,
      "note": "디바이스마트 품절, 입고 확인"
     },
     {
      "name": "퓨즈와 퓨즈 홀더",
      "item": "자동차 블레이드 퓨즈 홀더 + 10A 퓨즈",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94",
      "parts": [
       "e_fuse"
      ],
      "approx": true,
      "note": "디바이스마트 품절"
     },
     {
      "name": "강압 컨버터 5V",
      "item": "XL4015 강하형 DC-DC 5A 가변 [SZH-PWSD-009]",
      "qty": 1,
      "price": 1650,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1321141",
      "parts": [
       "e_buck"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "비상정지 스위치 (2NC, 보호커버)",
      "item": "(PP-B275) 보호커버박스 일체형 비상정지스위치 (2B)",
      "qty": 1,
      "price": 36960,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019041521",
      "parts": [
       "e_estop"
      ],
      "approx": false,
      "note": "반품 불가 상품, 디바이스마트 품절"
     },
     {
      "name": "USB-C PD 100W 케이블",
      "item": "Coms USB 3.1 Type C PD 케이블 1M 100W 5A E-Marker [IF793]",
      "qty": 1,
      "price": 6050,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15816280",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "전원 전선 18AWG",
      "item": "UL2468 18AWG 2색 전원 케이블 키트 6M",
      "qty": 1,
      "price": 17600,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=12521271",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "아두이노 우노 R3",
      "item": "아두이노 우노 R3 호환 보드 (케이블 포함)",
      "qty": 1,
      "price": 14850,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007320613",
      "parts": [
       "e_arduino"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "적외선 공 감지 센서",
      "item": "(PP-A144) TCRT5000 모듈",
      "qty": 1,
      "price": 792,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019040557",
      "parts": [
       "e_ir_sensor"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "원점 센서 (포토 인터럽터)",
      "item": "포토 인터럽터 모듈 KY-010 [VLT-LCM019]",
      "qty": 1,
      "price": 1210,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15959474",
      "parts": [
       "e_home_sensor"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "엔코더 실드 케이블 4심",
      "item": "카나레 L-4E6S 1미터",
      "qty": 2,
      "price": 2860,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016613573",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 없음"
     },
     {
      "name": "점퍼선",
      "item": "점퍼 케이블 40pcs 20cm M/F",
      "qty": 1,
      "price": 3080,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007324313",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "케이블 타이",
      "item": "재사용 케이블타이 150mm (10개)",
      "qty": 2,
      "price": 209,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=12740846",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "거리 센서 TF-Luna",
      "item": "TF Luna I2C",
      "qty": 1,
      "price": 41836,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P013974134",
      "parts": [
       "e_lidar"
      ],
      "approx": false,
      "note": "디바이스마트는 176,000원 (구매대행)"
     },
     {
      "name": "안전 스위치 (커버 토글)",
      "item": "Illuminated Toggle Switch with Cover - Red [ada-3218]",
      "qty": 1,
      "price": 7920,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15819640",
      "parts": [
       "e_arm_switch"
      ],
      "approx": false,
      "note": "LED 12V용"
     },
     {
      "name": "채널 버튼 ▲▼",
      "item": "LED 메탈 푸쉬 스위치 링(파랑) [HX16-A3]",
      "qty": 2,
      "price": 4400,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1325031",
      "parts": [
       "e_buttons"
      ],
      "approx": false,
      "note": "모멘터리·5V LED 옵션 확인"
     },
     {
      "name": "각도 표시 OLED 1.3인치",
      "item": "아두이노 1.3인치 OLED 4핀 I2C 모듈 (WHITE) [VLT-OL002]",
      "qty": 1,
      "price": 9460,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961063",
      "parts": [
       "e_oled"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "조작 상자",
      "item": "Coms 하이박스 100x100x70 IP65",
      "qty": 1,
      "price": 2420,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016383262",
      "parts": [
       "e_panel"
      ],
      "approx": false,
      "note": "디바이스마트 하이박스는 재고 1개"
     }
    ],
    "total": 621130,
    "skip": {}
   }
  },
  "nema34d": {
   "stages": [
    {
     "n": 1,
     "title": "베이스와 밸러스트",
     "goal": "로봇이 올라설 평평하고 무거운 바닥을 만듭니다.",
     "steps": [
      "합판 18T 를 700 × 630 mm 로 재단합니다.",
      "바닥에 수평 조절 발을 달거나 수평인 자리를 고릅니다.",
      "뒤쪽 좌우에 밸러스트(추·모래주머니)를 고정합니다."
     ],
     "check": [
      "수평계로 앞뒤·좌우 수평 확인",
      "손으로 밀어도 바닥판이 미끄러지지 않는지"
     ],
     "extras": [
      {
       "name": "수평 조절 발 (선택)",
       "buyKeyword": "수평조절발 M8",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=leveling%20feet%20M8"
        }
       ]
      }
     ]
    },
    {
     "n": 2,
     "title": "기둥과 가새",
     "goal": "회전축을 받칠 기둥을 세우고 세 방향에서 버팁니다.",
     "steps": [
      "구조목 2×4 두 장을 본드와 나사로 겹쳐 길이 약 1,150 mm 기둥을 만듭니다.",
      "기둥을 베이스 뒤쪽 가운데에 세웁니다.",
      "좌우 가새 2개(약 590 mm)와 뒤 가새 1개(약 585 mm)로 기둥을 버팁니다."
     ],
     "check": [
      "기둥이 앞뒤·좌우로 수직인지 (수평계·다림추)",
      "기둥 꼭대기를 좌우로 밀었을 때 흔들림이 거의 없는지"
     ],
     "extras": [
      {
       "name": "목공 본드",
       "buyKeyword": "목공용 본드",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        }
       ]
      },
      {
       "name": "목재용 나사",
       "buyKeyword": "목재용 피스 75mm",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        }
       ]
      }
     ]
    },
    {
     "n": 3,
     "title": "틸트 브래킷",
     "goal": "축 유닛을 0~20도 기울일 수 있는 힌지를 만듭니다.",
     "steps": [
      "합판 12T 140 × 140 mm 측판 두 장을 겹쳐 놓고, M10 힌지 구멍과 원호 긴 구멍(힌지 구멍 중심에서 반지름 50 mm, 폭 7 mm, 0~20°)을 한 번에 뚫습니다.",
      "측판 두 장을 기둥 꼭대기 양옆에 붙입니다.",
      "M10 볼트를 끼웁니다 (아직 조이지 않음)."
     ],
     "check": [
      "볼트 중심 높이: 틸트 0도 모델 기준 지면에서 약 1,179 mm",
      "볼트가 좌우(스윙 방향)와 나란한지",
      "두 측판의 원호 구멍이 겹쳐 보았을 때 어긋나지 않는지"
     ],
     "extras": [
      {
       "name": "디지털 각도계 (틸트 맞춤)",
       "buyKeyword": "디지털 각도계 자석",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=digital%20angle%20gauge%20magnetic"
        }
       ]
      }
     ]
    },
    {
     "n": 4,
     "title": "축 유닛 (받침판과 베어링)",
     "goal": "회전축이 정확히 일직선으로 돌 자리를 만들고, 틸트 각도를 고정합니다.",
     "steps": [
      "받침판(89 × 230 mm) 아래에 틸트 블록을 붙이고 M10 볼트에 겁니다.",
      "KP08 베어링 두 개를 140 mm 간격으로 받침판 위에 올립니다.",
      "8 mm 봉을 두 베어링에 끼운 채로 베어링 나사를 조입니다 (정렬 맞춤).",
      "받침판 양옆(힌지 볼트에서 뒤로 40 mm, 위로 31 mm)에 M6 인서트 너트를 박고, 측판의 원호 구멍으로 손잡이 볼트를 끼웁니다.",
      "디지털 각도계를 받침판 위에 올려 0·10·20° 중 하나로 맞추고 손잡이 볼트를 조입니다."
     ],
     "check": [
      "봉을 손가락으로 돌렸을 때 걸림 없이 도는지",
      "틸트 0도에서 받침판이 수평인지",
      "손잡이 볼트를 조인 뒤 받침판 뒤를 눌러도 각도가 바뀌지 않는지"
     ],
     "extras": [
      {
       "name": "M6 인서트 너트 (나무용)",
       "buyKeyword": "M6 인서트 너트 목재용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20threaded%20insert%20wood"
        }
       ]
      }
     ]
    },
    {
     "n": 5,
     "title": "회전축과 어깨 바",
     "goal": "유일한 관절인 회전축에 어깨 바를 답니다.",
     "steps": [
      "8 mm 연마봉(약 280 mm)의 플랜지·풀리·커플링 자리에 줄로 D컷(평면, 깊이 약 0.5 mm)을 냅니다.",
      "앞 칼라, GT2 풀리, 뒤 칼라를 차례로 끼우며 회전축을 두 베어링에 넣고, 칼라로 앞뒤 움직임을 없앱니다.",
      "플랜지 커플링을 어깨 바(30 × 40 × 400 mm) 가운데에 나사로 고정합니다.",
      "플랜지를 회전축 앞쪽 끝 D컷에 맞춰 고정합니다."
     ],
     "check": [
      "회전축 높이: 틸트 0도에서 지면에서 약 1,234 mm",
      "어깨 바를 손으로 돌렸을 때 부드럽게 도는지",
      "칼라를 조인 뒤 축이 앞뒤로 밀리지 않는지",
      "셋스크루가 모두 D컷 평면에 닿아 있는지 (둥근 면에 조이면 큰 토크에 미끄러짐)"
     ],
     "extras": [
      {
       "name": "평줄 (D컷 가공)",
       "buyKeyword": "평줄 철공용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        }
       ]
      },
      {
       "name": "나사 고정제 (중강도)",
       "buyKeyword": "나사 고정제 록타이트 243",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        }
       ]
      }
     ]
    },
    {
     "n": 6,
     "title": "팔 삼각형과 그립 클램프",
     "goal": "어깨·두 팔·손이 하나의 단단한 삼각형이 되게 합니다.",
     "steps": [
      "팔 링크 두 개(20 × 30 × 약 580 mm)를 어깨 바에 M6 볼트로 답니다 (볼트 간격 320 mm).",
      "두 팔 아래 끝을 그립 클램프에 모아 고정합니다.",
      "두 팔 중간에 가로 보강대(200 mm)를 붙입니다. 이음부는 본드 + M6 볼트 4세트."
     ],
     "check": [
      "회전축에서 클램프 중심까지 540 mm",
      "클램프가 회전축 바로 아래에 오는지 (좌우 대칭이어야 정지 자세가 0도)",
      "삼각형을 비틀어도 이음부가 놀지 않는지"
     ],
     "extras": [
      {
       "name": "M6 볼트·와셔·너트 4세트",
       "buyKeyword": "M6 볼트 너트 와셔 세트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%20nut%20washer%20set"
        }
       ]
      }
     ]
    },
    {
     "n": 7,
     "title": "퍼터 장착과 진자 시험",
     "goal": "퍼터를 물리고, 손으로 들었다 놓아 진자 퍼팅을 시험합니다.",
     "steps": [
      "34인치 퍼터 그립을 고무 시트와 함께 클램프에 물리고 M6 볼트 + 나비너트로 조입니다.",
      "라이각 70도로 헤드가 바닥과 나란하고, 헤드 바닥과 지면 사이가 5 mm 가 되게 맞춥니다.",
      "3 m 지점에 홀 표시를 하고, 퍼터를 20도 들어 올렸다가 놓아 공을 칩니다."
     ],
     "check": [
      "놓으면 저절로 0도로 돌아와 멈추는지",
      "스윙 중 헤드가 바닥에 닿지 않는지",
      "20도에서 공이 굴러간 거리 (시뮬레이션: 스팀프 10 그린에서 약 2.6 m)"
     ],
     "extras": [
      {
       "name": "M6 나비너트",
       "buyKeyword": "M6 나비너트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20wing%20nut"
        }
       ]
      },
      {
       "name": "고무 시트 2T",
       "buyKeyword": "고무판 2T",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        }
       ]
      }
     ]
    },
    {
     "n": 8,
     "title": "백스윙 걸쇠와 서보",
     "goal": "진자를 백스윙 각도에 걸어 두었다가, 서보가 걸쇠를 열면 중력으로 칩니다.",
     "steps": [
      "각도판을 받침판 앞쪽에 세우고, 어깨 바 오른쪽 끝(축에서 170 mm)에 걸림 핀을 답니다.",
      "걸쇠를 원하는 각도 구멍(예: 20°)에 꽂습니다. 진자를 들어 올리면 핀이 걸쇠에 걸려 멈춥니다.",
      "걸쇠 옆 각도판 뒤쪽에 서보를 달고, 서보 혼과 걸쇠를 연결 막대로 잇습니다.",
      "아직 전원 없이 시험합니다: 진자를 걸어 두고, 서보 혼을 손으로 돌려 걸쇠를 열어 공을 칩니다."
     ],
     "check": [
      "진자를 들면 걸쇠가 소리 나게 확실히 걸리는지",
      "서보 혼을 조금만 돌려도 걸쇠가 열리는지 (서보 힘보다 훨씬 작은 힘)",
      "걸쇠가 열린 뒤 핀이 걸리지 않고 지나가는지",
      "열린 걸쇠가 스프링으로 다시 닫히는지"
     ],
     "extras": [
      {
       "name": "걸쇠 복귀 스프링",
       "buyKeyword": "압축 스프링 소형",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=small%20compression%20spring"
        }
       ]
      },
      {
       "name": "서보 브래킷",
       "buyKeyword": "MG996R 서보 브래킷",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo%20bracket"
        }
       ]
      }
     ]
    },
    {
     "n": 9,
     "title": "모터와 엔코더 (직결) — NEMA 34",
     "goal": "모터를 회전축에 직결하고, 회전축 위에 엔코더를 따로 달아 진자 각도를 잽니다.",
     "steps": [
      "받침판 뒤 끝에 모터 고정판(합판 18T 120 × 120 mm)을 세우고 모터 돌출부 구멍을 회전축과 일직선으로 냅니다.",
      "NEMA 34 모터를 고정하고 모터 축 ↔ 8 mm 커플링으로 회전축과 잇습니다. 두 축 끝이 커플링 안에서 2~3 mm 떨어지게 합니다.",
      "두 베어링 사이 받침판에 엔코더 지지대를 세우고, 회전축 위 59 mm 에 600P/R 엔코더를 답니다.",
      "5단계에서 끼워 둔 회전축 GT2 풀리와 엔코더 풀리를 GT2 벨트(폭 6 mm, 둘레 약 158 mm)로 잇고 지지대의 긴 구멍으로 장력을 맞춥니다.",
      "모터가 무거우므로 받침판 뒤쪽 아래에 각재를 덧대고, 틸트 손잡이 볼트를 단단히 조입니다."
     ],
     "check": [
      "35° 까지 들어 올려 1초 이상 버티는지 (회전축 약 4.7 N·m)",
      "오픈루프 모터라 들어 올리는 동안 '딱' 소리(스텝 누락)가 나지 않는지, 엔코더 각도와 스텝 수가 맞는지",
      "모터 힘을 푼 상태(ENA 끔)에서 손으로 돌렸을 때 저항이 작은지. 크면 중력 릴리스가 약해지므로 전자 클러치를 검토 (문서 02)",
      "커플링의 축심이 어긋나 덜컹거리지 않는지",
      "진자를 1° 움직이면 엔코더가 약 6.7 카운트(4체배) 바뀌는지"
     ],
     "extras": [
      {
       "name": "M6 볼트·와셔 (NEMA 34 고정)",
       "buyKeyword": "M6 20mm 육각볼트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%2020mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%2020mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%2020mm%20hex%20bolt"
        }
       ]
      }
     ]
    },
    {
     "n": 10,
     "title": "전원과 비상정지 (보조배터리)",
     "goal": "보조배터리의 PD 20V 를 승압해 모터 드라이버에, 강압해 제어 장치에 주고, 언제든 모터를 끊을 수 있게 합니다.",
     "steps": [
      "보조배터리, PD 트리거 보드, 퓨즈, 승압·강압 컨버터를 베이스 앞쪽 왼편에, 비상정지 상자를 앞쪽 오른편에 고정합니다.",
      "PD 트리거를 20V 로 맞추고, 테스터로 20V 가 나오는지 먼저 확인합니다.",
      "승압 컨버터에 20V 를 넣고 출력을 48V 로 맞춥니다. 드라이버를 연결하기 전에 테스터로 확인합니다.",
      "모터 드라이버를 기둥 뒷면에 붙이고 모터 선 4가닥(A+ A− B+ B−)을 연결합니다. 전류 딥스위치를 모터 정격에 맞춥니다.",
      "배선도대로 20V → 퓨즈 → 비상정지 접점1 → 승압 컨버터(48V) → 드라이버 V+ 로 잇고, 드라이버 입력에 1000 µF 100V 콘덴서를 극성에 맞게 답니다.",
      "강압 컨버터 출력을 5.1V 로 맞춘 뒤 아두이노·서보 전원으로 씁니다."
     ],
     "check": [
      "전원을 넣기 전에 테스터로 20V·48V·5V 극성과 단락 확인",
      "비상정지를 누르면 드라이버 전원이 꺼지는지",
      "대기 상태로 몇 분 두어도 보조배터리가 저절로 꺼지지 않는지",
      "모터를 갑자기 움직여도 아두이노가 리셋되지 않는지",
      "시험 중에는 보조배터리를 충전하면서 쓰지 않기 (충전 전환 순간 출력이 끊길 수 있음)",
      "배선이 흔들리는 진자·퍼터에 닿지 않는지",
      "NEMA 34 는 전류가 커서 65 W 보조배터리가 꺼질 수 있습니다. 100 W 급 보조배터리나 콘센트 전원(SMPS 48V)을 쓰세요."
     ],
     "extras": [
      {
       "name": "USB-C 케이블 (PD 100W, e-marker)",
       "buyKeyword": "USB C 케이블 100W",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20cable%20100W"
        }
       ]
      },
      {
       "name": "케이블 타이",
       "buyKeyword": "케이블 타이",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        }
       ]
      },
      {
       "name": "콘센트 전원으로 쓸 때: SMPS 48V",
       "buyKeyword": "SMPS 48V",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=SMPS%2048V"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=SMPS%2048V"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=SMPS%2048V"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=SMPS%2048V"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=48V%20power%20supply"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도: 보조배터리, PD 트리거, 퓨즈, 비상정지, 승압 컨버터, 폐루프 드라이버, 모터, 강압 컨버터, 아두이노, 엔코더, 적외선 센서, 원점 센서, 서보"
     }
    },
    {
     "n": 11,
     "title": "아두이노와 센서",
     "goal": "아두이노가 공을 감지하고, 걸쇠를 열고, 모터와 센서를 다루게 합니다.",
     "steps": [
      "아두이노를 기둥 뒷면 드라이버 위에 붙입니다.",
      "적외선 센서를 공 자리 바로 아래 매트에 묻고(투명 아크릴 창), 원점 센서를 각도판 0° 자리에 답니다.",
      "아래 핀 배치표대로 연결합니다. 엔코더 A·B 는 풀업이 필요합니다 (내부 풀업, 노이즈가 있으면 4.7 kΩ 외부 풀업).",
      "적외선 센서의 감도 나사를 돌려, 공을 올리면 켜지고 공을 치우면 꺼지게 맞춥니다.",
      "동작 순서: ① 전원을 켜면 원점 센서로 0° 를 찾음 → ② 모터로 진자를 들어 걸쇠에 걸고 모터 힘을 풂(ENA) → ③ 적외선 센서가 공을 1.5초 동안 계속 감지 → ④ 서보로 걸쇠를 열어 중력으로 퍼팅 → ⑤ 서보 복귀, 다음 공을 기다림"
     ],
     "check": [
      "공을 놓고 1.5초 뒤에 퍼팅하는지, 그 전에 공을 치우면 취소되는지",
      "손을 센서 위로 스치기만 해서는 퍼팅하지 않는지",
      "원점 찾기: 전원을 켜면 진자가 천천히 움직여 원점 센서에서 0° 를 잡는지",
      "비상정지를 누르면 D9 가 HIGH 가 되고 펄스와 서보가 멈추는지",
      "엔코더 각도와 각도기로 잰 각도 차이가 0.5° 이내인지"
     ],
     "extras": [
      {
       "name": "점퍼선",
       "buyKeyword": "점퍼선 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=dupont%20jumper%20wire"
        }
       ]
      },
      {
       "name": "4.7kΩ 저항",
       "buyKeyword": "저항 4.7K",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=4.7k%20resistor"
        }
       ]
      },
      {
       "name": "투명 아크릴 판 2T (센서 창)",
       "buyKeyword": "아크릴판 2T 투명",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        }
       ]
      },
      {
       "name": "나사 단자 실드 (선택)",
       "buyKeyword": "아두이노 우노 터미널 실드",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=arduino%20uno%20screw%20terminal%20shield"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도"
     },
     "table": {
      "head": [
       "아두이노 핀",
       "연결",
       "설정과 쓰임"
      ],
      "rows": [
       [
        "D2",
        "축 엔코더 A (초록)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D3",
        "축 엔코더 B (흰색)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D4",
        "적외선 공 감지 센서 DO",
        "공이 있으면 LOW, 1.5초 연속이면 퍼팅"
       ],
       [
        "D5",
        "드라이버 PUL+",
        "스텝 펄스 출력"
       ],
       [
        "D6",
        "드라이버 DIR+",
        "방향 출력"
       ],
       [
        "D7",
        "드라이버 ENA+",
        "모터 힘 풀기 (걸쇠가 잡은 뒤, 중력 릴리스)"
       ],
       [
        "D8",
        "원점 센서 OUT",
        "스윙 0° 감지"
       ],
       [
        "D9",
        "비상정지 접점2 (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 HIGH → 즉시 정지"
       ],
       [
        "D10",
        "걸쇠 서보 SIG",
        "서보 제어 (걸쇠 열기·닫기)"
       ],
       [
        "D11",
        "안전 스위치 (다른 쪽은 GND)",
        "INPUT_PULLUP, 켜면 LOW → 모터 동작 허용"
       ],
       [
        "A0",
        "채널 버튼 ▲ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A1",
        "채널 버튼 ▼ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A4 (SDA)",
        "TF-Luna 3번 핀 SDA, OLED SDA",
        "I2C 데이터 (TF-Luna 0x10, OLED 0x3C)"
       ],
       [
        "A5 (SCL)",
        "TF-Luna 4번 핀 SCL, OLED SCL",
        "I2C 클록"
       ],
       [
        "5V",
        "엔코더 VCC, 적외선 센서 VCC, 원점 센서 VCC, TF-Luna 1번 핀",
        "센서 전원 (서보는 강압 5V 에서 직접)"
       ],
       [
        "3.3V",
        "OLED VCC",
        "I2C 풀업을 3.3V 로 둠 (TF-Luna 통신 전압)"
       ],
       [
        "GND",
        "모든 센서·서보·스위치 GND, TF-Luna 2번·5번 핀, 드라이버 PUL−·DIR−·ENA−, 강압 컨버터 GND",
        "공통 접지 (TF-Luna 5번 핀 GND = I2C 모드)"
       ],
       [
        "5V 핀 / USB",
        "강압 컨버터 5V / 컴퓨터 USB",
        "평소 전원은 강압 5V, USB 는 프로그램을 올릴 때만"
       ]
      ]
     }
    },
    {
     "n": 12,
     "title": "거리 센서와 조작부 (자동 퍼팅)",
     "goal": "TF-Luna 로 홀까지 거리를 재고, 그 거리에 맞는 백스윙으로 스스로 퍼팅합니다. 조작 상자에서 안전 스위치를 켜고 채널을 고릅니다.",
     "steps": [
      "거리 센서 지지대를 틸트 측판에 붙이고, 끝 받침에 TF-Luna 를 머리 왼쪽(홀 쪽)에 렌즈가 홀을 수평으로 보게 답니다. 5번 핀(CFG)을 GND 에 이어 I2C 모드로 씁니다.",
      "조작 상자(100 × 100 × 70)를 베이스 뒤 오른쪽에 고정하고, 윗면에 OLED 창, 안전 스위치, 채널 버튼 ▲▼ 구멍을 냅니다. 상자 선은 기둥 뒷면을 따라 아두이노로 보냅니다.",
      "핀 배치표대로 잇습니다. TF-Luna 와 OLED 는 I2C(A4·A5)를 같이 쓰고, OLED 전원은 3.3V 입니다. 안전 스위치는 D11, 채널 버튼은 A0·A1 입니다.",
      "홀에 깃대나 흰 표적판을 세워 TF-Luna 가 그것까지의 거리를 재게 합니다. 센서와 공 자리의 앞뒤 차이(약 8 cm)는 프로그램에서 빼 줍니다.",
      "자동 퍼팅 순서: ① 안전 스위치를 켬 (꺼져 있으면 모터가 움직이지 않음) → ② TF-Luna 로 홀까지 거리를 잼 → ③ 고른 채널의 보정표에서 백스윙 각도를 골라 OLED 에 거리·채널·각도를 표시 → ④ 모터로 진자를 그 각도까지 들어 유지 → ⑤ 적외선 센서가 공을 1.5초 감지하면 모터 힘을 풀어 중력으로 치거나(중력 릴리스), 모터로 침(모터 구동)",
      "자동 퍼팅에서는 각도가 매번 바뀌므로 걸쇠를 젖혀 두고 모터로 유지합니다. 모터가 유지하는 동안 10~20 W 를 쓰므로 배터리 시간이 줄어듭니다."
     ],
     "check": [
      "TF-Luna 가 3 m 깃대까지 거리를 ±6 cm 안으로 재는지 (OLED 로 확인)",
      "안전 스위치를 끄면 모터가 움직이지 않는지",
      "▲▼ 로 채널이 바뀌고 OLED 에 표시되는지",
      "백스윙 10~35° 에서 각도별 거리를 재서 채널별 보정표를 만들었는지",
      "비상정지가 눌리면 진자가 멈춘 채 있는지",
      "보조배터리 한 번 충전으로 몇 시간 쓰는지 기록"
     ],
     "extras": [
      {
       "name": "홀 깃대 (거리 측정 표적)",
       "buyKeyword": "퍼팅 연습 깃대",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20green%20flag"
        }
       ]
      },
      {
       "name": "M3 볼트·스페이서 (센서·OLED 고정)",
       "buyKeyword": "M3 볼트 스페이서 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M3%20standoff%20kit"
        }
       ]
      },
      {
       "name": "케이블 글랜드 (조작 상자 선 구멍)",
       "buyKeyword": "케이블 글랜드 PG7",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=cable%20gland%20PG7"
        }
       ]
      }
     ]
    },
    {
     "n": 13,
     "title": "외형 커버 (완성)",
     "goal": "사람 모습의 커버를 씌워 완성합니다. 기능에는 필요 없는 선택 단계입니다.",
     "steps": [
      "머리·배·골반·다리·신발은 고정부(기둥, 베이스, 거리 센서 지지대)에 붙입니다.",
      "가슴·팔·손 커버는 흔들리는 부분에 붙으므로 가벼운 폼으로 만듭니다.",
      "배와 골반 커버는 뒤쪽을 여닫게 만들어 제어 보드와 배선에 손이 닿게 합니다.",
      "커버를 단 뒤 흔들리는 부분의 무게를 다시 재서 모델에 반영하고, 보정표를 다시 확인합니다."
     ],
     "check": [
      "커버가 스윙 중 기둥·가새·각도판·서보에 닿지 않는지",
      "커버를 단 뒤에도 정지 자세가 0도인지 (좌우 무게 균형)",
      "머리 커버가 거리 센서의 렌즈를 가리지 않는지"
     ],
     "extras": [
      {
       "name": "티셔츠·바지 (어린이 큰 치수 등)",
       "buyKeyword": "골프 티셔츠",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        }
       ]
      },
      {
       "name": "골프 모자",
       "buyKeyword": "골프 모자",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20cap"
        }
       ]
      }
     ]
    }
   ],
   "parts": [
    {
     "id": "base",
     "stage": 1,
     "kind": "나무 부재",
     "name": "베이스 판",
     "geoms": [
      "base"
     ],
     "spec": "합판 18T",
     "size": "700 × 630 mm",
     "qty": "1",
     "note": "로봇 전체가 올라서는 바닥판입니다. 앞쪽 끝은 공에서 약 90 mm 떨어집니다."
    },
    {
     "id": "ballast",
     "stage": 1,
     "kind": "기성 부품",
     "name": "밸러스트",
     "geoms": [
      "ballast_left",
      "ballast_right"
     ],
     "spec": "추 또는 모래주머니",
     "size": "약 160 × 140 × 60 mm",
     "qty": "2",
     "note": "베이스 뒤쪽 좌우에 놓아 스윙할 때 로봇이 흔들리거나 밀리지 않게 합니다.",
     "buyKeyword": "모래주머니 웨이트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=sandbag%20weight"
      }
     ]
    },
    {
     "id": "column",
     "stage": 2,
     "kind": "나무 부재",
     "name": "기둥",
     "geoms": [
      "column"
     ],
     "spec": "구조목 2×4 두 겹 (76 × 89)",
     "size": "길이 약 1,150 mm",
     "qty": "1조",
     "note": "회전축 유닛을 받치는 등뼈입니다. 두 장을 본드와 나사로 겹쳐 붙입니다."
    },
    {
     "id": "brace_side",
     "stage": 2,
     "kind": "나무 부재",
     "name": "좌우 가새",
     "geoms": [
      "brace_left",
      "brace_right"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 590 mm",
     "qty": "2",
     "note": "기둥 아래쪽을 좌우에서 버팁니다. 스윙 방향(좌우)으로 기둥이 흔들리는 것을 막는 가장 중요한 보강재입니다."
    },
    {
     "id": "brace_rear",
     "stage": 2,
     "kind": "나무 부재",
     "name": "뒤 가새",
     "geoms": [
      "brace_rear"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 585 mm",
     "qty": "1",
     "note": "기둥이 앞뒤로 기우는 것을 막습니다."
    },
    {
     "id": "tilt_cheek",
     "stage": 3,
     "kind": "나무 부재",
     "name": "틸트 측판",
     "geoms": [
      "tilt_cheek_left",
      "tilt_cheek_right"
     ],
     "spec": "합판 12T",
     "size": "140 × 140 mm",
     "qty": "2",
     "note": "기둥 꼭대기 양옆에 붙여 틸트 힌지 볼트를 받칩니다."
    },
    {
     "id": "tilt_bolt",
     "stage": 3,
     "kind": "기성 부품",
     "name": "틸트 힌지 볼트",
     "geoms": [
      "tilt_bolt"
     ],
     "spec": "M10 볼트·너트",
     "size": "길이 약 130 mm 이상",
     "qty": "1",
     "note": "측판 두 장을 관통하는 힌지입니다. 축 유닛이 이 볼트를 중심으로 0~20도 기울어집니다.",
     "buyKeyword": "M10 육각볼트 130mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M10%20hex%20bolt%20130mm"
      }
     ]
    },
    {
     "id": "tilt_slot",
     "stage": 3,
     "kind": "제작 부품",
     "name": "틸트 고정 원호 구멍",
     "geoms": [],
     "spec": "측판에 뚫는 원호 긴 구멍, 폭 7 mm",
     "size": "힌지 볼트 중심에서 반지름 약 50 mm, 0~20°",
     "qty": "2",
     "note": "두 측판을 겹쳐 한 번에 뚫습니다. 4단계의 손잡이 볼트가 이 구멍을 지나 받침판을 잡아, 스윙 반동에도 틸트 각도가 밀리지 않게 합니다."
    },
    {
     "id": "shelf",
     "stage": 4,
     "kind": "나무 부재",
     "name": "받침판",
     "geoms": [
      "shelf"
     ],
     "spec": "합판 18T",
     "size": "89 × 230 mm",
     "qty": "1",
     "note": "베어링 두 개와 모터를 한 판 위에 올려 축 정렬을 유지합니다."
    },
    {
     "id": "tilt_block",
     "stage": 4,
     "kind": "나무 부재",
     "name": "틸트 블록",
     "geoms": [
      "tilt_block"
     ],
     "spec": "각재",
     "size": "89 × 60 × 34 mm",
     "qty": "1",
     "note": "받침판 아래에 붙어 틸트 힌지 볼트에 걸립니다."
    },
    {
     "id": "bearing",
     "stage": 4,
     "kind": "기성 부품",
     "name": "필로우 블록 베어링",
     "geoms": [
      "bearing_front",
      "bearing_rear"
     ],
     "spec": "KP08 (축 지름 8 mm)",
     "size": "간격 140 mm",
     "qty": "2",
     "note": "회전축을 앞뒤 두 곳에서 받칩니다. 두 베어링 구멍이 일직선이어야 축이 걸림 없이 돕니다.",
     "buyKeyword": "KP08 필로우블록 베어링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=KP08%20pillow%20block%20bearing"
      }
     ]
    },
    {
     "id": "tilt_knob",
     "stage": 4,
     "kind": "기성 부품",
     "name": "틸트 고정 손잡이 볼트",
     "geoms": [
      "tilt_knob_left",
      "tilt_knob_right"
     ],
     "spec": "M6 손잡이 볼트(노브) + 받침판 옆면 M6 인서트 너트",
     "size": "볼트 길이 약 30 mm",
     "qty": "2",
     "note": "측판의 원호 구멍을 지나 받침판 옆면의 인서트 너트에 조입니다. 풀면 틸트를 바꾸고, 조이면 각도가 고정됩니다.",
     "buyKeyword": "M6 손잡이 볼트 노브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20knob%20bolt"
      }
     ]
    },
    {
     "id": "axle",
     "stage": 5,
     "kind": "기성 부품",
     "name": "회전축",
     "geoms": [
      "axle"
     ],
     "spec": "8 mm 연마봉, 풀리·커플링·플랜지 자리에 D컷(평면)",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "로봇에서 유일하게 도는 관절입니다. 어깨·팔·퍼터 전체가 이 축 하나로 흔들립니다. 셋스크루는 D컷 평면에 조여야 최대 약 5 N·m 의 토크에도 미끄러지지 않습니다.",
     "buyKeyword": "8mm 연마봉 300mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20linear%20shaft%20300mm"
      }
     ]
    },
    {
     "id": "collar",
     "stage": 5,
     "kind": "기성 부품",
     "name": "샤프트 칼라",
     "geoms": [
      "collar_front",
      "collar_rear"
     ],
     "spec": "8 mm 축용 칼라 (셋스크루형)",
     "size": "외경 약 18 mm",
     "qty": "2",
     "note": "두 베어링 바깥쪽에 끼워 회전축이 앞뒤로 밀리지 않게 합니다.",
     "buyKeyword": "샤프트 칼라 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shaft%20collar%208mm"
      }
     ]
    },
    {
     "id": "flange",
     "stage": 5,
     "kind": "기성 부품",
     "name": "플랜지 커플링",
     "geoms": [
      "flange"
     ],
     "spec": "8 mm 축용 플랜지",
     "size": "지름 약 40 mm",
     "qty": "1",
     "note": "회전축을 어깨 바에 나사로 고정합니다.",
     "buyKeyword": "8mm 축 플랜지 커플링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20rigid%20flange%20coupling"
      }
     ]
    },
    {
     "id": "shoulder_bar",
     "stage": 5,
     "kind": "나무 부재",
     "name": "어깨 바",
     "geoms": [
      "shoulder_bar"
     ],
     "spec": "각재 30 × 40",
     "size": "길이 400 mm",
     "qty": "1",
     "note": "사람의 양 어깨에 해당합니다. 가운데에 플랜지, 양 끝 가까이에 팔이 붙습니다."
    },
    {
     "id": "axle_pulley",
     "stage": 5,
     "kind": "기성 부품",
     "name": "엔코더 구동 풀리",
     "geoms": [
      "axle_pulley"
     ],
     "spec": "GT2 20T, 구멍 8 mm, 벨트 폭 6 mm 용",
     "size": "피치 지름 약 12.7 mm",
     "qty": "1",
     "note": "두 베어링 사이 회전축에 끼웁니다. 축을 베어링에 넣을 때 미리 끼워 두어야 합니다. 9단계에서 엔코더와 벨트로 잇습니다.",
     "buyKeyword": "GT2 풀리 20T 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20pulley%2020T%208mm%20bore"
      }
     ]
    },
    {
     "id": "arm",
     "stage": 6,
     "kind": "나무 부재",
     "name": "팔 링크",
     "geoms": [
      "arm_left",
      "arm_right"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 약 580 mm",
     "qty": "2",
     "note": "어깨 바와 그립 클램프를 이어 삼각형을 만듭니다. 위쪽 볼트 간격은 320 mm 입니다."
    },
    {
     "id": "crossbar",
     "stage": 6,
     "kind": "나무 부재",
     "name": "가로 보강대",
     "geoms": [
      "crossbar"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 200 mm",
     "qty": "1",
     "note": "두 팔 중간을 이어 삼각형이 비틀리지 않게 합니다."
    },
    {
     "id": "grip_clamp",
     "stage": 6,
     "kind": "나무 부재",
     "name": "그립 클램프",
     "geoms": [
      "grip_clamp"
     ],
     "spec": "단단한 나무 블록 두 쪽",
     "size": "합쳐서 80 × 60 × 100 mm",
     "qty": "1조",
     "note": "퍼터 그립을 물어 잡는 '손'입니다. 회전축에서 클램프 중심까지 540 mm. M6 볼트와 나비너트, 고무 시트로 조입니다."
    },
    {
     "id": "putter",
     "stage": 7,
     "kind": "기성 부품",
     "name": "퍼터",
     "geoms": [
      "putter_grip",
      "putter_shaft",
      "putter_head"
     ],
     "spec": "34인치, 라이각 70도",
     "size": "헤드 350 g, 샤프트 110 g, 그립 60 g (모델 값)",
     "qty": "1",
     "note": "일반 퍼터를 그대로 씁니다. 클램프에 물렸을 때 헤드 바닥과 지면 사이가 5 mm 가 되게 높이를 맞춥니다.",
     "buyKeyword": "퍼터 34인치",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putter%2034%20inch"
      }
     ]
    },
    {
     "id": "ball",
     "stage": 7,
     "kind": "시험 용품",
     "name": "골프공",
     "geoms": [
      "ball",
      "ball_stripe"
     ],
     "spec": "일반 골프공",
     "size": "지름 42.67 mm, 45.93 g",
     "qty": "1",
     "note": "어드레스에서 페이스와 공 사이를 약 2 mm 띄웁니다.",
     "buyKeyword": "골프공",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20ball"
      }
     ]
    },
    {
     "id": "target",
     "stage": 7,
     "kind": "시험 용품",
     "name": "홀 표시",
     "geoms": [
      "target",
      "target_line"
     ],
     "spec": "그린 위 표시 (테이프 등)",
     "size": "3 m 지점, 지름 108 mm",
     "qty": "1",
     "note": "거리 시험용 표시입니다. 시뮬레이션에서는 공이 떨어지지 않습니다.",
     "buyKeyword": "퍼팅 매트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20mat"
      }
     ]
    },
    {
     "id": "t_angle",
     "stage": 8,
     "kind": "제작 부품",
     "name": "백스윙 각도판",
     "geoms": [
      "t_angle_plate"
     ],
     "spec": "합판 12T 부채꼴, 10~35° 를 5° 간격으로 구멍",
     "size": "반지름 약 130~220 mm (모델)",
     "qty": "1",
     "note": "받침판 앞쪽에 세워 고정합니다. 걸쇠와 서보를 원하는 각도 구멍에 달아 백스윙 각도를 정합니다. 0° 자리에는 원점 센서가 붙습니다."
    },
    {
     "id": "t_catch_pin",
     "stage": 8,
     "kind": "기성 부품",
     "name": "걸림 핀",
     "geoms": [
      "t_catch_pin"
     ],
     "spec": "M6 볼트 (어깨 바 오른쪽 끝)",
     "size": "회전축에서 170 mm",
     "qty": "1",
     "note": "진자를 들어 올리면 이 핀이 각도판 쪽으로 내려가 걸쇠에 걸립니다. 무게가 작아 스윙에는 거의 영향이 없습니다.",
     "buyKeyword": "M6 육각볼트 50mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%2050mm"
      }
     ]
    },
    {
     "id": "t_latch",
     "stage": 8,
     "kind": "제작 부품",
     "name": "걸쇠",
     "geoms": [
      "t_latch",
      "t_latch_pin"
     ],
     "spec": "알루미늄 판 3T 또는 단단한 나무, 경사면 + 복귀 스프링",
     "size": "약 28 × 18 × 14 mm",
     "qty": "1",
     "note": "핀이 내려오면 경사면으로 밀려 열렸다가 스프링으로 닫혀 핀을 잡습니다. 서보가 당기면 열립니다. 각도를 매번 바꾸는 자동 퍼팅에서는 젖혀서 고정해 둡니다.",
     "buyKeyword": "알루미늄 판 3T",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20plate%203mm"
      }
     ]
    },
    {
     "id": "e_servo",
     "stage": 8,
     "kind": "전자 부품",
     "name": "걸쇠 서보",
     "geoms": [
      "e_servo"
     ],
     "spec": "MG996R 정도 (메탈 기어, 5V)",
     "size": "약 41 × 20 × 43 mm",
     "qty": "1",
     "note": "아두이노 명령으로 걸쇠를 엽니다. 걸쇠를 여는 짧은 순간에만 힘을 써서 배터리 소모가 거의 없습니다. 전원은 강압 컨버터 5V 에서 직접 받습니다.",
     "buyKeyword": "MG996R 서보모터",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo"
      }
     ]
    },
    {
     "id": "t_servo_link",
     "stage": 8,
     "kind": "제작 부품",
     "name": "서보 연결 막대",
     "geoms": [
      "t_servo_link"
     ],
     "spec": "2 mm 강선(푸시로드) 또는 짧은 줄",
     "size": "길이 약 20 mm",
     "qty": "1",
     "note": "서보 혼과 걸쇠를 잇습니다. 걸쇠가 스프링으로 닫힐 수 있게 약간의 여유를 둡니다.",
     "buyKeyword": "RC 푸시로드 2mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=RC%20pushrod%202mm"
      }
     ]
    },
    {
     "id": "motor_plate",
     "stage": 9,
     "kind": "나무 부재",
     "name": "모터 고정판",
     "geoms": [
      "motor_plate"
     ],
     "spec": "합판 18T (모터가 무거움)",
     "size": "120 × 120 mm",
     "qty": "1",
     "note": "받침판 뒤 끝에 세워 모터를 회전축과 일직선으로 고정합니다. 가운데 구멍은 모터 앞 돌출부에 맞춥니다 (NEMA 34: 지름 73 mm, 볼트 간격 69.6 mm, 판매 도면 확인)."
    },
    {
     "id": "motor",
     "stage": 9,
     "kind": "기성 부품",
     "name": "모터",
     "geoms": [
      "motor"
     ],
     "spec": "모터뱅크 86각 바이폴라 스텝모터 NK3456S81 (81 kgf·cm = 7.9 N·m, 2상 1.8°)",
     "size": "86 × 86 mm, 길이 114 mm, 축 지름 판매 도면 확인 (86각은 보통 14 mm)",
     "qty": "1",
     "note": "회전축에 직결합니다. 7.9 N·m 로 백스윙 35° 에 붙잡아 두는 데 드는 4.7 N·m 를 넘고, 계산으로는 약 74° 까지 됩니다. 샘플3 폐루프 세트(8.5 N·m, 해외)와 힘이 거의 같으면서 디바이스마트에서 바로 살 수 있습니다. 오픈루프라 회전축 엔코더로 각도를 확인하고, 정격 전류를 판매자에게 확인해 DM860H 전류를 맞춥니다.",
     "buyKeyword": "NK3456S81",
     "buy": [
      {
       "shop": "디바이스마트 모터뱅크 NK3456S81 (상품)",
       "url": "https://www.devicemart.co.kr/goods/view?no=14262330",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=NK3456S81"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=NK3456S81"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=NK3456S81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=NK3456S81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=NEMA34%20stepper%208Nm"
      }
     ]
    },
    {
     "id": "coupling",
     "stage": 9,
     "kind": "기성 부품",
     "name": "축 커플링",
     "geoms": [
      "coupling"
     ],
     "spec": "조(jaw) 또는 디스크 커플링 (모터 축 지름) ↔ 8 mm, 클램프형",
     "size": "외경 약 32 mm",
     "qty": "1",
     "note": "모터 축과 회전축(8 mm)을 잇습니다. 모터 축 지름(보통 14 mm)을 판매 도면에서 확인해 고릅니다.",
     "buyKeyword": "커플링 14mm 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BB%A4%ED%94%8C%EB%A7%81%2014mm%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BB%A4%ED%94%8C%EB%A7%81%2014mm%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%ED%94%8C%EB%A7%81%2014mm%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%BB%A4%ED%94%8C%EB%A7%81%2014mm%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=jaw%20coupling%2014mm%208mm"
      }
     ]
    },
    {
     "id": "encoder",
     "stage": 9,
     "kind": "전자 부품",
     "name": "축 엔코더",
     "geoms": [
      "encoder",
      "encoder_shaft"
     ],
     "spec": "증분형 로터리 엔코더 600P/R (A·B 2상, 5~24V, 축 6 mm)",
     "size": "지름 약 38 mm",
     "qty": "1",
     "note": "모터가 회전축 뒤 끝에 직결되어 있으므로, 회전축 위 59 mm 에 따로 달고 GT2 벨트 1:1 로 돌립니다. 4체배하면 한 바퀴 2,400 카운트(약 0.15°)입니다.",
     "buyKeyword": "로터리 엔코더 600P/R",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=rotary%20encoder%20600%20P/R"
      }
     ]
    },
    {
     "id": "encoder_pulley",
     "stage": 9,
     "kind": "기성 부품",
     "name": "엔코더 풀리",
     "geoms": [
      "encoder_pulley"
     ],
     "spec": "GT2 20T, 구멍 6 mm, 벨트 폭 6 mm 용",
     "size": "피치 지름 약 12.7 mm",
     "qty": "1",
     "note": "엔코더 축에 끼웁니다.",
     "buyKeyword": "GT2 풀리 20T 6mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20pulley%2020T%206mm%20bore"
      }
     ]
    },
    {
     "id": "encoder_belt",
     "stage": 9,
     "kind": "기성 부품",
     "name": "엔코더 벨트",
     "geoms": [],
     "spec": "GT2 폐루프 벨트, 폭 6 mm",
     "size": "둘레 약 158 mm (중심 간격 59 mm)",
     "qty": "1",
     "note": "회전축 풀리와 엔코더 풀리를 잇습니다. 힘을 전달하지 않으므로 살짝 팽팽하면 됩니다.",
     "buyKeyword": "GT2 폐쇄형 벨트 158mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20closed%20loop%20belt%20158mm%206mm"
      }
     ]
    },
    {
     "id": "encoder_bracket",
     "stage": 9,
     "kind": "제작 부품",
     "name": "엔코더 지지대",
     "geoms": [
      "encoder_bracket",
      "encoder_bracket_leg_left",
      "encoder_bracket_leg_right"
     ],
     "spec": "합판 6T 또는 알루미늄 판, 다리 2개 (회전축 양옆으로 내려와 받침판에 고정)",
     "size": "판 50 × 50 mm, 높이 약 100 mm",
     "qty": "1",
     "note": "엔코더를 회전축 위에 붙잡습니다. 엔코더 구멍을 위아래 긴 구멍으로 내 벨트 장력을 맞춥니다.",
     "buyKeyword": "엔코더 브라켓",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%97%94%EC%BD%94%EB%8D%94%20%EB%B8%8C%EB%9D%BC%EC%BC%93"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%97%94%EC%BD%94%EB%8D%94%20%EB%B8%8C%EB%9D%BC%EC%BC%93"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=rotary%20encoder%20mounting%20bracket"
      }
     ]
    },
    {
     "id": "e_powerbank",
     "stage": 10,
     "kind": "전자 부품",
     "name": "보조배터리",
     "geoms": [
      "e_powerbank"
     ],
     "spec": "20000 mAh, USB-C PD 20V 3A 출력 (65W 이상 표시)",
     "size": "160 × 75 × 28 mm (Coms UB459)",
     "qty": "1",
     "note": "전체 전원입니다. 약 74 Wh 로 퍼팅 수천 번 분량입니다. 아두이노·센서는 1 W 남짓이라, 사용 시간은 주로 모터가 진자를 들고 있는 시간이 정합니다. 18~22.5W 제품은 20V 가 나오지 않아 안 됩니다.",
     "buyKeyword": "보조배터리 20000mAh PD 65W",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=power%20bank%2020000mAh%20PD%2065W"
      }
     ]
    },
    {
     "id": "e_pd_trigger",
     "stage": 10,
     "kind": "전자 부품",
     "name": "PD 트리거 보드",
     "geoms": [
      "e_pd_trigger"
     ],
     "spec": "USB-C PD 트리거, 20V 고정",
     "size": "약 25 × 18 mm",
     "qty": "1",
     "note": "보조배터리에 20V 를 요청해 일반 전선 단자로 꺼냅니다. 전압 선택 점퍼나 납땜 패드를 20V 로 맞춥니다.",
     "buyKeyword": "PD 트리거 보드 20V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20PD%20trigger%2020V"
      }
     ]
    },
    {
     "id": "e_fuse",
     "stage": 10,
     "kind": "전자 부품",
     "name": "퓨즈와 퓨즈 홀더",
     "geoms": [
      "e_fuse"
     ],
     "spec": "인라인 블레이드 퓨즈 홀더 + 5A 퓨즈 (샘플3·3-1은 7.5A)",
     "size": "약 30 × 12 mm",
     "qty": "1",
     "note": "PD 트리거 바로 뒤에 넣어, 배선이 합선되면 보조배터리와 드라이버를 보호합니다.",
     "buyKeyword": "인라인 블레이드 퓨즈 홀더",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=inline%20blade%20fuse%20holder"
      }
     ]
    },
    {
     "id": "e_buck",
     "stage": 10,
     "kind": "전자 부품",
     "name": "강압 컨버터",
     "geoms": [
      "e_buck"
     ],
     "spec": "DC-DC 20V → 5V, 5A",
     "size": "54 × 23 × 15 mm (XL4015 모듈)",
     "qty": "1",
     "note": "아두이노·센서·서보의 5V 를 만듭니다. 출력을 5.1V 로 맞춘 뒤 연결합니다. 같은 20V 에서 쓰므로 보조배터리의 저전류 자동 꺼짐을 피합니다.",
     "buyKeyword": "DC-DC 강압 컨버터 5V 5A",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DC-DC%20buck%20converter%205V%205A"
      }
     ]
    },
    {
     "id": "e_estop",
     "stage": 10,
     "kind": "전자 부품",
     "name": "비상정지 스위치",
     "geoms": [
      "e_estop_box",
      "e_estop_button"
     ],
     "spec": "버섯형 22 mm, NC 접점 2개",
     "size": "상자 70 × 70 mm",
     "qty": "1",
     "note": "누르면 모터 전원을 끊고 아두이노에 알립니다. 시험할 때는 늘 손이 닿는 곳에 둡니다.",
     "buyKeyword": "비상정지 스위치 22mm 2NC",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=emergency%20stop%20button%2022mm"
      }
     ]
    },
    {
     "id": "e_wires_power",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전원·모터 배선",
     "geoms": [],
     "spec": "USB-C 케이블(PD 100W 지원), 전선 18AWG, 모터 연장 케이블",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "20V 와 모터 선은 굵은 선을 쓰고, 기둥 뒷면을 따라 케이블 타이로 묶습니다. 흔들리는 진자에 걸리지 않게 합니다.",
     "buyKeyword": "전선 18AWG",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=18AWG%20wire"
      }
     ]
    },
    {
     "id": "e_boost",
     "stage": 10,
     "kind": "전자 부품",
     "name": "승압 컨버터",
     "geoms": [
      "e_boost"
     ],
     "spec": "DC-DC 승압, 입력 20V → 출력 48V, 150 W 이상",
     "size": "약 65 × 50 mm",
     "qty": "1",
     "note": "DM860H의 입력이 24V 이상이라 보조배터리 20V 를 바로 물릴 수 없습니다. 비상정지 뒤, 드라이버 앞에 넣고 출력을 48V (DM860H) 로 맞춥니다.",
     "buyKeyword": "DC-DC 승압 컨버터 150W",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DC-DC%20%EC%8A%B9%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%20150W"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DC%20DC%20boost%20converter%20150W"
      }
     ]
    },
    {
     "id": "e_capacitor",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전해 콘덴서",
     "geoms": [
      "e_capacitor"
     ],
     "spec": "1000 µF, 100V",
     "size": "지름 약 16 mm",
     "qty": "1",
     "note": "드라이버 입력(V+·GND)에 병렬로 달아, 모터가 갑자기 힘을 쓰거나 진자가 떨어지며 모터가 전기를 만들 때 전압 출렁임을 흡수합니다. 승압한 전압보다 정격이 충분히 높아야 합니다. 극성(−)을 꼭 확인합니다.",
     "buyKeyword": "전해 콘덴서 1000uF 100V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%20100V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%20100V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%20100V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%20100V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=electrolytic%20capacitor%201000uF%20100V"
      }
     ]
    },
    {
     "id": "e_driver",
     "stage": 10,
     "kind": "전자 부품",
     "name": "모터 드라이버",
     "geoms": [
      "e_driver"
     ],
     "spec": "렉스봇 DM860H 스텝모터 드라이버 (최대 7.2 A, 입력 DC 24V 이상, 판매 페이지 확인)",
     "size": "약 151 × 97 × 48 mm (판매 도면 확인)",
     "qty": "1",
     "note": "아두이노의 펄스(PUL)·방향(DIR)·사용(ENA) 신호로 모터를 돌립니다. 전류 딥스위치를 모터 정격에 맞추고, 신호 전압(5V)을 설명서에서 확인합니다. 모터 세트가 아니므로 따로 삽니다.",
     "buyKeyword": "DM860H 스텝 드라이버",
     "buy": [
      {
       "shop": "디바이스마트 렉스봇 DM860H (상품)",
       "url": "https://www.devicemart.co.kr/goods/view?no=16095900",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DM860H%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DM860H%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DM860H%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DM860H%20%EC%8A%A4%ED%85%9D%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DM860H%20stepper%20driver"
      }
     ]
    },
    {
     "id": "e_arduino",
     "stage": 11,
     "kind": "전자 부품",
     "name": "아두이노 우노",
     "geoms": [
      "e_arduino"
     ],
     "spec": "Arduino Uno R3 (호환 보드 가능)",
     "size": "68.6 × 53.4 mm",
     "qty": "1",
     "note": "모터 펄스를 만들고, 엔코더·적외선 공 감지·원점 센서·비상정지 상태를 읽고, 서보로 걸쇠를 엽니다. 공이 1.5초 동안 계속 감지돼야 치도록 해서 손을 뺄 시간을 줍니다.",
     "buyKeyword": "아두이노 우노 R3",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=Arduino%20Uno%20R3"
      }
     ]
    },
    {
     "id": "e_ir_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "적외선 공 감지 센서",
     "geoms": [
      "e_ir_sensor"
     ],
     "spec": "TCRT5000 반사형 적외선 센서 모듈 (디지털 출력, 감도 조절)",
     "size": "센서 약 10 × 6 mm",
     "qty": "1",
     "note": "공 자리 바로 아래 매트에 묻고 위를 보게 합니다. 흰 공 바닥이 2~5 mm 위에 오면 감지합니다. 매트 구멍은 투명 아크릴로 덮어 공이 빠지지 않게 하고, 감도 나사로 공만 감지되게 맞춥니다.",
     "buyKeyword": "TCRT5000 적외선 센서 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TCRT5000%20IR%20sensor%20module"
      }
     ]
    },
    {
     "id": "e_home_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "원점 센서",
     "geoms": [
      "e_home_sensor"
     ],
     "spec": "포토 인터럽터 모듈 (슬롯형)",
     "size": "약 24 × 16 × 20 mm",
     "qty": "1",
     "note": "각도판의 0° 자리에 달아 걸림 핀이 지나가는 것을 감지합니다. 전원을 켤 때 진자 각도 0° 를 맞추는 데 씁니다.",
     "buyKeyword": "포토 인터럽터 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=photo%20interrupter%20module"
      }
     ]
    },
    {
     "id": "e_wires_signal",
     "stage": 11,
     "kind": "전자 부품",
     "name": "신호 배선",
     "geoms": [],
     "spec": "점퍼선, 실드 4심 케이블 (엔코더), 3심 연장선 (센서·서보)",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "엔코더와 센서 선은 모터 선과 떨어뜨려 노이즈를 줄입니다. 공 감지 센서 선은 매트 밑으로 지나가게 합니다.",
     "buyKeyword": "실드 케이블 4심",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shielded%20cable%204%20core"
      }
     ]
    },
    {
     "id": "e_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "거리 센서 TF-Luna",
     "geoms": [
      "e_lidar",
      "e_lidar_lens_0",
      "e_lidar_lens_1"
     ],
     "spec": "TF-Luna 레이저 거리 센서 (0.2~8 m, I2C 모드)",
     "size": "35 × 21 × 12 mm",
     "qty": "1",
     "note": "머리 왼쪽(홀 쪽)에서 홀 깃대를 수평으로 겨눠 거리를 잽니다. 5번 핀(CFG)을 GND 에 이으면 I2C(주소 0x10)로 동작합니다. 통신 전압은 3.3V 입니다.",
     "buyKeyword": "TF-Luna 라이다",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TF-Luna%20lidar"
      }
     ]
    },
    {
     "id": "e_lidar_post",
     "stage": 12,
     "kind": "제작 부품",
     "name": "거리 센서 지지대",
     "geoms": [
      "e_lidar_post",
      "e_lidar_bracket"
     ],
     "spec": "알루미늄 봉 12 mm 또는 각재 + 끝에 센서 받침",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "틸트 측판(고정부)에 붙여 센서가 스윙과 상관없이 멈춰 있게 합니다. 머리 커버도 이 지지대에 붙습니다.",
     "buyKeyword": "알루미늄 환봉 12mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20rod%2012mm"
      }
     ]
    },
    {
     "id": "e_panel",
     "stage": 12,
     "kind": "기성 부품",
     "name": "조작 상자",
     "geoms": [
      "e_panel_box"
     ],
     "spec": "방수 하이박스 100 × 100 × 70",
     "size": "100 × 100 × 70 mm",
     "qty": "1",
     "note": "베이스 뒤 오른쪽에 고정하고, 윗면에 OLED·안전 스위치·채널 버튼 구멍을 냅니다.",
     "buyKeyword": "하이박스 100x100x70",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=junction%20box%20100x100x70"
      }
     ]
    },
    {
     "id": "e_oled",
     "stage": 12,
     "kind": "전자 부품",
     "name": "각도 표시 OLED",
     "geoms": [
      "e_oled",
      "e_oled_screen"
     ],
     "spec": "1.3인치 OLED, I2C 4핀 (SH1106 계열)",
     "size": "약 35 × 33 mm",
     "qty": "1",
     "note": "잰 홀 거리, 고른 채널, 백스윙 각도를 보여 줍니다. VCC 를 아두이노 3.3V 에 이어 I2C 선을 3.3V 로 둡니다 (TF-Luna 와 같은 선을 씀).",
     "buyKeyword": "1.3인치 OLED I2C",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=1.3%20inch%20OLED%20I2C"
      }
     ]
    },
    {
     "id": "e_arm_switch",
     "stage": 12,
     "kind": "전자 부품",
     "name": "안전 스위치",
     "geoms": [
      "e_arm_switch"
     ],
     "spec": "빨간 덮개 달린 토글 스위치",
     "size": "덮개 약 18 × 26 mm",
     "qty": "1",
     "note": "덮개를 올리고 켜야 모터가 움직입니다. 켜짐 상태를 아두이노 D11 로 읽습니다. 모터 전원을 끊는 일은 비상정지가 맡습니다. LED 단자(12V용)는 쓰지 않아도 됩니다.",
     "buyKeyword": "커버 토글 스위치",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=toggle%20switch%20with%20cover"
      }
     ]
    },
    {
     "id": "e_buttons",
     "stage": 12,
     "kind": "전자 부품",
     "name": "채널 버튼 ▲▼",
     "geoms": [
      "e_button_up",
      "e_button_down"
     ],
     "spec": "16 mm 메탈 푸시 버튼 (모멘터리)",
     "size": "지름 16 mm",
     "qty": "2",
     "note": "보정표 채널(그린 빠르기·매트마다 하나)을 바꿉니다. A0·A1 에서 INPUT_PULLUP 으로 읽습니다.",
     "buyKeyword": "16mm 메탈 푸시 버튼",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=16mm%20metal%20push%20button"
      }
     ]
    },
    {
     "id": "e_wires_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "센서·조작부 배선",
     "geoms": [],
     "spec": "4심 케이블 (I2C), 점퍼선",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "TF-Luna 선은 지지대를 따라, 조작 상자 선은 기둥 뒷면을 따라 아두이노로 갑니다. I2C 선은 1 m 안쪽으로 짧게 합니다.",
     "buyKeyword": "4심 케이블",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=4%20core%20cable"
      }
     ]
    },
    {
     "id": "h_head",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "머리와 모자",
     "geoms": [
      "h_head",
      "h_eye_left",
      "h_eye_right",
      "h_nose",
      "h_ear_left",
      "h_ear_right",
      "h_cap",
      "h_cap_brim",
      "h_neck"
     ],
     "spec": "제작 제안: 스티로폼 공 + 골프 모자",
     "size": "머리 약 160 × 190 × 210 mm (모델)",
     "qty": "1",
     "note": "거리 센서 지지대에 붙이므로 스윙에 영향이 없습니다. 왼쪽 볼에 붙은 거리 센서의 렌즈를 가리지 않게 합니다.",
     "buyKeyword": "스티로폼 공 200mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=styrofoam%20ball%20200mm"
      }
     ]
    },
    {
     "id": "h_chest",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "가슴과 어깨 커버",
     "geoms": [
      "h_chest",
      "h_shoulder_left",
      "h_shoulder_right"
     ],
     "spec": "제작 제안: EVA 폼을 깎아 만들고 티셔츠를 입힘",
     "size": "가슴 약 350 × 240 × 360 mm (모델)",
     "qty": "1",
     "note": "어깨 바에 붙어 함께 흔들립니다. 무게가 더해지면 스윙 속도와 거리가 바뀌므로 최대한 가볍게 만들고, 단 무게를 재서 모델에 반영하세요. 각도판·걸쇠를 가리지 않게 뒤를 터 둡니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_arm",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "팔 커버",
     "geoms": [
      "h_upper_arm_left",
      "h_upper_arm_right",
      "h_elbow_left",
      "h_elbow_right",
      "h_forearm_left",
      "h_forearm_right"
     ],
     "spec": "제작 제안: 폼 튜브(배관 보온재)를 팔 링크에 씌움",
     "size": "굵기 약 70~85 mm (모델)",
     "qty": "2",
     "note": "팔 링크와 함께 흔들립니다. 가슴 커버와 같은 이유로 가벼운 재료를 쓰세요.",
     "buyKeyword": "배관 보온재 폼 튜브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=foam%20pipe%20insulation"
      }
     ]
    },
    {
     "id": "h_hand",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "손 (장갑)",
     "geoms": [
      "h_hand_left",
      "h_hand_right"
     ],
     "spec": "제작 제안: 골프 장갑에 솜을 채워 클램프에 씌움",
     "size": "약 85 × 90 × 110 mm (모델)",
     "qty": "2",
     "note": "클램프 조임 볼트를 가리지 않게 만들어 퍼터를 바꾸기 쉽게 합니다.",
     "buyKeyword": "골프 장갑",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20glove"
      }
     ]
    },
    {
     "id": "h_body",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "배와 골반",
     "geoms": [
      "h_belly",
      "h_pelvis"
     ],
     "spec": "제작 제안: 폼 블록 + 셔츠·바지",
     "size": "골반 약 320 × 210 × 210 mm (모델)",
     "qty": "1",
     "note": "기둥에 고정합니다. 기둥 뒷면의 제어 보드에 손이 닿도록 뒤쪽을 여닫게 만듭니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_leg",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "다리",
     "geoms": [
      "h_thigh_left",
      "h_thigh_right",
      "h_knee_left",
      "h_knee_right",
      "h_shin_left",
      "h_shin_right"
     ],
     "spec": "제작 제안: 폼 튜브나 마네킹 다리 + 바지",
     "size": "허벅지 굵기 약 130 mm (모델)",
     "qty": "2",
     "note": "가새와 겹치는 자리는 홈을 파서 끼웁니다. 고정부라 스윙에 영향이 없습니다.",
     "buyKeyword": "마네킹 다리",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=mannequin%20legs"
      }
     ]
    },
    {
     "id": "h_shoe",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "신발",
     "geoms": [
      "h_shoe_left",
      "h_shoe_right"
     ],
     "spec": "제작 제안: 실제 골프화",
     "size": "약 110 × 260 mm (모델)",
     "qty": "2",
     "note": "베이스에 나사로 고정합니다. 전원 공급기와 비상정지 상자를 가리지 않게 놓습니다.",
     "buyKeyword": "골프화",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20shoes"
      }
     ]
    }
   ],
   "geomPart": {
    "base": "base",
    "ballast_left": "ballast",
    "ballast_right": "ballast",
    "column": "column",
    "brace_left": "brace_side",
    "brace_right": "brace_side",
    "brace_rear": "brace_rear",
    "tilt_cheek_left": "tilt_cheek",
    "tilt_cheek_right": "tilt_cheek",
    "tilt_bolt": "tilt_bolt",
    "tilt_slot_left_0": "tilt_slot",
    "tilt_slot_left_1": "tilt_slot",
    "tilt_slot_left_2": "tilt_slot",
    "tilt_slot_left_3": "tilt_slot",
    "tilt_slot_right_0": "tilt_slot",
    "tilt_slot_right_1": "tilt_slot",
    "tilt_slot_right_2": "tilt_slot",
    "tilt_slot_right_3": "tilt_slot",
    "shelf": "shelf",
    "tilt_block": "tilt_block",
    "bearing_front": "bearing",
    "bearing_rear": "bearing",
    "tilt_knob_left": "tilt_knob",
    "tilt_knob_right": "tilt_knob",
    "axle": "axle",
    "collar_front": "collar",
    "collar_rear": "collar",
    "flange": "flange",
    "shoulder_bar": "shoulder_bar",
    "axle_pulley": "axle_pulley",
    "arm_left": "arm",
    "arm_right": "arm",
    "crossbar": "crossbar",
    "grip_clamp": "grip_clamp",
    "putter_grip": "putter",
    "putter_shaft": "putter",
    "putter_head": "putter",
    "ball": "ball",
    "ball_stripe": "ball",
    "target": "target",
    "target_line": "target",
    "t_angle_plate": "t_angle",
    "t_catch_pin": "t_catch_pin",
    "t_latch": "t_latch",
    "t_latch_pin": "t_latch",
    "e_servo": "e_servo",
    "t_servo_link": "t_servo_link",
    "motor_plate": "motor_plate",
    "motor": "motor",
    "coupling": "coupling",
    "encoder": "encoder",
    "encoder_shaft": "encoder",
    "encoder_pulley": "encoder_pulley",
    "encoder_belt_0": "encoder_belt",
    "encoder_belt_1": "encoder_belt",
    "encoder_bracket": "encoder_bracket",
    "encoder_bracket_leg_left": "encoder_bracket",
    "encoder_bracket_leg_right": "encoder_bracket",
    "e_powerbank": "e_powerbank",
    "e_pd_trigger": "e_pd_trigger",
    "e_fuse": "e_fuse",
    "e_buck": "e_buck",
    "e_estop_box": "e_estop",
    "e_estop_button": "e_estop",
    "e_wire_power_0": "e_wires_power",
    "e_wire_power_1": "e_wires_power",
    "e_wire_power_2": "e_wires_power",
    "e_wire_estop_0": "e_wires_power",
    "e_wire_motor_0": "e_wires_power",
    "e_wire_motor_1": "e_wires_power",
    "e_boost": "e_boost",
    "e_capacitor": "e_capacitor",
    "e_driver": "e_driver",
    "e_arduino": "e_arduino",
    "e_ir_sensor": "e_ir_sensor",
    "e_home_sensor": "e_home_sensor",
    "e_wire_ir_0": "e_wires_signal",
    "e_wire_ir_1": "e_wires_signal",
    "e_wire_ir_2": "e_wires_signal",
    "e_wire_ir_3": "e_wires_signal",
    "e_wire_servo_0": "e_wires_signal",
    "e_wire_servo_1": "e_wires_signal",
    "e_wire_servo_2": "e_wires_signal",
    "e_wire_encoder_0": "e_wires_signal",
    "e_wire_encoder_1": "e_wires_signal",
    "e_lidar": "e_lidar",
    "e_lidar_lens_0": "e_lidar",
    "e_lidar_lens_1": "e_lidar",
    "e_lidar_post": "e_lidar_post",
    "e_lidar_bracket": "e_lidar_post",
    "e_panel_box": "e_panel",
    "e_oled": "e_oled",
    "e_oled_screen": "e_oled",
    "e_arm_switch": "e_arm_switch",
    "e_button_up": "e_buttons",
    "e_button_down": "e_buttons",
    "e_wire_lidar_0": "e_wires_lidar",
    "e_wire_lidar_1": "e_wires_lidar",
    "e_wire_lidar_2": "e_wires_lidar",
    "e_wire_lidar_3": "e_wires_lidar",
    "e_wire_panel_0": "e_wires_lidar",
    "e_wire_panel_1": "e_wires_lidar",
    "e_wire_panel_2": "e_wires_lidar",
    "h_head": "h_head",
    "h_eye_left": "h_head",
    "h_eye_right": "h_head",
    "h_nose": "h_head",
    "h_ear_left": "h_head",
    "h_ear_right": "h_head",
    "h_cap": "h_head",
    "h_cap_brim": "h_head",
    "h_neck": "h_head",
    "h_chest": "h_chest",
    "h_shoulder_left": "h_chest",
    "h_shoulder_right": "h_chest",
    "h_upper_arm_left": "h_arm",
    "h_upper_arm_right": "h_arm",
    "h_elbow_left": "h_arm",
    "h_elbow_right": "h_arm",
    "h_forearm_left": "h_arm",
    "h_forearm_right": "h_arm",
    "h_hand_left": "h_hand",
    "h_hand_right": "h_hand",
    "h_belly": "h_body",
    "h_pelvis": "h_body",
    "h_thigh_left": "h_leg",
    "h_thigh_right": "h_leg",
    "h_knee_left": "h_leg",
    "h_knee_right": "h_leg",
    "h_shin_left": "h_leg",
    "h_shin_right": "h_leg",
    "h_shoe_left": "h_shoe",
    "h_shoe_right": "h_shoe"
   },
   "hw": {
    "rows": [
     {
      "name": "모터뱅크 NEMA 34 스텝모터 7.9 N·m",
      "item": "86각 114mm 81Kgf.cm 바이폴라 스텝모터 NK3456S81 2상 1.8도",
      "qty": 1,
      "price": 177870,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=14262330",
      "parts": [
       "motor"
      ],
      "approx": false,
      "note": "재고 100개, 정격 전류·축 지름 확인"
     },
     {
      "name": "DM860H 스텝모터 드라이버",
      "item": "렉스봇 DM860H 스텝 모터드라이버 7.2A",
      "qty": 1,
      "price": 12650,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=16095900",
      "parts": [
       "e_driver"
      ],
      "approx": false,
      "note": "재고 15개, 입력 전압 확인"
     },
     {
      "name": "커플링 (모터 축)↔8 mm",
      "item": "조 커플링 14mm 8mm (모터 축 지름 확인)",
      "qty": 1,
      "price": 16000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%ED%94%8C%EB%A7%81%2014mm%208mm",
      "parts": [
       "coupling"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 구동 풀리 GT2 20T 8 mm",
      "item": "GT2 풀리 20T 구멍 8mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm",
      "parts": [
       "axle_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 풀리 GT2 20T 6 mm",
      "item": "GT2 풀리 20T 구멍 6mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm",
      "parts": [
       "encoder_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 벨트 GT2 158 mm",
      "item": "GT2 폐쇄형 벨트 158mm 6mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm",
      "parts": [
       "encoder_belt"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "축 엔코더",
      "item": "증분형 광전 로터리 엔코더 400P/R [SEN0230]",
      "qty": 1,
      "price": 38610,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P008178822",
      "parts": [
       "encoder"
      ],
      "approx": false,
      "note": "600P/R 대신 400P/R. 디바이스마트 ENAB400-C 는 69,300원"
     },
     {
      "name": "승압 컨버터 20→48V",
      "item": "20A 1200W DC-DC 부스트 컨버터",
      "qty": 1,
      "price": 9900,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15382258",
      "parts": [
       "e_boost"
      ],
      "approx": false,
      "note": "입출력 전압 범위 확인 (20V → 48V)"
     },
     {
      "name": "전해 콘덴서 1000 µF 100V",
      "item": "전해 콘덴서 1000uF 100V",
      "qty": 1,
      "price": 1500,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%201000uF%20100V",
      "parts": [
       "e_capacitor"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "필로우 블록 베어링 KP08",
      "item": "베어링 블록 KP08",
      "qty": 2,
      "price": 4000,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P006190918",
      "parts": [
       "bearing"
      ],
      "approx": true,
      "note": "가격 미표시(견적 요청)"
     },
     {
      "name": "회전축 8 mm",
      "item": "8mm D컷 샤프트 D8 (길이 확인)",
      "qty": 1,
      "price": 9900,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16886324",
      "parts": [
       "axle"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "샤프트 칼라 8 mm",
      "item": "셋스크루형 샤프트 칼라",
      "qty": 2,
      "price": 2500,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm",
      "parts": [
       "collar"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "플랜지 커플링 8 mm",
      "item": "모터 플랜지커플링 MFC 내경 3~12파이 (8파이 선택)",
      "qty": 1,
      "price": 5500,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P017191063",
      "parts": [
       "flange"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 힌지 볼트 M10×130",
      "item": "고장력 육각 볼트 M10 130mm",
      "qty": 1,
      "price": 1310,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=18056644",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M10 너트",
      "item": "육각너트(스틸) M10 (판매 단위 확인)",
      "qty": 2,
      "price": 44,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16625357",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 고정 손잡이 볼트 M6",
      "item": "오각 노브볼트 M6x30",
      "qty": 2,
      "price": 660,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=10911392",
      "parts": [
       "tilt_knob"
      ],
      "approx": false,
      "note": "받침판 인서트 너트 깊이에 맞춰 길이 선택"
     },
     {
      "name": "M6 볼트 (걸림 핀·클램프)",
      "item": "철육각볼트 M6 (길이 선택)",
      "qty": 4,
      "price": 55,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=41151",
      "parts": [
       "t_catch_pin"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M6 나비너트 (그립 클램프)",
      "item": "나비 너트 - M6",
      "qty": 4,
      "price": 44,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1330965",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "걸쇠 복귀 스프링",
      "item": "인장 코일 스프링 8505",
      "qty": 1,
      "price": 1980,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15296403",
      "parts": [],
      "approx": false,
      "note": "치수 확인 (약하면 엘레파츠 1.5Ø/14Ø/60mm)"
     },
     {
      "name": "걸쇠 서보 MG996R",
      "item": "MG996R 호환 서보모터 180도 [VLT-MT056]",
      "qty": 1,
      "price": 7260,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961062",
      "parts": [
       "e_servo"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "보조배터리 PD 100W",
      "item": "Coms PD PPS 100W 보조배터리 20000mAh [UB459]",
      "qty": 1,
      "price": 80080,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15815126",
      "parts": [
       "e_powerbank"
      ],
      "approx": false,
      "note": "20V 출력 확인. 더 싸게: 아이씨뱅큐 엑티몬 PD65W 49,940원"
     },
     {
      "name": "PD 트리거 보드 20V",
      "item": "USB C PD 트리거 모듈 20V [HPRO-0010]",
      "qty": 1,
      "price": 3520,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=14993956",
      "parts": [
       "e_pd_trigger"
      ],
      "approx": false,
      "note": "디바이스마트 품절, 입고 확인"
     },
     {
      "name": "퓨즈와 퓨즈 홀더",
      "item": "자동차 블레이드 퓨즈 홀더 + 10A 퓨즈",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94",
      "parts": [
       "e_fuse"
      ],
      "approx": true,
      "note": "디바이스마트 품절"
     },
     {
      "name": "강압 컨버터 5V",
      "item": "XL4015 강하형 DC-DC 5A 가변 [SZH-PWSD-009]",
      "qty": 1,
      "price": 1650,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1321141",
      "parts": [
       "e_buck"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "비상정지 스위치 (2NC, 보호커버)",
      "item": "(PP-B275) 보호커버박스 일체형 비상정지스위치 (2B)",
      "qty": 1,
      "price": 36960,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019041521",
      "parts": [
       "e_estop"
      ],
      "approx": false,
      "note": "반품 불가 상품, 디바이스마트 품절"
     },
     {
      "name": "USB-C PD 100W 케이블",
      "item": "Coms USB 3.1 Type C PD 케이블 1M 100W 5A E-Marker [IF793]",
      "qty": 1,
      "price": 6050,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15816280",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "전원 전선 18AWG",
      "item": "UL2468 18AWG 2색 전원 케이블 키트 6M",
      "qty": 1,
      "price": 17600,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=12521271",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "아두이노 우노 R3",
      "item": "아두이노 우노 R3 호환 보드 (케이블 포함)",
      "qty": 1,
      "price": 14850,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007320613",
      "parts": [
       "e_arduino"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "적외선 공 감지 센서",
      "item": "(PP-A144) TCRT5000 모듈",
      "qty": 1,
      "price": 792,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019040557",
      "parts": [
       "e_ir_sensor"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "원점 센서 (포토 인터럽터)",
      "item": "포토 인터럽터 모듈 KY-010 [VLT-LCM019]",
      "qty": 1,
      "price": 1210,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15959474",
      "parts": [
       "e_home_sensor"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "엔코더 실드 케이블 4심",
      "item": "카나레 L-4E6S 1미터",
      "qty": 2,
      "price": 2860,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016613573",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 없음"
     },
     {
      "name": "점퍼선",
      "item": "점퍼 케이블 40pcs 20cm M/F",
      "qty": 1,
      "price": 3080,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007324313",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "케이블 타이",
      "item": "재사용 케이블타이 150mm (10개)",
      "qty": 2,
      "price": 209,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=12740846",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "거리 센서 TF-Luna",
      "item": "TF Luna I2C",
      "qty": 1,
      "price": 41836,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P013974134",
      "parts": [
       "e_lidar"
      ],
      "approx": false,
      "note": "디바이스마트는 176,000원 (구매대행)"
     },
     {
      "name": "안전 스위치 (커버 토글)",
      "item": "Illuminated Toggle Switch with Cover - Red [ada-3218]",
      "qty": 1,
      "price": 7920,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15819640",
      "parts": [
       "e_arm_switch"
      ],
      "approx": false,
      "note": "LED 12V용"
     },
     {
      "name": "채널 버튼 ▲▼",
      "item": "LED 메탈 푸쉬 스위치 링(파랑) [HX16-A3]",
      "qty": 2,
      "price": 4400,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1325031",
      "parts": [
       "e_buttons"
      ],
      "approx": false,
      "note": "모멘터리·5V LED 옵션 확인"
     },
     {
      "name": "각도 표시 OLED 1.3인치",
      "item": "아두이노 1.3인치 OLED 4핀 I2C 모듈 (WHITE) [VLT-OL002]",
      "qty": 1,
      "price": 9460,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961063",
      "parts": [
       "e_oled"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "조작 상자",
      "item": "Coms 하이박스 100x100x70 IP65",
      "qty": 1,
      "price": 2420,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016383262",
      "parts": [
       "e_panel"
      ],
      "approx": false,
      "note": "디바이스마트 하이박스는 재고 1개"
     }
    ],
    "total": 551650,
    "skip": {}
   }
  },
  "belt3o": {
   "stages": [
    {
     "n": 1,
     "title": "베이스와 밸러스트",
     "goal": "로봇이 올라설 평평하고 무거운 바닥을 만듭니다.",
     "steps": [
      "합판 18T 를 700 × 630 mm 로 재단합니다.",
      "바닥에 수평 조절 발을 달거나 수평인 자리를 고릅니다.",
      "뒤쪽 좌우에 밸러스트(추·모래주머니)를 고정합니다."
     ],
     "check": [
      "수평계로 앞뒤·좌우 수평 확인",
      "손으로 밀어도 바닥판이 미끄러지지 않는지"
     ],
     "extras": [
      {
       "name": "수평 조절 발 (선택)",
       "buyKeyword": "수평조절발 M8",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=leveling%20feet%20M8"
        }
       ]
      }
     ]
    },
    {
     "n": 2,
     "title": "기둥과 가새",
     "goal": "회전축을 받칠 기둥을 세우고 세 방향에서 버팁니다.",
     "steps": [
      "구조목 2×4 두 장을 본드와 나사로 겹쳐 길이 약 1,150 mm 기둥을 만듭니다.",
      "기둥을 베이스 뒤쪽 가운데에 세웁니다.",
      "좌우 가새 2개(약 590 mm)와 뒤 가새 1개(약 585 mm)로 기둥을 버팁니다."
     ],
     "check": [
      "기둥이 앞뒤·좌우로 수직인지 (수평계·다림추)",
      "기둥 꼭대기를 좌우로 밀었을 때 흔들림이 거의 없는지"
     ],
     "extras": [
      {
       "name": "목공 본드",
       "buyKeyword": "목공용 본드",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        }
       ]
      },
      {
       "name": "목재용 나사",
       "buyKeyword": "목재용 피스 75mm",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        }
       ]
      }
     ]
    },
    {
     "n": 3,
     "title": "틸트 브래킷",
     "goal": "축 유닛을 0~20도 기울일 수 있는 힌지를 만듭니다.",
     "steps": [
      "합판 12T 140 × 140 mm 측판 두 장을 겹쳐 놓고, M10 힌지 구멍과 원호 긴 구멍(힌지 구멍 중심에서 반지름 50 mm, 폭 7 mm, 0~20°)을 한 번에 뚫습니다.",
      "측판 두 장을 기둥 꼭대기 양옆에 붙입니다.",
      "M10 볼트를 끼웁니다 (아직 조이지 않음)."
     ],
     "check": [
      "볼트 중심 높이: 틸트 0도 모델 기준 지면에서 약 1,179 mm",
      "볼트가 좌우(스윙 방향)와 나란한지",
      "두 측판의 원호 구멍이 겹쳐 보았을 때 어긋나지 않는지"
     ],
     "extras": [
      {
       "name": "디지털 각도계 (틸트 맞춤)",
       "buyKeyword": "디지털 각도계 자석",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=digital%20angle%20gauge%20magnetic"
        }
       ]
      }
     ]
    },
    {
     "n": 4,
     "title": "축 유닛 (받침판과 베어링)",
     "goal": "회전축이 정확히 일직선으로 돌 자리를 만들고, 틸트 각도를 고정합니다.",
     "steps": [
      "받침판(89 × 230 mm) 아래에 틸트 블록을 붙이고 M10 볼트에 겁니다.",
      "KP08 베어링 두 개를 140 mm 간격으로 받침판 위에 올립니다.",
      "8 mm 봉을 두 베어링에 끼운 채로 베어링 나사를 조입니다 (정렬 맞춤).",
      "받침판 양옆(힌지 볼트에서 뒤로 40 mm, 위로 31 mm)에 M6 인서트 너트를 박고, 측판의 원호 구멍으로 손잡이 볼트를 끼웁니다.",
      "디지털 각도계를 받침판 위에 올려 0·10·20° 중 하나로 맞추고 손잡이 볼트를 조입니다."
     ],
     "check": [
      "봉을 손가락으로 돌렸을 때 걸림 없이 도는지",
      "틸트 0도에서 받침판이 수평인지",
      "손잡이 볼트를 조인 뒤 받침판 뒤를 눌러도 각도가 바뀌지 않는지"
     ],
     "extras": [
      {
       "name": "M6 인서트 너트 (나무용)",
       "buyKeyword": "M6 인서트 너트 목재용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20threaded%20insert%20wood"
        }
       ]
      }
     ]
    },
    {
     "n": 5,
     "title": "회전축과 어깨 바",
     "goal": "유일한 관절인 회전축에 어깨 바를 답니다.",
     "steps": [
      "8 mm 연마봉(약 310 mm)의 플랜지·풀리·커플링 자리에 줄로 D컷(평면, 깊이 약 0.5 mm)을 냅니다.",
      "앞 칼라, 뒤 칼라를 차례로 끼우며 회전축을 두 베어링에 넣고, 칼라로 앞뒤 움직임을 없앱니다.",
      "플랜지 커플링을 어깨 바(30 × 40 × 400 mm) 가운데에 나사로 고정합니다.",
      "플랜지를 회전축 앞쪽 끝 D컷에 맞춰 고정합니다."
     ],
     "check": [
      "회전축 높이: 틸트 0도에서 지면에서 약 1,234 mm",
      "어깨 바를 손으로 돌렸을 때 부드럽게 도는지",
      "칼라를 조인 뒤 축이 앞뒤로 밀리지 않는지",
      "셋스크루가 모두 D컷 평면에 닿아 있는지 (둥근 면에 조이면 큰 토크에 미끄러짐)"
     ],
     "extras": [
      {
       "name": "평줄 (D컷 가공)",
       "buyKeyword": "평줄 철공용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        }
       ]
      },
      {
       "name": "나사 고정제 (중강도)",
       "buyKeyword": "나사 고정제 록타이트 243",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        }
       ]
      }
     ]
    },
    {
     "n": 6,
     "title": "팔 삼각형과 그립 클램프",
     "goal": "어깨·두 팔·손이 하나의 단단한 삼각형이 되게 합니다.",
     "steps": [
      "팔 링크 두 개(20 × 30 × 약 580 mm)를 어깨 바에 M6 볼트로 답니다 (볼트 간격 320 mm).",
      "두 팔 아래 끝을 그립 클램프에 모아 고정합니다.",
      "두 팔 중간에 가로 보강대(200 mm)를 붙입니다. 이음부는 본드 + M6 볼트 4세트."
     ],
     "check": [
      "회전축에서 클램프 중심까지 540 mm",
      "클램프가 회전축 바로 아래에 오는지 (좌우 대칭이어야 정지 자세가 0도)",
      "삼각형을 비틀어도 이음부가 놀지 않는지"
     ],
     "extras": [
      {
       "name": "M6 볼트·와셔·너트 4세트",
       "buyKeyword": "M6 볼트 너트 와셔 세트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%20nut%20washer%20set"
        }
       ]
      }
     ]
    },
    {
     "n": 7,
     "title": "퍼터 장착과 진자 시험",
     "goal": "퍼터를 물리고, 손으로 들었다 놓아 진자 퍼팅을 시험합니다.",
     "steps": [
      "34인치 퍼터 그립을 고무 시트와 함께 클램프에 물리고 M6 볼트 + 나비너트로 조입니다.",
      "라이각 70도로 헤드가 바닥과 나란하고, 헤드 바닥과 지면 사이가 5 mm 가 되게 맞춥니다.",
      "3 m 지점에 홀 표시를 하고, 퍼터를 20도 들어 올렸다가 놓아 공을 칩니다."
     ],
     "check": [
      "놓으면 저절로 0도로 돌아와 멈추는지",
      "스윙 중 헤드가 바닥에 닿지 않는지",
      "20도에서 공이 굴러간 거리 (시뮬레이션: 스팀프 10 그린에서 약 2.6 m)"
     ],
     "extras": [
      {
       "name": "M6 나비너트",
       "buyKeyword": "M6 나비너트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20wing%20nut"
        }
       ]
      },
      {
       "name": "고무 시트 2T",
       "buyKeyword": "고무판 2T",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        }
       ]
      }
     ]
    },
    {
     "n": 8,
     "title": "백스윙 걸쇠와 서보",
     "goal": "진자를 백스윙 각도에 걸어 두었다가, 서보가 걸쇠를 열면 중력으로 칩니다.",
     "steps": [
      "각도판을 받침판 앞쪽에 세우고, 어깨 바 오른쪽 끝(축에서 170 mm)에 걸림 핀을 답니다.",
      "걸쇠를 원하는 각도 구멍(예: 20°)에 꽂습니다. 진자를 들어 올리면 핀이 걸쇠에 걸려 멈춥니다.",
      "걸쇠 옆 각도판 뒤쪽에 서보를 달고, 서보 혼과 걸쇠를 연결 막대로 잇습니다.",
      "아직 전원 없이 시험합니다: 진자를 걸어 두고, 서보 혼을 손으로 돌려 걸쇠를 열어 공을 칩니다."
     ],
     "check": [
      "진자를 들면 걸쇠가 소리 나게 확실히 걸리는지",
      "서보 혼을 조금만 돌려도 걸쇠가 열리는지 (서보 힘보다 훨씬 작은 힘)",
      "걸쇠가 열린 뒤 핀이 걸리지 않고 지나가는지",
      "열린 걸쇠가 스프링으로 다시 닫히는지"
     ],
     "extras": [
      {
       "name": "걸쇠 복귀 스프링",
       "buyKeyword": "압축 스프링 소형",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=small%20compression%20spring"
        }
       ]
      },
      {
       "name": "서보 브래킷",
       "buyKeyword": "MG996R 서보 브래킷",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo%20bracket"
        }
       ]
      }
     ]
    },
    {
     "n": 9,
     "title": "모터와 엔코더 (일반 NEMA 23 + 1:3 벨트)",
     "goal": "싼 일반 스텝모터의 힘을 벨트로 3배 키워 백스윙 35° 까지 들고, 회전축 끝의 엔코더로 실제 각도를 확인합니다.",
     "steps": [
      "받침판 뒤 끝에 모터 고정판(합판 12T 90 × 180 mm)을 세웁니다. 아래쪽에 회전축이 지나는 지름 12 mm 구멍, 위 90 mm 자리에 모터 돌출부 구멍(지름 39 mm)과 M5 긴 구멍 4개를 냅니다.",
      "뒤 칼라 바로 뒤 회전축 D컷 자리에 60T 풀리를 고정합니다.",
      "57H100 모터 축에 20T 풀리를 끼우고, 모터를 고정판 뒤에서 M5 볼트로 가볍게 답니다.",
      "HTD 5M 벨트(폭 15 mm, 둘레 390~400 mm)를 걸고 모터를 위로 밀어 장력을 준 뒤 볼트를 조입니다.",
      "고정판 뒷면에 스페이서로 엔코더를 달고, 회전축 끝과 엔코더 축을 커플링으로 잇습니다.",
      "프로그램: 모터로 목표 각도까지 천천히(모터 약 30 rpm 이하) 올리고, 엔코더 각도와 스텝 수가 1° 넘게 어긋나면 멈추고 다시 원점을 찾습니다."
     ],
     "check": [
      "모터로 35° 까지 들어 올려 1초 이상 버티는지 (회전축 약 4.7 N·m → 모터 축 약 1.7 N·m)",
      "들어 올리는 동안 '딱' 소리(스텝 누락)가 나지 않는지, 엔코더 각도와 스텝 수가 맞는지",
      "TB6600 전류 딥스위치가 모터 정격 이하인지, 모터가 손대기 힘들 만큼 뜨거워지지 않는지",
      "모터 힘을 푼 상태(ENA 끔)에서 진자를 20° 들었다 놓아 7단계 거리(약 2.6 m)와 비교"
     ],
     "extras": [
      {
       "name": "M5 볼트·와셔 (모터 고정)",
       "buyKeyword": "M5 16mm 육각볼트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M5%2016mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M5%2016mm%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M5%2016mm%20hex%20bolt"
        }
       ]
      }
     ]
    },
    {
     "n": 10,
     "title": "전원과 비상정지 (보조배터리)",
     "goal": "보조배터리 PD 20V 를 TB6600 에 바로 주고, 강압해 제어 장치에 주며, 언제든 모터를 끊을 수 있게 합니다.",
     "steps": [
      "보조배터리, PD 트리거 보드, 퓨즈, 강압 컨버터를 베이스 앞쪽 왼편에, 비상정지 상자를 앞쪽 오른편에 고정합니다.",
      "PD 트리거를 20V 로 맞추고, 테스터로 20V 가 나오는지 먼저 확인합니다.",
      "20V → 퓨즈 → 비상정지 접점1 → TB6600 VCC 로 바로 잇고(승압 없음), 입력에 2200 µF 35V 콘덴서를 극성에 맞게 답니다.",
      "TB6600 을 기둥 뒷면에 붙이고 모터 선 4가닥(A+ A− B+ B−)을 연결합니다. 전류 딥스위치를 모터 정격 이하로 맞춥니다.",
      "강압 컨버터 출력을 5.1V 로 맞춘 뒤 아두이노·서보 전원으로 씁니다."
     ],
     "check": [
      "전원을 넣기 전에 테스터로 20V·5V 극성과 단락 확인",
      "비상정지를 누르면 모터 드라이버 전원이 꺼지는지",
      "대기 상태로 몇 분 두어도 보조배터리가 저절로 꺼지지 않는지",
      "모터를 갑자기 움직여도 아두이노가 리셋되지 않는지",
      "배선이 흔들리는 진자·퍼터에 닿지 않는지"
     ],
     "extras": [
      {
       "name": "USB-C 케이블 (PD 100W, e-marker)",
       "buyKeyword": "USB C 케이블 100W",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20cable%20100W"
        }
       ]
      },
      {
       "name": "케이블 타이",
       "buyKeyword": "케이블 타이",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도 (샘플1 기준: 승압 컨버터와 폐루프 드라이버 자리를 TB6600 직결로 바꿔 보세요)"
     }
    },
    {
     "n": 11,
     "title": "아두이노와 센서",
     "goal": "아두이노가 공을 감지하고, 걸쇠를 열고, 모터와 센서를 다루게 합니다.",
     "steps": [
      "아두이노를 기둥 뒷면 드라이버 위에 붙입니다.",
      "적외선 센서를 공 자리 바로 아래 매트에 묻고(투명 아크릴 창), 원점 센서를 각도판 0° 자리에 답니다.",
      "아래 핀 배치표대로 연결합니다. 엔코더 A·B 는 풀업이 필요합니다 (내부 풀업, 노이즈가 있으면 4.7 kΩ 외부 풀업).",
      "적외선 센서의 감도 나사를 돌려, 공을 올리면 켜지고 공을 치우면 꺼지게 맞춥니다.",
      "동작 순서: ① 전원을 켜면 원점 센서로 0° 를 찾음 → ② 모터로 진자를 들어 걸쇠에 걸고 모터 힘을 풂(ENA) → ③ 적외선 센서가 공을 1.5초 동안 계속 감지 → ④ 서보로 걸쇠를 열어 중력으로 퍼팅 → ⑤ 서보 복귀, 다음 공을 기다림"
     ],
     "check": [
      "공을 놓고 1.5초 뒤에 퍼팅하는지, 그 전에 공을 치우면 취소되는지",
      "손을 센서 위로 스치기만 해서는 퍼팅하지 않는지",
      "원점 찾기: 전원을 켜면 진자가 천천히 움직여 원점 센서에서 0° 를 잡는지",
      "비상정지를 누르면 D9 가 HIGH 가 되고 펄스와 서보가 멈추는지",
      "엔코더 각도와 각도기로 잰 각도 차이가 0.5° 이내인지"
     ],
     "extras": [
      {
       "name": "점퍼선",
       "buyKeyword": "점퍼선 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=dupont%20jumper%20wire"
        }
       ]
      },
      {
       "name": "4.7kΩ 저항",
       "buyKeyword": "저항 4.7K",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=4.7k%20resistor"
        }
       ]
      },
      {
       "name": "투명 아크릴 판 2T (센서 창)",
       "buyKeyword": "아크릴판 2T 투명",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        }
       ]
      },
      {
       "name": "나사 단자 실드 (선택)",
       "buyKeyword": "아두이노 우노 터미널 실드",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=arduino%20uno%20screw%20terminal%20shield"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도"
     },
     "table": {
      "head": [
       "아두이노 핀",
       "연결",
       "설정과 쓰임"
      ],
      "rows": [
       [
        "D2",
        "축 엔코더 A (초록)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D3",
        "축 엔코더 B (흰색)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D4",
        "적외선 공 감지 센서 DO",
        "공이 있으면 LOW, 1.5초 연속이면 퍼팅"
       ],
       [
        "D5",
        "드라이버 PUL+",
        "스텝 펄스 출력"
       ],
       [
        "D6",
        "드라이버 DIR+",
        "방향 출력"
       ],
       [
        "D7",
        "드라이버 ENA+",
        "모터 힘 풀기 (걸쇠가 잡은 뒤, 중력 릴리스)"
       ],
       [
        "D8",
        "원점 센서 OUT",
        "스윙 0° 감지"
       ],
       [
        "D9",
        "비상정지 접점2 (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 HIGH → 즉시 정지"
       ],
       [
        "D10",
        "걸쇠 서보 SIG",
        "서보 제어 (걸쇠 열기·닫기)"
       ],
       [
        "D11",
        "안전 스위치 (다른 쪽은 GND)",
        "INPUT_PULLUP, 켜면 LOW → 모터 동작 허용"
       ],
       [
        "A0",
        "채널 버튼 ▲ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A1",
        "채널 버튼 ▼ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A4 (SDA)",
        "TF-Luna 3번 핀 SDA, OLED SDA",
        "I2C 데이터 (TF-Luna 0x10, OLED 0x3C)"
       ],
       [
        "A5 (SCL)",
        "TF-Luna 4번 핀 SCL, OLED SCL",
        "I2C 클록"
       ],
       [
        "5V",
        "엔코더 VCC, 적외선 센서 VCC, 원점 센서 VCC, TF-Luna 1번 핀",
        "센서 전원 (서보는 강압 5V 에서 직접)"
       ],
       [
        "3.3V",
        "OLED VCC",
        "I2C 풀업을 3.3V 로 둠 (TF-Luna 통신 전압)"
       ],
       [
        "GND",
        "모든 센서·서보·스위치 GND, TF-Luna 2번·5번 핀, 드라이버 PUL−·DIR−·ENA−, 강압 컨버터 GND",
        "공통 접지 (TF-Luna 5번 핀 GND = I2C 모드)"
       ],
       [
        "5V 핀 / USB",
        "강압 컨버터 5V / 컴퓨터 USB",
        "평소 전원은 강압 5V, USB 는 프로그램을 올릴 때만"
       ]
      ]
     }
    },
    {
     "n": 12,
     "title": "거리 센서와 조작부 (자동 퍼팅)",
     "goal": "TF-Luna 로 홀까지 거리를 재고, 그 거리에 맞는 백스윙으로 스스로 퍼팅합니다. 조작 상자에서 안전 스위치를 켜고 채널을 고릅니다.",
     "steps": [
      "거리 센서 지지대를 틸트 측판에 붙이고, 끝 받침에 TF-Luna 를 머리 왼쪽(홀 쪽)에 렌즈가 홀을 수평으로 보게 답니다. 5번 핀(CFG)을 GND 에 이어 I2C 모드로 씁니다.",
      "조작 상자(100 × 100 × 70)를 베이스 뒤 오른쪽에 고정하고, 윗면에 OLED 창, 안전 스위치, 채널 버튼 ▲▼ 구멍을 냅니다. 상자 선은 기둥 뒷면을 따라 아두이노로 보냅니다.",
      "핀 배치표대로 잇습니다. TF-Luna 와 OLED 는 I2C(A4·A5)를 같이 쓰고, OLED 전원은 3.3V 입니다. 안전 스위치는 D11, 채널 버튼은 A0·A1 입니다.",
      "홀에 깃대나 흰 표적판을 세워 TF-Luna 가 그것까지의 거리를 재게 합니다. 센서와 공 자리의 앞뒤 차이(약 8 cm)는 프로그램에서 빼 줍니다.",
      "자동 퍼팅 순서: ① 안전 스위치를 켬 (꺼져 있으면 모터가 움직이지 않음) → ② TF-Luna 로 홀까지 거리를 잼 → ③ 고른 채널의 보정표에서 백스윙 각도를 골라 OLED 에 거리·채널·각도를 표시 → ④ 모터로 진자를 그 각도까지 들어 유지 → ⑤ 적외선 센서가 공을 1.5초 감지하면 모터 힘을 풀어 중력으로 치거나(중력 릴리스), 모터로 침(모터 구동)",
      "자동 퍼팅에서는 각도가 매번 바뀌므로 걸쇠를 젖혀 두고 모터로 유지합니다. 모터가 유지하는 동안 10~20 W 를 쓰므로 배터리 시간이 줄어듭니다."
     ],
     "check": [
      "TF-Luna 가 3 m 깃대까지 거리를 ±6 cm 안으로 재는지 (OLED 로 확인)",
      "안전 스위치를 끄면 모터가 움직이지 않는지",
      "▲▼ 로 채널이 바뀌고 OLED 에 표시되는지",
      "백스윙 10~35° 에서 각도별 거리를 재서 채널별 보정표를 만들었는지",
      "비상정지가 눌리면 진자가 멈춘 채 있는지",
      "보조배터리 한 번 충전으로 몇 시간 쓰는지 기록"
     ],
     "extras": [
      {
       "name": "홀 깃대 (거리 측정 표적)",
       "buyKeyword": "퍼팅 연습 깃대",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20green%20flag"
        }
       ]
      },
      {
       "name": "M3 볼트·스페이서 (센서·OLED 고정)",
       "buyKeyword": "M3 볼트 스페이서 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M3%20standoff%20kit"
        }
       ]
      },
      {
       "name": "케이블 글랜드 (조작 상자 선 구멍)",
       "buyKeyword": "케이블 글랜드 PG7",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=cable%20gland%20PG7"
        }
       ]
      }
     ]
    },
    {
     "n": 13,
     "title": "외형 커버 (완성)",
     "goal": "사람 모습의 커버를 씌워 완성합니다. 기능에는 필요 없는 선택 단계입니다.",
     "steps": [
      "머리·배·골반·다리·신발은 고정부(기둥, 베이스, 거리 센서 지지대)에 붙입니다.",
      "가슴·팔·손 커버는 흔들리는 부분에 붙으므로 가벼운 폼으로 만듭니다.",
      "배와 골반 커버는 뒤쪽을 여닫게 만들어 제어 보드와 배선에 손이 닿게 합니다.",
      "커버를 단 뒤 흔들리는 부분의 무게를 다시 재서 모델에 반영하고, 보정표를 다시 확인합니다."
     ],
     "check": [
      "커버가 스윙 중 기둥·가새·각도판·서보에 닿지 않는지",
      "커버를 단 뒤에도 정지 자세가 0도인지 (좌우 무게 균형)",
      "머리 커버가 거리 센서의 렌즈를 가리지 않는지"
     ],
     "extras": [
      {
       "name": "티셔츠·바지 (어린이 큰 치수 등)",
       "buyKeyword": "골프 티셔츠",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        }
       ]
      },
      {
       "name": "골프 모자",
       "buyKeyword": "골프 모자",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20cap"
        }
       ]
      }
     ]
    }
   ],
   "parts": [
    {
     "id": "base",
     "stage": 1,
     "kind": "나무 부재",
     "name": "베이스 판",
     "geoms": [
      "base"
     ],
     "spec": "합판 18T",
     "size": "700 × 630 mm",
     "qty": "1",
     "note": "로봇 전체가 올라서는 바닥판입니다. 앞쪽 끝은 공에서 약 90 mm 떨어집니다."
    },
    {
     "id": "ballast",
     "stage": 1,
     "kind": "기성 부품",
     "name": "밸러스트",
     "geoms": [
      "ballast_left",
      "ballast_right"
     ],
     "spec": "추 또는 모래주머니",
     "size": "약 160 × 140 × 60 mm",
     "qty": "2",
     "note": "베이스 뒤쪽 좌우에 놓아 스윙할 때 로봇이 흔들리거나 밀리지 않게 합니다.",
     "buyKeyword": "모래주머니 웨이트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=sandbag%20weight"
      }
     ]
    },
    {
     "id": "column",
     "stage": 2,
     "kind": "나무 부재",
     "name": "기둥",
     "geoms": [
      "column"
     ],
     "spec": "구조목 2×4 두 겹 (76 × 89)",
     "size": "길이 약 1,150 mm",
     "qty": "1조",
     "note": "회전축 유닛을 받치는 등뼈입니다. 두 장을 본드와 나사로 겹쳐 붙입니다."
    },
    {
     "id": "brace_side",
     "stage": 2,
     "kind": "나무 부재",
     "name": "좌우 가새",
     "geoms": [
      "brace_left",
      "brace_right"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 590 mm",
     "qty": "2",
     "note": "기둥 아래쪽을 좌우에서 버팁니다. 스윙 방향(좌우)으로 기둥이 흔들리는 것을 막는 가장 중요한 보강재입니다."
    },
    {
     "id": "brace_rear",
     "stage": 2,
     "kind": "나무 부재",
     "name": "뒤 가새",
     "geoms": [
      "brace_rear"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 585 mm",
     "qty": "1",
     "note": "기둥이 앞뒤로 기우는 것을 막습니다."
    },
    {
     "id": "tilt_cheek",
     "stage": 3,
     "kind": "나무 부재",
     "name": "틸트 측판",
     "geoms": [
      "tilt_cheek_left",
      "tilt_cheek_right"
     ],
     "spec": "합판 12T",
     "size": "140 × 140 mm",
     "qty": "2",
     "note": "기둥 꼭대기 양옆에 붙여 틸트 힌지 볼트를 받칩니다."
    },
    {
     "id": "tilt_bolt",
     "stage": 3,
     "kind": "기성 부품",
     "name": "틸트 힌지 볼트",
     "geoms": [
      "tilt_bolt"
     ],
     "spec": "M10 볼트·너트",
     "size": "길이 약 130 mm 이상",
     "qty": "1",
     "note": "측판 두 장을 관통하는 힌지입니다. 축 유닛이 이 볼트를 중심으로 0~20도 기울어집니다.",
     "buyKeyword": "M10 육각볼트 130mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M10%20hex%20bolt%20130mm"
      }
     ]
    },
    {
     "id": "tilt_slot",
     "stage": 3,
     "kind": "제작 부품",
     "name": "틸트 고정 원호 구멍",
     "geoms": [],
     "spec": "측판에 뚫는 원호 긴 구멍, 폭 7 mm",
     "size": "힌지 볼트 중심에서 반지름 약 50 mm, 0~20°",
     "qty": "2",
     "note": "두 측판을 겹쳐 한 번에 뚫습니다. 4단계의 손잡이 볼트가 이 구멍을 지나 받침판을 잡아, 스윙 반동에도 틸트 각도가 밀리지 않게 합니다."
    },
    {
     "id": "shelf",
     "stage": 4,
     "kind": "나무 부재",
     "name": "받침판",
     "geoms": [
      "shelf"
     ],
     "spec": "합판 18T",
     "size": "89 × 230 mm",
     "qty": "1",
     "note": "베어링 두 개와 모터를 한 판 위에 올려 축 정렬을 유지합니다."
    },
    {
     "id": "tilt_block",
     "stage": 4,
     "kind": "나무 부재",
     "name": "틸트 블록",
     "geoms": [
      "tilt_block"
     ],
     "spec": "각재",
     "size": "89 × 60 × 34 mm",
     "qty": "1",
     "note": "받침판 아래에 붙어 틸트 힌지 볼트에 걸립니다."
    },
    {
     "id": "bearing",
     "stage": 4,
     "kind": "기성 부품",
     "name": "필로우 블록 베어링",
     "geoms": [
      "bearing_front",
      "bearing_rear"
     ],
     "spec": "KP08 (축 지름 8 mm)",
     "size": "간격 140 mm",
     "qty": "2",
     "note": "회전축을 앞뒤 두 곳에서 받칩니다. 두 베어링 구멍이 일직선이어야 축이 걸림 없이 돕니다.",
     "buyKeyword": "KP08 필로우블록 베어링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=KP08%20pillow%20block%20bearing"
      }
     ]
    },
    {
     "id": "tilt_knob",
     "stage": 4,
     "kind": "기성 부품",
     "name": "틸트 고정 손잡이 볼트",
     "geoms": [
      "tilt_knob_left",
      "tilt_knob_right"
     ],
     "spec": "M6 손잡이 볼트(노브) + 받침판 옆면 M6 인서트 너트",
     "size": "볼트 길이 약 30 mm",
     "qty": "2",
     "note": "측판의 원호 구멍을 지나 받침판 옆면의 인서트 너트에 조입니다. 풀면 틸트를 바꾸고, 조이면 각도가 고정됩니다.",
     "buyKeyword": "M6 손잡이 볼트 노브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20knob%20bolt"
      }
     ]
    },
    {
     "id": "axle",
     "stage": 5,
     "kind": "기성 부품",
     "name": "회전축",
     "geoms": [
      "axle"
     ],
     "spec": "8 mm 연마봉, 풀리·커플링·플랜지 자리에 D컷(평면)",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "로봇에서 유일하게 도는 관절입니다. 어깨·팔·퍼터 전체가 이 축 하나로 흔들립니다. 셋스크루는 D컷 평면에 조여야 최대 약 5 N·m 의 토크에도 미끄러지지 않습니다.",
     "buyKeyword": "8mm 연마봉 300mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20linear%20shaft%20300mm"
      }
     ]
    },
    {
     "id": "collar",
     "stage": 5,
     "kind": "기성 부품",
     "name": "샤프트 칼라",
     "geoms": [
      "collar_front",
      "collar_rear"
     ],
     "spec": "8 mm 축용 칼라 (셋스크루형)",
     "size": "외경 약 18 mm",
     "qty": "2",
     "note": "두 베어링 바깥쪽에 끼워 회전축이 앞뒤로 밀리지 않게 합니다.",
     "buyKeyword": "샤프트 칼라 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shaft%20collar%208mm"
      }
     ]
    },
    {
     "id": "flange",
     "stage": 5,
     "kind": "기성 부품",
     "name": "플랜지 커플링",
     "geoms": [
      "flange"
     ],
     "spec": "8 mm 축용 플랜지",
     "size": "지름 약 40 mm",
     "qty": "1",
     "note": "회전축을 어깨 바에 나사로 고정합니다.",
     "buyKeyword": "8mm 축 플랜지 커플링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20rigid%20flange%20coupling"
      }
     ]
    },
    {
     "id": "shoulder_bar",
     "stage": 5,
     "kind": "나무 부재",
     "name": "어깨 바",
     "geoms": [
      "shoulder_bar"
     ],
     "spec": "각재 30 × 40",
     "size": "길이 400 mm",
     "qty": "1",
     "note": "사람의 양 어깨에 해당합니다. 가운데에 플랜지, 양 끝 가까이에 팔이 붙습니다."
    },
    {
     "id": "arm",
     "stage": 6,
     "kind": "나무 부재",
     "name": "팔 링크",
     "geoms": [
      "arm_left",
      "arm_right"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 약 580 mm",
     "qty": "2",
     "note": "어깨 바와 그립 클램프를 이어 삼각형을 만듭니다. 위쪽 볼트 간격은 320 mm 입니다."
    },
    {
     "id": "crossbar",
     "stage": 6,
     "kind": "나무 부재",
     "name": "가로 보강대",
     "geoms": [
      "crossbar"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 200 mm",
     "qty": "1",
     "note": "두 팔 중간을 이어 삼각형이 비틀리지 않게 합니다."
    },
    {
     "id": "grip_clamp",
     "stage": 6,
     "kind": "나무 부재",
     "name": "그립 클램프",
     "geoms": [
      "grip_clamp"
     ],
     "spec": "단단한 나무 블록 두 쪽",
     "size": "합쳐서 80 × 60 × 100 mm",
     "qty": "1조",
     "note": "퍼터 그립을 물어 잡는 '손'입니다. 회전축에서 클램프 중심까지 540 mm. M6 볼트와 나비너트, 고무 시트로 조입니다."
    },
    {
     "id": "putter",
     "stage": 7,
     "kind": "기성 부품",
     "name": "퍼터",
     "geoms": [
      "putter_grip",
      "putter_shaft",
      "putter_head"
     ],
     "spec": "34인치, 라이각 70도",
     "size": "헤드 350 g, 샤프트 110 g, 그립 60 g (모델 값)",
     "qty": "1",
     "note": "일반 퍼터를 그대로 씁니다. 클램프에 물렸을 때 헤드 바닥과 지면 사이가 5 mm 가 되게 높이를 맞춥니다.",
     "buyKeyword": "퍼터 34인치",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putter%2034%20inch"
      }
     ]
    },
    {
     "id": "ball",
     "stage": 7,
     "kind": "시험 용품",
     "name": "골프공",
     "geoms": [
      "ball",
      "ball_stripe"
     ],
     "spec": "일반 골프공",
     "size": "지름 42.67 mm, 45.93 g",
     "qty": "1",
     "note": "어드레스에서 페이스와 공 사이를 약 2 mm 띄웁니다.",
     "buyKeyword": "골프공",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20ball"
      }
     ]
    },
    {
     "id": "target",
     "stage": 7,
     "kind": "시험 용품",
     "name": "홀 표시",
     "geoms": [
      "target",
      "target_line"
     ],
     "spec": "그린 위 표시 (테이프 등)",
     "size": "3 m 지점, 지름 108 mm",
     "qty": "1",
     "note": "거리 시험용 표시입니다. 시뮬레이션에서는 공이 떨어지지 않습니다.",
     "buyKeyword": "퍼팅 매트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20mat"
      }
     ]
    },
    {
     "id": "t_angle",
     "stage": 8,
     "kind": "제작 부품",
     "name": "백스윙 각도판",
     "geoms": [
      "t_angle_plate"
     ],
     "spec": "합판 12T 부채꼴, 10~35° 를 5° 간격으로 구멍",
     "size": "반지름 약 130~220 mm (모델)",
     "qty": "1",
     "note": "받침판 앞쪽에 세워 고정합니다. 걸쇠와 서보를 원하는 각도 구멍에 달아 백스윙 각도를 정합니다. 0° 자리에는 원점 센서가 붙습니다."
    },
    {
     "id": "t_catch_pin",
     "stage": 8,
     "kind": "기성 부품",
     "name": "걸림 핀",
     "geoms": [
      "t_catch_pin"
     ],
     "spec": "M6 볼트 (어깨 바 오른쪽 끝)",
     "size": "회전축에서 170 mm",
     "qty": "1",
     "note": "진자를 들어 올리면 이 핀이 각도판 쪽으로 내려가 걸쇠에 걸립니다. 무게가 작아 스윙에는 거의 영향이 없습니다.",
     "buyKeyword": "M6 육각볼트 50mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%2050mm"
      }
     ]
    },
    {
     "id": "t_latch",
     "stage": 8,
     "kind": "제작 부품",
     "name": "걸쇠",
     "geoms": [
      "t_latch",
      "t_latch_pin"
     ],
     "spec": "알루미늄 판 3T 또는 단단한 나무, 경사면 + 복귀 스프링",
     "size": "약 28 × 18 × 14 mm",
     "qty": "1",
     "note": "핀이 내려오면 경사면으로 밀려 열렸다가 스프링으로 닫혀 핀을 잡습니다. 서보가 당기면 열립니다. 각도를 매번 바꾸는 자동 퍼팅에서는 젖혀서 고정해 둡니다.",
     "buyKeyword": "알루미늄 판 3T",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20plate%203mm"
      }
     ]
    },
    {
     "id": "e_servo",
     "stage": 8,
     "kind": "전자 부품",
     "name": "걸쇠 서보",
     "geoms": [
      "e_servo"
     ],
     "spec": "MG996R 정도 (메탈 기어, 5V)",
     "size": "약 41 × 20 × 43 mm",
     "qty": "1",
     "note": "아두이노 명령으로 걸쇠를 엽니다. 걸쇠를 여는 짧은 순간에만 힘을 써서 배터리 소모가 거의 없습니다. 전원은 강압 컨버터 5V 에서 직접 받습니다.",
     "buyKeyword": "MG996R 서보모터",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo"
      }
     ]
    },
    {
     "id": "t_servo_link",
     "stage": 8,
     "kind": "제작 부품",
     "name": "서보 연결 막대",
     "geoms": [
      "t_servo_link"
     ],
     "spec": "2 mm 강선(푸시로드) 또는 짧은 줄",
     "size": "길이 약 20 mm",
     "qty": "1",
     "note": "서보 혼과 걸쇠를 잇습니다. 걸쇠가 스프링으로 닫힐 수 있게 약간의 여유를 둡니다.",
     "buyKeyword": "RC 푸시로드 2mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=RC%20pushrod%202mm"
      }
     ]
    },
    {
     "id": "motor_plate",
     "stage": 9,
     "kind": "나무 부재",
     "name": "모터 고정판",
     "geoms": [
      "motor_plate"
     ],
     "spec": "합판 12T, 모터 자리에 M5 긴 구멍 4개 (벨트 장력 조절)",
     "size": "90 × 180 mm",
     "qty": "1",
     "note": "받침판 뒤 끝에 세웁니다. 아래쪽은 회전축이 지나는 구멍, 위쪽 90 mm 자리에 모터를 답니다."
    },
    {
     "id": "motor",
     "stage": 9,
     "kind": "기성 부품",
     "name": "모터",
     "geoms": [
      "motor",
      "motor_shaft"
     ],
     "spec": "일반(오픈루프) NEMA 23 스텝모터, 길이 100 mm (렉스봇 57H100)",
     "size": "57 × 57 × 100 mm, 축 8 mm (판매 페이지에 사양 없음, 확인 필요)",
     "qty": "1",
     "note": "샘플1 과 같은 1:3 벨트로 회전축을 돌립니다. 홀딩 토크를 같은 크기 모터의 보통 값 2.4 N·m 로 잡으면 회전축에서 약 6.5 N·m (2.4 × 3 × 0.9) 라 백스윙 35°(4.7 N·m)를 들 수 있습니다. 오픈루프라 힘이 모자라면 스텝을 놓칠 수 있지만, 회전축 엔코더로 실제 각도를 확인해 바로잡습니다. 주문 전에 판매자에게 홀딩 토크(2.4 N·m 이상)와 정격 전류(TB6600 최대 4.0 A 이하)를 꼭 확인하세요.",
     "buyKeyword": "NEMA23 스텝모터 57H100",
     "buy": [
      {
       "shop": "디바이스마트 57H100 (상품)",
       "url": "https://www.devicemart.co.kr/goods/view?no=16097123",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=NEMA23%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%2057H100"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=NEMA23%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%2057H100"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=NEMA23%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%2057H100"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=NEMA23%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%2057H100"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=NEMA23%20stepper%2057HS100"
      }
     ]
    },
    {
     "id": "motor_pulley",
     "stage": 9,
     "kind": "기성 부품",
     "name": "모터 풀리 (20T)",
     "geoms": [
      "motor_pulley"
     ],
     "spec": "HTD 5M 20T, 벨트 폭 15 mm 용, 구멍 8 mm",
     "size": "피치 지름 약 32 mm",
     "qty": "1",
     "note": "모터 축 D컷에 셋스크루로 고정합니다.",
     "buyKeyword": "HTD 5M 20T 풀리 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=HTD%205M%2020T%20pulley%208mm%20bore%2015mm"
      }
     ]
    },
    {
     "id": "axle_pulley",
     "stage": 9,
     "kind": "기성 부품",
     "name": "회전축 풀리 (60T)",
     "geoms": [
      "axle_pulley"
     ],
     "spec": "HTD 5M 60T, 벨트 폭 15 mm 용, 구멍 8 mm",
     "size": "피치 지름 약 95 mm",
     "qty": "1",
     "note": "뒤 칼라 바로 뒤, 회전축 D컷 자리에 고정합니다. 진자와 함께 돕니다 (작고 가벼워 스윙에는 영향이 거의 없음).",
     "buyKeyword": "HTD 5M 60T 풀리 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=HTD%205M%2060T%20pulley%208mm%20bore%2015mm"
      }
     ]
    },
    {
     "id": "timing_belt",
     "stage": 9,
     "kind": "기성 부품",
     "name": "타이밍 벨트",
     "geoms": [],
     "spec": "HTD 5M 폐루프 벨트, 폭 15 mm",
     "size": "둘레 390~400 mm (78~80치)",
     "qty": "1",
     "note": "중심 간격 약 90 mm 로 두 풀리를 잇습니다. 모터를 긴 구멍에서 위로 밀어 장력을 맞춥니다. GT2 6 mm 벨트는 이 토크에 약하니 쓰지 않습니다.",
     "buyKeyword": "HTD 5M 벨트 400mm 15mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=HTD%205M%20belt%20400mm%2015mm"
      }
     ]
    },
    {
     "id": "encoder",
     "stage": 9,
     "kind": "전자 부품",
     "name": "축 엔코더",
     "geoms": [
      "encoder"
     ],
     "spec": "증분형 로터리 엔코더 600P/R (A·B 2상, 5~24V, 축 6 mm)",
     "size": "지름 약 38 mm",
     "qty": "1",
     "note": "모터가 회전축 위로 옮겨 갔으므로 회전축 뒤 끝에 바로 답니다. 진자 각도를 직접 재며, 4체배하면 한 바퀴 2,400 카운트(약 0.15°)입니다.",
     "buyKeyword": "로터리 엔코더 600P/R",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=rotary%20encoder%20600%20P/R"
      }
     ]
    },
    {
     "id": "encoder_coupling",
     "stage": 9,
     "kind": "기성 부품",
     "name": "엔코더 커플링",
     "geoms": [
      "encoder_coupling"
     ],
     "spec": "조(jaw) 또는 슬릿 커플링 8 mm ↔ 6 mm",
     "size": "외경 약 19 mm",
     "qty": "1",
     "note": "회전축 끝과 엔코더 축을 잇습니다. 엔코더에는 힘이 걸리지 않으므로 작은 것이면 됩니다.",
     "buyKeyword": "커플링 6mm 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BB%A4%ED%94%8C%EB%A7%81%206mm%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BB%A4%ED%94%8C%EB%A7%81%206mm%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%ED%94%8C%EB%A7%81%206mm%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%BB%A4%ED%94%8C%EB%A7%81%206mm%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=coupling%206mm%208mm"
      }
     ]
    },
    {
     "id": "encoder_bracket",
     "stage": 9,
     "kind": "제작 부품",
     "name": "엔코더 지지대",
     "geoms": [],
     "spec": "M3 스페이서 2개 또는 작은 L 브래킷",
     "size": "길이 약 23 mm",
     "qty": "1조",
     "note": "모터 고정판 뒷면에 엔코더를 회전축과 일직선으로 붙입니다.",
     "buyKeyword": "M3 서포트 스페이서",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M3%20standoff"
      }
     ]
    },
    {
     "id": "e_powerbank",
     "stage": 10,
     "kind": "전자 부품",
     "name": "보조배터리",
     "geoms": [
      "e_powerbank"
     ],
     "spec": "20000 mAh, USB-C PD 20V 3A 출력 (65W 이상 표시)",
     "size": "160 × 75 × 28 mm (Coms UB459)",
     "qty": "1",
     "note": "전체 전원입니다. 약 74 Wh 로 퍼팅 수천 번 분량입니다. 아두이노·센서는 1 W 남짓이라, 사용 시간은 주로 모터가 진자를 들고 있는 시간이 정합니다. 18~22.5W 제품은 20V 가 나오지 않아 안 됩니다.",
     "buyKeyword": "보조배터리 20000mAh PD 65W",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=power%20bank%2020000mAh%20PD%2065W"
      }
     ]
    },
    {
     "id": "e_pd_trigger",
     "stage": 10,
     "kind": "전자 부품",
     "name": "PD 트리거 보드",
     "geoms": [
      "e_pd_trigger"
     ],
     "spec": "USB-C PD 트리거, 20V 고정",
     "size": "약 25 × 18 mm",
     "qty": "1",
     "note": "보조배터리에 20V 를 요청해 일반 전선 단자로 꺼냅니다. 전압 선택 점퍼나 납땜 패드를 20V 로 맞춥니다.",
     "buyKeyword": "PD 트리거 보드 20V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20PD%20trigger%2020V"
      }
     ]
    },
    {
     "id": "e_fuse",
     "stage": 10,
     "kind": "전자 부품",
     "name": "퓨즈와 퓨즈 홀더",
     "geoms": [
      "e_fuse"
     ],
     "spec": "인라인 블레이드 퓨즈 홀더 + 5A 퓨즈 (샘플3·3-1은 7.5A)",
     "size": "약 30 × 12 mm",
     "qty": "1",
     "note": "PD 트리거 바로 뒤에 넣어, 배선이 합선되면 보조배터리와 드라이버를 보호합니다.",
     "buyKeyword": "인라인 블레이드 퓨즈 홀더",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=inline%20blade%20fuse%20holder"
      }
     ]
    },
    {
     "id": "e_buck",
     "stage": 10,
     "kind": "전자 부품",
     "name": "강압 컨버터",
     "geoms": [
      "e_buck"
     ],
     "spec": "DC-DC 20V → 5V, 5A",
     "size": "54 × 23 × 15 mm (XL4015 모듈)",
     "qty": "1",
     "note": "아두이노·센서·서보의 5V 를 만듭니다. 출력을 5.1V 로 맞춘 뒤 연결합니다. 같은 20V 에서 쓰므로 보조배터리의 저전류 자동 꺼짐을 피합니다.",
     "buyKeyword": "DC-DC 강압 컨버터 5V 5A",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DC-DC%20buck%20converter%205V%205A"
      }
     ]
    },
    {
     "id": "e_estop",
     "stage": 10,
     "kind": "전자 부품",
     "name": "비상정지 스위치",
     "geoms": [
      "e_estop_box",
      "e_estop_button"
     ],
     "spec": "버섯형 22 mm, NC 접점 2개",
     "size": "상자 70 × 70 mm",
     "qty": "1",
     "note": "누르면 모터 전원을 끊고 아두이노에 알립니다. 시험할 때는 늘 손이 닿는 곳에 둡니다.",
     "buyKeyword": "비상정지 스위치 22mm 2NC",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=emergency%20stop%20button%2022mm"
      }
     ]
    },
    {
     "id": "e_wires_power",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전원·모터 배선",
     "geoms": [],
     "spec": "USB-C 케이블(PD 100W 지원), 전선 18AWG, 모터 연장 케이블",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "20V 와 모터 선은 굵은 선을 쓰고, 기둥 뒷면을 따라 케이블 타이로 묶습니다. 흔들리는 진자에 걸리지 않게 합니다.",
     "buyKeyword": "전선 18AWG",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=18AWG%20wire"
      }
     ]
    },
    {
     "id": "e_capacitor",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전해 콘덴서",
     "geoms": [
      "e_capacitor"
     ],
     "spec": "2200 µF, 35V 이상",
     "size": "지름 약 16 mm",
     "qty": "1",
     "note": "TB6600 입력(VCC·GND)에 병렬로 달아 전압 출렁임을 흡수합니다. 극성(−)을 꼭 확인합니다.",
     "buyKeyword": "전해 콘덴서 2200uF 35V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%202200uF%2035V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%202200uF%2035V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%202200uF%2035V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%202200uF%2035V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=electrolytic%20capacitor%202200uF%2035V"
      }
     ]
    },
    {
     "id": "e_driver",
     "stage": 10,
     "kind": "전자 부품",
     "name": "모터 드라이버",
     "geoms": [
      "e_driver"
     ],
     "spec": "TB6600 스텝모터 드라이버 (입력 9~42V, 최대 4.0 A, 마이크로스텝 설정)",
     "size": "약 96 × 56 × 33 mm",
     "qty": "1",
     "note": "보조배터리 20V 를 승압 없이 바로 받습니다. 전류 딥스위치를 모터 정격에 맞추고(예: 3.5 A), 마이크로스텝은 8 정도로 둡니다. 아두이노의 PUL·DIR·ENA 신호(5V)로 돌립니다.",
     "buyKeyword": "TB6600 스텝모터 드라이버",
     "buy": [
      {
       "shop": "디바이스마트 TB6600 (상품)",
       "url": "https://www.devicemart.co.kr/goods/view?no=10894384",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TB6600%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TB6600%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TB6600%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TB6600%20%EC%8A%A4%ED%85%9D%EB%AA%A8%ED%84%B0%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TB6600%20stepper%20driver"
      }
     ]
    },
    {
     "id": "e_arduino",
     "stage": 11,
     "kind": "전자 부품",
     "name": "아두이노 우노",
     "geoms": [
      "e_arduino"
     ],
     "spec": "Arduino Uno R3 (호환 보드 가능)",
     "size": "68.6 × 53.4 mm",
     "qty": "1",
     "note": "모터 펄스를 만들고, 엔코더·적외선 공 감지·원점 센서·비상정지 상태를 읽고, 서보로 걸쇠를 엽니다. 공이 1.5초 동안 계속 감지돼야 치도록 해서 손을 뺄 시간을 줍니다.",
     "buyKeyword": "아두이노 우노 R3",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=Arduino%20Uno%20R3"
      }
     ]
    },
    {
     "id": "e_ir_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "적외선 공 감지 센서",
     "geoms": [
      "e_ir_sensor"
     ],
     "spec": "TCRT5000 반사형 적외선 센서 모듈 (디지털 출력, 감도 조절)",
     "size": "센서 약 10 × 6 mm",
     "qty": "1",
     "note": "공 자리 바로 아래 매트에 묻고 위를 보게 합니다. 흰 공 바닥이 2~5 mm 위에 오면 감지합니다. 매트 구멍은 투명 아크릴로 덮어 공이 빠지지 않게 하고, 감도 나사로 공만 감지되게 맞춥니다.",
     "buyKeyword": "TCRT5000 적외선 센서 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TCRT5000%20IR%20sensor%20module"
      }
     ]
    },
    {
     "id": "e_home_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "원점 센서",
     "geoms": [
      "e_home_sensor"
     ],
     "spec": "포토 인터럽터 모듈 (슬롯형)",
     "size": "약 24 × 16 × 20 mm",
     "qty": "1",
     "note": "각도판의 0° 자리에 달아 걸림 핀이 지나가는 것을 감지합니다. 전원을 켤 때 진자 각도 0° 를 맞추는 데 씁니다.",
     "buyKeyword": "포토 인터럽터 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=photo%20interrupter%20module"
      }
     ]
    },
    {
     "id": "e_wires_signal",
     "stage": 11,
     "kind": "전자 부품",
     "name": "신호 배선",
     "geoms": [],
     "spec": "점퍼선, 실드 4심 케이블 (엔코더), 3심 연장선 (센서·서보)",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "엔코더와 센서 선은 모터 선과 떨어뜨려 노이즈를 줄입니다. 공 감지 센서 선은 매트 밑으로 지나가게 합니다.",
     "buyKeyword": "실드 케이블 4심",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shielded%20cable%204%20core"
      }
     ]
    },
    {
     "id": "e_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "거리 센서 TF-Luna",
     "geoms": [
      "e_lidar",
      "e_lidar_lens_0",
      "e_lidar_lens_1"
     ],
     "spec": "TF-Luna 레이저 거리 센서 (0.2~8 m, I2C 모드)",
     "size": "35 × 21 × 12 mm",
     "qty": "1",
     "note": "머리 왼쪽(홀 쪽)에서 홀 깃대를 수평으로 겨눠 거리를 잽니다. 5번 핀(CFG)을 GND 에 이으면 I2C(주소 0x10)로 동작합니다. 통신 전압은 3.3V 입니다.",
     "buyKeyword": "TF-Luna 라이다",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TF-Luna%20lidar"
      }
     ]
    },
    {
     "id": "e_lidar_post",
     "stage": 12,
     "kind": "제작 부품",
     "name": "거리 센서 지지대",
     "geoms": [
      "e_lidar_post",
      "e_lidar_bracket"
     ],
     "spec": "알루미늄 봉 12 mm 또는 각재 + 끝에 센서 받침",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "틸트 측판(고정부)에 붙여 센서가 스윙과 상관없이 멈춰 있게 합니다. 머리 커버도 이 지지대에 붙습니다.",
     "buyKeyword": "알루미늄 환봉 12mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20rod%2012mm"
      }
     ]
    },
    {
     "id": "e_panel",
     "stage": 12,
     "kind": "기성 부품",
     "name": "조작 상자",
     "geoms": [
      "e_panel_box"
     ],
     "spec": "방수 하이박스 100 × 100 × 70",
     "size": "100 × 100 × 70 mm",
     "qty": "1",
     "note": "베이스 뒤 오른쪽에 고정하고, 윗면에 OLED·안전 스위치·채널 버튼 구멍을 냅니다.",
     "buyKeyword": "하이박스 100x100x70",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=junction%20box%20100x100x70"
      }
     ]
    },
    {
     "id": "e_oled",
     "stage": 12,
     "kind": "전자 부품",
     "name": "각도 표시 OLED",
     "geoms": [
      "e_oled",
      "e_oled_screen"
     ],
     "spec": "1.3인치 OLED, I2C 4핀 (SH1106 계열)",
     "size": "약 35 × 33 mm",
     "qty": "1",
     "note": "잰 홀 거리, 고른 채널, 백스윙 각도를 보여 줍니다. VCC 를 아두이노 3.3V 에 이어 I2C 선을 3.3V 로 둡니다 (TF-Luna 와 같은 선을 씀).",
     "buyKeyword": "1.3인치 OLED I2C",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=1.3%20inch%20OLED%20I2C"
      }
     ]
    },
    {
     "id": "e_arm_switch",
     "stage": 12,
     "kind": "전자 부품",
     "name": "안전 스위치",
     "geoms": [
      "e_arm_switch"
     ],
     "spec": "빨간 덮개 달린 토글 스위치",
     "size": "덮개 약 18 × 26 mm",
     "qty": "1",
     "note": "덮개를 올리고 켜야 모터가 움직입니다. 켜짐 상태를 아두이노 D11 로 읽습니다. 모터 전원을 끊는 일은 비상정지가 맡습니다. LED 단자(12V용)는 쓰지 않아도 됩니다.",
     "buyKeyword": "커버 토글 스위치",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=toggle%20switch%20with%20cover"
      }
     ]
    },
    {
     "id": "e_buttons",
     "stage": 12,
     "kind": "전자 부품",
     "name": "채널 버튼 ▲▼",
     "geoms": [
      "e_button_up",
      "e_button_down"
     ],
     "spec": "16 mm 메탈 푸시 버튼 (모멘터리)",
     "size": "지름 16 mm",
     "qty": "2",
     "note": "보정표 채널(그린 빠르기·매트마다 하나)을 바꿉니다. A0·A1 에서 INPUT_PULLUP 으로 읽습니다.",
     "buyKeyword": "16mm 메탈 푸시 버튼",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=16mm%20metal%20push%20button"
      }
     ]
    },
    {
     "id": "e_wires_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "센서·조작부 배선",
     "geoms": [],
     "spec": "4심 케이블 (I2C), 점퍼선",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "TF-Luna 선은 지지대를 따라, 조작 상자 선은 기둥 뒷면을 따라 아두이노로 갑니다. I2C 선은 1 m 안쪽으로 짧게 합니다.",
     "buyKeyword": "4심 케이블",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=4%20core%20cable"
      }
     ]
    },
    {
     "id": "h_head",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "머리와 모자",
     "geoms": [
      "h_head",
      "h_eye_left",
      "h_eye_right",
      "h_nose",
      "h_ear_left",
      "h_ear_right",
      "h_cap",
      "h_cap_brim",
      "h_neck"
     ],
     "spec": "제작 제안: 스티로폼 공 + 골프 모자",
     "size": "머리 약 160 × 190 × 210 mm (모델)",
     "qty": "1",
     "note": "거리 센서 지지대에 붙이므로 스윙에 영향이 없습니다. 왼쪽 볼에 붙은 거리 센서의 렌즈를 가리지 않게 합니다.",
     "buyKeyword": "스티로폼 공 200mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=styrofoam%20ball%20200mm"
      }
     ]
    },
    {
     "id": "h_chest",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "가슴과 어깨 커버",
     "geoms": [
      "h_chest",
      "h_shoulder_left",
      "h_shoulder_right"
     ],
     "spec": "제작 제안: EVA 폼을 깎아 만들고 티셔츠를 입힘",
     "size": "가슴 약 350 × 240 × 360 mm (모델)",
     "qty": "1",
     "note": "어깨 바에 붙어 함께 흔들립니다. 무게가 더해지면 스윙 속도와 거리가 바뀌므로 최대한 가볍게 만들고, 단 무게를 재서 모델에 반영하세요. 각도판·걸쇠를 가리지 않게 뒤를 터 둡니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_arm",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "팔 커버",
     "geoms": [
      "h_upper_arm_left",
      "h_upper_arm_right",
      "h_elbow_left",
      "h_elbow_right",
      "h_forearm_left",
      "h_forearm_right"
     ],
     "spec": "제작 제안: 폼 튜브(배관 보온재)를 팔 링크에 씌움",
     "size": "굵기 약 70~85 mm (모델)",
     "qty": "2",
     "note": "팔 링크와 함께 흔들립니다. 가슴 커버와 같은 이유로 가벼운 재료를 쓰세요.",
     "buyKeyword": "배관 보온재 폼 튜브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=foam%20pipe%20insulation"
      }
     ]
    },
    {
     "id": "h_hand",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "손 (장갑)",
     "geoms": [
      "h_hand_left",
      "h_hand_right"
     ],
     "spec": "제작 제안: 골프 장갑에 솜을 채워 클램프에 씌움",
     "size": "약 85 × 90 × 110 mm (모델)",
     "qty": "2",
     "note": "클램프 조임 볼트를 가리지 않게 만들어 퍼터를 바꾸기 쉽게 합니다.",
     "buyKeyword": "골프 장갑",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20glove"
      }
     ]
    },
    {
     "id": "h_body",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "배와 골반",
     "geoms": [
      "h_belly",
      "h_pelvis"
     ],
     "spec": "제작 제안: 폼 블록 + 셔츠·바지",
     "size": "골반 약 320 × 210 × 210 mm (모델)",
     "qty": "1",
     "note": "기둥에 고정합니다. 기둥 뒷면의 제어 보드에 손이 닿도록 뒤쪽을 여닫게 만듭니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_leg",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "다리",
     "geoms": [
      "h_thigh_left",
      "h_thigh_right",
      "h_knee_left",
      "h_knee_right",
      "h_shin_left",
      "h_shin_right"
     ],
     "spec": "제작 제안: 폼 튜브나 마네킹 다리 + 바지",
     "size": "허벅지 굵기 약 130 mm (모델)",
     "qty": "2",
     "note": "가새와 겹치는 자리는 홈을 파서 끼웁니다. 고정부라 스윙에 영향이 없습니다.",
     "buyKeyword": "마네킹 다리",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=mannequin%20legs"
      }
     ]
    },
    {
     "id": "h_shoe",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "신발",
     "geoms": [
      "h_shoe_left",
      "h_shoe_right"
     ],
     "spec": "제작 제안: 실제 골프화",
     "size": "약 110 × 260 mm (모델)",
     "qty": "2",
     "note": "베이스에 나사로 고정합니다. 전원 공급기와 비상정지 상자를 가리지 않게 놓습니다.",
     "buyKeyword": "골프화",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20shoes"
      }
     ]
    }
   ],
   "geomPart": {
    "base": "base",
    "ballast_left": "ballast",
    "ballast_right": "ballast",
    "column": "column",
    "brace_left": "brace_side",
    "brace_right": "brace_side",
    "brace_rear": "brace_rear",
    "tilt_cheek_left": "tilt_cheek",
    "tilt_cheek_right": "tilt_cheek",
    "tilt_bolt": "tilt_bolt",
    "tilt_slot_left_0": "tilt_slot",
    "tilt_slot_left_1": "tilt_slot",
    "tilt_slot_left_2": "tilt_slot",
    "tilt_slot_left_3": "tilt_slot",
    "tilt_slot_right_0": "tilt_slot",
    "tilt_slot_right_1": "tilt_slot",
    "tilt_slot_right_2": "tilt_slot",
    "tilt_slot_right_3": "tilt_slot",
    "shelf": "shelf",
    "tilt_block": "tilt_block",
    "bearing_front": "bearing",
    "bearing_rear": "bearing",
    "tilt_knob_left": "tilt_knob",
    "tilt_knob_right": "tilt_knob",
    "axle": "axle",
    "collar_front": "collar",
    "collar_rear": "collar",
    "flange": "flange",
    "shoulder_bar": "shoulder_bar",
    "arm_left": "arm",
    "arm_right": "arm",
    "crossbar": "crossbar",
    "grip_clamp": "grip_clamp",
    "putter_grip": "putter",
    "putter_shaft": "putter",
    "putter_head": "putter",
    "ball": "ball",
    "ball_stripe": "ball",
    "target": "target",
    "target_line": "target",
    "t_angle_plate": "t_angle",
    "t_catch_pin": "t_catch_pin",
    "t_latch": "t_latch",
    "t_latch_pin": "t_latch",
    "e_servo": "e_servo",
    "t_servo_link": "t_servo_link",
    "motor_plate": "motor_plate",
    "motor": "motor",
    "motor_shaft": "motor",
    "motor_pulley": "motor_pulley",
    "axle_pulley": "axle_pulley",
    "timing_belt_0": "timing_belt",
    "timing_belt_1": "timing_belt",
    "encoder": "encoder",
    "encoder_coupling": "encoder_coupling",
    "encoder_bracket_0": "encoder_bracket",
    "encoder_bracket_1": "encoder_bracket",
    "e_powerbank": "e_powerbank",
    "e_pd_trigger": "e_pd_trigger",
    "e_fuse": "e_fuse",
    "e_buck": "e_buck",
    "e_estop_box": "e_estop",
    "e_estop_button": "e_estop",
    "e_wire_power_0": "e_wires_power",
    "e_wire_power_1": "e_wires_power",
    "e_wire_power_2": "e_wires_power",
    "e_wire_estop_0": "e_wires_power",
    "e_wire_motor_0": "e_wires_power",
    "e_wire_motor_1": "e_wires_power",
    "e_capacitor": "e_capacitor",
    "e_driver": "e_driver",
    "e_arduino": "e_arduino",
    "e_ir_sensor": "e_ir_sensor",
    "e_home_sensor": "e_home_sensor",
    "e_wire_ir_0": "e_wires_signal",
    "e_wire_ir_1": "e_wires_signal",
    "e_wire_ir_2": "e_wires_signal",
    "e_wire_ir_3": "e_wires_signal",
    "e_wire_servo_0": "e_wires_signal",
    "e_wire_servo_1": "e_wires_signal",
    "e_wire_servo_2": "e_wires_signal",
    "e_wire_encoder_0": "e_wires_signal",
    "e_wire_encoder_1": "e_wires_signal",
    "e_lidar": "e_lidar",
    "e_lidar_lens_0": "e_lidar",
    "e_lidar_lens_1": "e_lidar",
    "e_lidar_post": "e_lidar_post",
    "e_lidar_bracket": "e_lidar_post",
    "e_panel_box": "e_panel",
    "e_oled": "e_oled",
    "e_oled_screen": "e_oled",
    "e_arm_switch": "e_arm_switch",
    "e_button_up": "e_buttons",
    "e_button_down": "e_buttons",
    "e_wire_lidar_0": "e_wires_lidar",
    "e_wire_lidar_1": "e_wires_lidar",
    "e_wire_lidar_2": "e_wires_lidar",
    "e_wire_lidar_3": "e_wires_lidar",
    "e_wire_panel_0": "e_wires_lidar",
    "e_wire_panel_1": "e_wires_lidar",
    "e_wire_panel_2": "e_wires_lidar",
    "h_head": "h_head",
    "h_eye_left": "h_head",
    "h_eye_right": "h_head",
    "h_nose": "h_head",
    "h_ear_left": "h_head",
    "h_ear_right": "h_head",
    "h_cap": "h_head",
    "h_cap_brim": "h_head",
    "h_neck": "h_head",
    "h_chest": "h_chest",
    "h_shoulder_left": "h_chest",
    "h_shoulder_right": "h_chest",
    "h_upper_arm_left": "h_arm",
    "h_upper_arm_right": "h_arm",
    "h_elbow_left": "h_arm",
    "h_elbow_right": "h_arm",
    "h_forearm_left": "h_arm",
    "h_forearm_right": "h_arm",
    "h_hand_left": "h_hand",
    "h_hand_right": "h_hand",
    "h_belly": "h_body",
    "h_pelvis": "h_body",
    "h_thigh_left": "h_leg",
    "h_thigh_right": "h_leg",
    "h_knee_left": "h_leg",
    "h_knee_right": "h_leg",
    "h_shin_left": "h_leg",
    "h_shin_right": "h_leg",
    "h_shoe_left": "h_shoe",
    "h_shoe_right": "h_shoe"
   },
   "hw": {
    "rows": [
     {
      "name": "일반 NEMA 23 스텝모터 57H100",
      "item": "[REXBOT] 렉스봇 NEMA23 57각 100mm (57H100)",
      "qty": 1,
      "price": 12100,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=16097123",
      "parts": [
       "motor"
      ],
      "approx": false,
      "note": "토크·전류 사양 확인, 재고 12개"
     },
     {
      "name": "TB6600 스텝모터 드라이버",
      "item": "TB6600 스테핑 모터드라이버",
      "qty": 1,
      "price": 10780,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=10894384",
      "parts": [
       "e_driver"
      ],
      "approx": false,
      "note": "디바이스마트 품절, 입고 확인 (대신 TB6600 [DRI0043] 35,200원)"
     },
     {
      "name": "모터 풀리 HTD 5M 20T",
      "item": "HTD 5M 20T 8mm 15mm 폭",
      "qty": 1,
      "price": 10000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%2020T%20%ED%92%80%EB%A6%AC%208mm",
      "parts": [
       "motor_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "회전축 풀리 HTD 5M 60T",
      "item": "HTD 5M 60T 8mm 15mm 폭",
      "qty": 1,
      "price": 25000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%2060T%20%ED%92%80%EB%A6%AC%208mm",
      "parts": [
       "axle_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "타이밍 벨트 HTD 5M 400 mm",
      "item": "HTD 5M 폐루프 벨트 15mm 폭",
      "qty": 1,
      "price": 10000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=HTD%205M%20%EB%B2%A8%ED%8A%B8%20400mm%2015mm",
      "parts": [
       "timing_belt"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 커플링",
      "item": "알루미늄 플렉스 샤프트 커플러 5~8mm [1176] (구멍 확인)",
      "qty": 1,
      "price": 8360,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P013152825",
      "parts": [
       "encoder_coupling"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "엔코더 지지 스페이서 M3",
      "item": "M3 서포트 스페이서",
      "qty": 2,
      "price": 500,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=M3%20%EC%84%9C%ED%8F%AC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C",
      "parts": [
       "encoder_bracket"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "축 엔코더",
      "item": "증분형 광전 로터리 엔코더 400P/R [SEN0230]",
      "qty": 1,
      "price": 38610,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P008178822",
      "parts": [
       "encoder"
      ],
      "approx": false,
      "note": "600P/R 대신 400P/R. 디바이스마트 ENAB400-C 는 69,300원"
     },
     {
      "name": "전해 콘덴서 2200 µF 35V",
      "item": "NHA 35V 2200UF 16*25",
      "qty": 1,
      "price": 1331,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P015872163",
      "parts": [
       "e_capacitor"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "필로우 블록 베어링 KP08",
      "item": "베어링 블록 KP08",
      "qty": 2,
      "price": 4000,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P006190918",
      "parts": [
       "bearing"
      ],
      "approx": true,
      "note": "가격 미표시(견적 요청)"
     },
     {
      "name": "회전축 8 mm",
      "item": "8mm D컷 샤프트 D8 (길이 확인)",
      "qty": 1,
      "price": 9900,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16886324",
      "parts": [
       "axle"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "샤프트 칼라 8 mm",
      "item": "셋스크루형 샤프트 칼라",
      "qty": 2,
      "price": 2500,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm",
      "parts": [
       "collar"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "플랜지 커플링 8 mm",
      "item": "모터 플랜지커플링 MFC 내경 3~12파이 (8파이 선택)",
      "qty": 1,
      "price": 5500,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P017191063",
      "parts": [
       "flange"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 힌지 볼트 M10×130",
      "item": "고장력 육각 볼트 M10 130mm",
      "qty": 1,
      "price": 1310,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=18056644",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M10 너트",
      "item": "육각너트(스틸) M10 (판매 단위 확인)",
      "qty": 2,
      "price": 44,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16625357",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 고정 손잡이 볼트 M6",
      "item": "오각 노브볼트 M6x30",
      "qty": 2,
      "price": 660,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=10911392",
      "parts": [
       "tilt_knob"
      ],
      "approx": false,
      "note": "받침판 인서트 너트 깊이에 맞춰 길이 선택"
     },
     {
      "name": "M6 볼트 (걸림 핀·클램프)",
      "item": "철육각볼트 M6 (길이 선택)",
      "qty": 4,
      "price": 55,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=41151",
      "parts": [
       "t_catch_pin"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M6 나비너트 (그립 클램프)",
      "item": "나비 너트 - M6",
      "qty": 4,
      "price": 44,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1330965",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "걸쇠 복귀 스프링",
      "item": "인장 코일 스프링 8505",
      "qty": 1,
      "price": 1980,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15296403",
      "parts": [],
      "approx": false,
      "note": "치수 확인 (약하면 엘레파츠 1.5Ø/14Ø/60mm)"
     },
     {
      "name": "걸쇠 서보 MG996R",
      "item": "MG996R 호환 서보모터 180도 [VLT-MT056]",
      "qty": 1,
      "price": 7260,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961062",
      "parts": [
       "e_servo"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "보조배터리 PD 100W",
      "item": "Coms PD PPS 100W 보조배터리 20000mAh [UB459]",
      "qty": 1,
      "price": 80080,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15815126",
      "parts": [
       "e_powerbank"
      ],
      "approx": false,
      "note": "20V 출력 확인. 더 싸게: 아이씨뱅큐 엑티몬 PD65W 49,940원"
     },
     {
      "name": "PD 트리거 보드 20V",
      "item": "USB C PD 트리거 모듈 20V [HPRO-0010]",
      "qty": 1,
      "price": 3520,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=14993956",
      "parts": [
       "e_pd_trigger"
      ],
      "approx": false,
      "note": "디바이스마트 품절, 입고 확인"
     },
     {
      "name": "퓨즈와 퓨즈 홀더",
      "item": "자동차 블레이드 퓨즈 홀더 + 10A 퓨즈",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94",
      "parts": [
       "e_fuse"
      ],
      "approx": true,
      "note": "디바이스마트 품절"
     },
     {
      "name": "강압 컨버터 5V",
      "item": "XL4015 강하형 DC-DC 5A 가변 [SZH-PWSD-009]",
      "qty": 1,
      "price": 1650,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1321141",
      "parts": [
       "e_buck"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "비상정지 스위치 (2NC, 보호커버)",
      "item": "(PP-B275) 보호커버박스 일체형 비상정지스위치 (2B)",
      "qty": 1,
      "price": 36960,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019041521",
      "parts": [
       "e_estop"
      ],
      "approx": false,
      "note": "반품 불가 상품, 디바이스마트 품절"
     },
     {
      "name": "USB-C PD 100W 케이블",
      "item": "Coms USB 3.1 Type C PD 케이블 1M 100W 5A E-Marker [IF793]",
      "qty": 1,
      "price": 6050,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15816280",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "전원 전선 18AWG",
      "item": "UL2468 18AWG 2색 전원 케이블 키트 6M",
      "qty": 1,
      "price": 17600,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=12521271",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "아두이노 우노 R3",
      "item": "아두이노 우노 R3 호환 보드 (케이블 포함)",
      "qty": 1,
      "price": 14850,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007320613",
      "parts": [
       "e_arduino"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "적외선 공 감지 센서",
      "item": "(PP-A144) TCRT5000 모듈",
      "qty": 1,
      "price": 792,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019040557",
      "parts": [
       "e_ir_sensor"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "원점 센서 (포토 인터럽터)",
      "item": "포토 인터럽터 모듈 KY-010 [VLT-LCM019]",
      "qty": 1,
      "price": 1210,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15959474",
      "parts": [
       "e_home_sensor"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "엔코더 실드 케이블 4심",
      "item": "카나레 L-4E6S 1미터",
      "qty": 2,
      "price": 2860,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016613573",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 없음"
     },
     {
      "name": "점퍼선",
      "item": "점퍼 케이블 40pcs 20cm M/F",
      "qty": 1,
      "price": 3080,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007324313",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "케이블 타이",
      "item": "재사용 케이블타이 150mm (10개)",
      "qty": 2,
      "price": 209,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=12740846",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "거리 센서 TF-Luna",
      "item": "TF Luna I2C",
      "qty": 1,
      "price": 41836,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P013974134",
      "parts": [
       "e_lidar"
      ],
      "approx": false,
      "note": "디바이스마트는 176,000원 (구매대행)"
     },
     {
      "name": "안전 스위치 (커버 토글)",
      "item": "Illuminated Toggle Switch with Cover - Red [ada-3218]",
      "qty": 1,
      "price": 7920,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15819640",
      "parts": [
       "e_arm_switch"
      ],
      "approx": false,
      "note": "LED 12V용"
     },
     {
      "name": "채널 버튼 ▲▼",
      "item": "LED 메탈 푸쉬 스위치 링(파랑) [HX16-A3]",
      "qty": 2,
      "price": 4400,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1325031",
      "parts": [
       "e_buttons"
      ],
      "approx": false,
      "note": "모멘터리·5V LED 옵션 확인"
     },
     {
      "name": "각도 표시 OLED 1.3인치",
      "item": "아두이노 1.3인치 OLED 4핀 I2C 모듈 (WHITE) [VLT-OL002]",
      "qty": 1,
      "price": 9460,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961063",
      "parts": [
       "e_oled"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "조작 상자",
      "item": "Coms 하이박스 100x100x70 IP65",
      "qty": 1,
      "price": 2420,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016383262",
      "parts": [
       "e_panel"
      ],
      "approx": false,
      "note": "디바이스마트 하이박스는 재고 1개"
     }
    ],
    "total": 403301,
    "skip": {}
   }
  },
  "worm": {
   "stages": [
    {
     "n": 1,
     "title": "베이스와 밸러스트",
     "goal": "로봇이 올라설 평평하고 무거운 바닥을 만듭니다.",
     "steps": [
      "합판 18T 를 700 × 630 mm 로 재단합니다.",
      "바닥에 수평 조절 발을 달거나 수평인 자리를 고릅니다.",
      "뒤쪽 좌우에 밸러스트(추·모래주머니)를 고정합니다."
     ],
     "check": [
      "수평계로 앞뒤·좌우 수평 확인",
      "손으로 밀어도 바닥판이 미끄러지지 않는지"
     ],
     "extras": [
      {
       "name": "수평 조절 발 (선택)",
       "buyKeyword": "수평조절발 M8",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%88%98%ED%8F%89%EC%A1%B0%EC%A0%88%EB%B0%9C%20M8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=leveling%20feet%20M8"
        }
       ]
      }
     ]
    },
    {
     "n": 2,
     "title": "기둥과 가새",
     "goal": "회전축을 받칠 기둥을 세우고 세 방향에서 버팁니다.",
     "steps": [
      "구조목 2×4 두 장을 본드와 나사로 겹쳐 길이 약 1,150 mm 기둥을 만듭니다.",
      "기둥을 베이스 뒤쪽 가운데에 세웁니다.",
      "좌우 가새 2개(약 590 mm)와 뒤 가새 1개(약 585 mm)로 기둥을 버팁니다."
     ],
     "check": [
      "기둥이 앞뒤·좌우로 수직인지 (수평계·다림추)",
      "기둥 꼭대기를 좌우로 밀었을 때 흔들림이 거의 없는지"
     ],
     "extras": [
      {
       "name": "목공 본드",
       "buyKeyword": "목공용 본드",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EA%B3%B5%EC%9A%A9%20%EB%B3%B8%EB%93%9C"
        }
       ]
      },
      {
       "name": "목재용 나사",
       "buyKeyword": "목재용 피스 75mm",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2075mm"
        }
       ]
      }
     ]
    },
    {
     "n": 3,
     "title": "틸트 브래킷",
     "goal": "축 유닛을 0~20도 기울일 수 있는 힌지를 만듭니다.",
     "steps": [
      "합판 12T 140 × 140 mm 측판 두 장을 겹쳐 놓고, M10 힌지 구멍과 원호 긴 구멍(힌지 구멍 중심에서 반지름 50 mm, 폭 7 mm, 0~20°)을 한 번에 뚫습니다.",
      "측판 두 장을 기둥 꼭대기 양옆에 붙입니다.",
      "M10 볼트를 끼웁니다 (아직 조이지 않음)."
     ],
     "check": [
      "볼트 중심 높이: 틸트 0도 모델 기준 지면에서 약 1,179 mm",
      "볼트가 좌우(스윙 방향)와 나란한지",
      "두 측판의 원호 구멍이 겹쳐 보았을 때 어긋나지 않는지"
     ],
     "extras": [
      {
       "name": "디지털 각도계 (틸트 맞춤)",
       "buyKeyword": "디지털 각도계 자석",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%94%94%EC%A7%80%ED%84%B8%20%EA%B0%81%EB%8F%84%EA%B3%84%20%EC%9E%90%EC%84%9D"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=digital%20angle%20gauge%20magnetic"
        }
       ]
      }
     ]
    },
    {
     "n": 4,
     "title": "축 유닛 (받침판과 베어링)",
     "goal": "회전축이 정확히 일직선으로 돌 자리를 만들고, 틸트 각도를 고정합니다.",
     "steps": [
      "받침판(89 × 230 mm) 아래에 틸트 블록을 붙이고 M10 볼트에 겁니다.",
      "KP08 베어링 두 개를 140 mm 간격으로 받침판 위에 올립니다.",
      "8 mm 봉을 두 베어링에 끼운 채로 베어링 나사를 조입니다 (정렬 맞춤).",
      "받침판 양옆(힌지 볼트에서 뒤로 40 mm, 위로 31 mm)에 M6 인서트 너트를 박고, 측판의 원호 구멍으로 손잡이 볼트를 끼웁니다.",
      "디지털 각도계를 받침판 위에 올려 0·10·20° 중 하나로 맞추고 손잡이 볼트를 조입니다."
     ],
     "check": [
      "봉을 손가락으로 돌렸을 때 걸림 없이 도는지",
      "틸트 0도에서 받침판이 수평인지",
      "손잡이 볼트를 조인 뒤 받침판 뒤를 눌러도 각도가 바뀌지 않는지"
     ],
     "extras": [
      {
       "name": "M6 인서트 너트 (나무용)",
       "buyKeyword": "M6 인서트 너트 목재용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EC%9D%B8%EC%84%9C%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EB%AA%A9%EC%9E%AC%EC%9A%A9"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20threaded%20insert%20wood"
        }
       ]
      }
     ]
    },
    {
     "n": 5,
     "title": "회전축과 어깨 바",
     "goal": "유일한 관절인 회전축에 어깨 바를 답니다.",
     "steps": [
      "8 mm 연마봉(약 280 mm)의 플랜지·풀리·커플링 자리에 줄로 D컷(평면, 깊이 약 0.5 mm)을 냅니다.",
      "앞 칼라, GT2 풀리, 뒤 칼라를 차례로 끼우며 회전축을 두 베어링에 넣고, 칼라로 앞뒤 움직임을 없앱니다.",
      "플랜지 커플링을 어깨 바(30 × 40 × 400 mm) 가운데에 나사로 고정합니다.",
      "플랜지를 회전축 앞쪽 끝 D컷에 맞춰 고정합니다."
     ],
     "check": [
      "회전축 높이: 틸트 0도에서 지면에서 약 1,234 mm",
      "어깨 바를 손으로 돌렸을 때 부드럽게 도는지",
      "칼라를 조인 뒤 축이 앞뒤로 밀리지 않는지",
      "셋스크루가 모두 D컷 평면에 닿아 있는지 (둥근 면에 조이면 큰 토크에 미끄러짐)"
     ],
     "extras": [
      {
       "name": "평줄 (D컷 가공)",
       "buyKeyword": "평줄 철공용",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8F%89%EC%A4%84%20%EC%B2%A0%EA%B3%B5%EC%9A%A9"
        }
       ]
      },
      {
       "name": "나사 고정제 (중강도)",
       "buyKeyword": "나사 고정제 록타이트 243",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%82%98%EC%82%AC%20%EA%B3%A0%EC%A0%95%EC%A0%9C%20%EB%A1%9D%ED%83%80%EC%9D%B4%ED%8A%B8%20243"
        }
       ]
      }
     ]
    },
    {
     "n": 6,
     "title": "팔 삼각형과 그립 클램프",
     "goal": "어깨·두 팔·손이 하나의 단단한 삼각형이 되게 합니다.",
     "steps": [
      "팔 링크 두 개(20 × 30 × 약 580 mm)를 어깨 바에 M6 볼트로 답니다 (볼트 간격 320 mm).",
      "두 팔 아래 끝을 그립 클램프에 모아 고정합니다.",
      "두 팔 중간에 가로 보강대(200 mm)를 붙입니다. 이음부는 본드 + M6 볼트 4세트."
     ],
     "check": [
      "회전축에서 클램프 중심까지 540 mm",
      "클램프가 회전축 바로 아래에 오는지 (좌우 대칭이어야 정지 자세가 0도)",
      "삼각형을 비틀어도 이음부가 놀지 않는지"
     ],
     "extras": [
      {
       "name": "M6 볼트·와셔·너트 4세트",
       "buyKeyword": "M6 볼트 너트 와셔 세트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%99%80%EC%85%94%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%20nut%20washer%20set"
        }
       ]
      }
     ]
    },
    {
     "n": 7,
     "title": "퍼터 장착과 진자 시험",
     "goal": "퍼터를 물리고, 손으로 들었다 놓아 진자 퍼팅을 시험합니다.",
     "steps": [
      "34인치 퍼터 그립을 고무 시트와 함께 클램프에 물리고 M6 볼트 + 나비너트로 조입니다.",
      "라이각 70도로 헤드가 바닥과 나란하고, 헤드 바닥과 지면 사이가 5 mm 가 되게 맞춥니다.",
      "3 m 지점에 홀 표시를 하고, 퍼터를 20도 들어 올렸다가 놓아 공을 칩니다."
     ],
     "check": [
      "놓으면 저절로 0도로 돌아와 멈추는지",
      "스윙 중 헤드가 바닥에 닿지 않는지",
      "20도에서 공이 굴러간 거리 (시뮬레이션: 스팀프 10 그린에서 약 2.6 m)"
     ],
     "extras": [
      {
       "name": "M6 나비너트",
       "buyKeyword": "M6 나비너트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M6%20%EB%82%98%EB%B9%84%EB%84%88%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20wing%20nut"
        }
       ]
      },
      {
       "name": "고무 시트 2T",
       "buyKeyword": "고무판 2T",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A0%EB%AC%B4%ED%8C%90%202T"
        }
       ]
      }
     ]
    },
    {
     "n": 8,
     "title": "백스윙 걸쇠와 서보",
     "goal": "진자를 백스윙 각도에 걸어 두었다가, 서보가 걸쇠를 열면 중력으로 칩니다.",
     "steps": [
      "각도판을 받침판 앞쪽에 세우고, 어깨 바 오른쪽 끝(축에서 170 mm)에 걸림 핀을 답니다.",
      "걸쇠를 원하는 각도 구멍(예: 20°)에 꽂습니다. 진자를 들어 올리면 핀이 걸쇠에 걸려 멈춥니다.",
      "걸쇠 옆 각도판 뒤쪽에 서보를 달고, 서보 혼과 걸쇠를 연결 막대로 잇습니다.",
      "아직 전원 없이 시험합니다: 진자를 걸어 두고, 서보 혼을 손으로 돌려 걸쇠를 열어 공을 칩니다."
     ],
     "check": [
      "진자를 들면 걸쇠가 소리 나게 확실히 걸리는지",
      "서보 혼을 조금만 돌려도 걸쇠가 열리는지 (서보 힘보다 훨씬 작은 힘)",
      "걸쇠가 열린 뒤 핀이 걸리지 않고 지나가는지",
      "열린 걸쇠가 스프링으로 다시 닫히는지"
     ],
     "extras": [
      {
       "name": "걸쇠 복귀 스프링",
       "buyKeyword": "압축 스프링 소형",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%95%EC%B6%95%20%EC%8A%A4%ED%94%84%EB%A7%81%20%EC%86%8C%ED%98%95"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=small%20compression%20spring"
        }
       ]
      },
      {
       "name": "서보 브래킷",
       "buyKeyword": "MG996R 서보 브래킷",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%20%EB%B8%8C%EB%9E%98%ED%82%B7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo%20bracket"
        }
       ]
      }
     ]
    },
    {
     "n": 9,
     "title": "웜기어 모터, 들어 올리는 팔, 엔코더",
     "goal": "웜기어 모터가 팔로 진자를 들어 올리고, 팔 끝 고리를 서보로 열어 중력으로 칩니다.",
     "steps": [
      "받침판 뒤 끝에 모터 고정판(합판 12T 90 × 90 mm)을 세우고, 웜기어 출력축이 회전축과 일직선이 되게 구멍을 냅니다.",
      "회전축 뒤 끝(칼라 뒤)에 걸이 레버를 고정합니다. 레버 끝(축에서 60 mm)에 M3 핀을 답니다.",
      "웜기어 출력축에 들어 올리는 팔을 고정하고, 팔 끝에 경사면이 있는 고리와 고리 서보(MG90S)를 답니다.",
      "두 베어링 사이에 엔코더 지지대를 세우고, 회전축 위 59 mm 에 엔코더를 달아 GT2 벨트 1:1 로 잇습니다.",
      "프로그램: 고리가 핀을 잡은 상태로 웜기어를 돌려 엔코더 각도가 목표에 닿으면 멈춤 → 공 감지 → 서보로 고리 열기 → 팔을 0° 로 되돌림 → 돌아온 진자를 고리가 다시 잡음."
     ],
     "check": [
      "35° 까지 들어 올리는 동안 모터가 멈추지 않는지 (회전축 약 4.7 N·m, 모터 최대 약 5.4 N·m)",
      "전원을 꺼도 팔이 그 각도에 그대로 있는지 (웜기어 자기 잠김)",
      "고리를 열면 핀이 걸리지 않고 빠지는지, 팔이 진자의 스윙 길에 닿지 않는지",
      "진자를 1° 움직이면 엔코더가 바뀌는지 (400P/R 4체배 약 4.4 카운트)"
     ],
     "extras": [
      {
       "name": "M3 볼트·너트 (핀·고리)",
       "buyKeyword": "M3 볼트 너트 세트",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M3%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M3%20%EB%B3%BC%ED%8A%B8%20%EB%84%88%ED%8A%B8%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M3%20bolt%20nut%20set"
        }
       ]
      },
      {
       "name": "셋스크루 칼라 (팔 고정)",
       "buyKeyword": "샤프트 칼라 셋스크루",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%20%EC%85%8B%EC%8A%A4%ED%81%AC%EB%A3%A8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%20%EC%85%8B%EC%8A%A4%ED%81%AC%EB%A3%A8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=shaft%20collar%20set%20screw"
        }
       ]
      }
     ]
    },
    {
     "n": 10,
     "title": "전원과 비상정지 (보조배터리)",
     "goal": "보조배터리 PD 20V 를 12V 로 낮춰 웜기어 모터 드라이버에, 5V 로 낮춰 제어 장치에 주고, 언제든 모터를 끊을 수 있게 합니다.",
     "steps": [
      "보조배터리, PD 트리거 보드, 퓨즈, 강압 컨버터를 베이스 앞쪽 왼편에, 비상정지 상자를 앞쪽 오른편에 고정합니다.",
      "PD 트리거를 20V 로 맞추고, 테스터로 20V 가 나오는지 먼저 확인합니다.",
      "두 번째 강압 컨버터의 출력을 12V 로 맞추고, 20V → 퓨즈 → 비상정지 접점1 → 12V 강압 → DC 모터 드라이버로 잇습니다. 드라이버 입력에 2200 µF 35V 콘덴서를 답니다.",
      "강압 컨버터 출력을 5.1V 로 맞춘 뒤 아두이노·서보 전원으로 씁니다."
     ],
     "check": [
      "전원을 넣기 전에 테스터로 20V·12V·5V 극성과 단락 확인",
      "비상정지를 누르면 모터 드라이버 전원이 꺼지는지",
      "대기 상태로 몇 분 두어도 보조배터리가 저절로 꺼지지 않는지",
      "모터를 갑자기 움직여도 아두이노가 리셋되지 않는지",
      "배선이 흔들리는 진자·퍼터에 닿지 않는지"
     ],
     "extras": [
      {
       "name": "USB-C 케이블 (PD 100W, e-marker)",
       "buyKeyword": "USB C 케이블 100W",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=USB%20C%20%EC%BC%80%EC%9D%B4%EB%B8%94%20100W"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20cable%20100W"
        }
       ]
      },
      {
       "name": "케이블 타이",
       "buyKeyword": "케이블 타이",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%ED%83%80%EC%9D%B4"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도 (샘플1 기준: 승압 컨버터와 폐루프 드라이버 자리를 12V 강압과 DC 모터 드라이버로 바꿔 보세요)"
     }
    },
    {
     "n": 11,
     "title": "아두이노와 센서",
     "goal": "아두이노가 공을 감지하고, 걸쇠를 열고, 모터와 센서를 다루게 합니다.",
     "steps": [
      "아두이노를 기둥 뒷면 드라이버 위에 붙입니다.",
      "적외선 센서를 공 자리 바로 아래 매트에 묻고(투명 아크릴 창), 원점 센서를 각도판 0° 자리에 답니다.",
      "아래 핀 배치표대로 연결합니다. 엔코더 A·B 는 풀업이 필요합니다 (내부 풀업, 노이즈가 있으면 4.7 kΩ 외부 풀업).",
      "적외선 센서의 감도 나사를 돌려, 공을 올리면 켜지고 공을 치우면 꺼지게 맞춥니다.",
      "동작 순서: ① 전원을 켜면 원점 센서로 0° 를 찾음 → ② 모터로 진자를 들어 걸쇠에 걸고 모터 힘을 풂(ENA) → ③ 적외선 센서가 공을 1.5초 동안 계속 감지 → ④ 서보로 걸쇠를 열어 중력으로 퍼팅 → ⑤ 서보 복귀, 다음 공을 기다림"
     ],
     "check": [
      "공을 놓고 1.5초 뒤에 퍼팅하는지, 그 전에 공을 치우면 취소되는지",
      "손을 센서 위로 스치기만 해서는 퍼팅하지 않는지",
      "원점 찾기: 전원을 켜면 진자가 천천히 움직여 원점 센서에서 0° 를 잡는지",
      "비상정지를 누르면 D9 가 HIGH 가 되고 펄스와 서보가 멈추는지",
      "엔코더 각도와 각도기로 잰 각도 차이가 0.5° 이내인지"
     ],
     "extras": [
      {
       "name": "점퍼선",
       "buyKeyword": "점퍼선 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%90%ED%8D%BC%EC%84%A0%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=dupont%20jumper%20wire"
        }
       ]
      },
      {
       "name": "4.7kΩ 저항",
       "buyKeyword": "저항 4.7K",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%A0%80%ED%95%AD%204.7K"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=4.7k%20resistor"
        }
       ]
      },
      {
       "name": "투명 아크릴 판 2T (센서 창)",
       "buyKeyword": "아크릴판 2T 투명",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%ED%81%AC%EB%A6%B4%ED%8C%90%202T%20%ED%88%AC%EB%AA%85"
        }
       ]
      },
      {
       "name": "나사 단자 실드 (선택)",
       "buyKeyword": "아두이노 우노 터미널 실드",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20%ED%84%B0%EB%AF%B8%EB%84%90%20%EC%8B%A4%EB%93%9C"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=arduino%20uno%20screw%20terminal%20shield"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도"
     },
     "table": {
      "head": [
       "아두이노 핀",
       "연결",
       "설정과 쓰임"
      ],
      "rows": [
       [
        "D2",
        "축 엔코더 A (초록)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D3",
        "축 엔코더 B (흰색)",
        "인터럽트 입력, 풀업"
       ],
       [
        "D4",
        "적외선 공 감지 센서 DO",
        "공이 있으면 LOW, 1.5초 연속이면 퍼팅"
       ],
       [
        "D5",
        "드라이버 PUL+",
        "스텝 펄스 출력"
       ],
       [
        "D6",
        "드라이버 DIR+",
        "방향 출력"
       ],
       [
        "D7",
        "드라이버 ENA+",
        "모터 힘 풀기 (걸쇠가 잡은 뒤, 중력 릴리스)"
       ],
       [
        "D8",
        "원점 센서 OUT",
        "스윙 0° 감지"
       ],
       [
        "D9",
        "비상정지 접점2 (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 HIGH → 즉시 정지"
       ],
       [
        "D10",
        "걸쇠 서보 SIG",
        "서보 제어 (걸쇠 열기·닫기)"
       ],
       [
        "D11",
        "안전 스위치 (다른 쪽은 GND)",
        "INPUT_PULLUP, 켜면 LOW → 모터 동작 허용"
       ],
       [
        "A0",
        "채널 버튼 ▲ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A1",
        "채널 버튼 ▼ (다른 쪽은 GND)",
        "INPUT_PULLUP, 누르면 LOW"
       ],
       [
        "A4 (SDA)",
        "TF-Luna 3번 핀 SDA, OLED SDA",
        "I2C 데이터 (TF-Luna 0x10, OLED 0x3C)"
       ],
       [
        "A5 (SCL)",
        "TF-Luna 4번 핀 SCL, OLED SCL",
        "I2C 클록"
       ],
       [
        "5V",
        "엔코더 VCC, 적외선 센서 VCC, 원점 센서 VCC, TF-Luna 1번 핀",
        "센서 전원 (서보는 강압 5V 에서 직접)"
       ],
       [
        "3.3V",
        "OLED VCC",
        "I2C 풀업을 3.3V 로 둠 (TF-Luna 통신 전압)"
       ],
       [
        "GND",
        "모든 센서·서보·스위치 GND, TF-Luna 2번·5번 핀, 드라이버 PUL−·DIR−·ENA−, 강압 컨버터 GND",
        "공통 접지 (TF-Luna 5번 핀 GND = I2C 모드)"
       ],
       [
        "5V 핀 / USB",
        "강압 컨버터 5V / 컴퓨터 USB",
        "평소 전원은 강압 5V, USB 는 프로그램을 올릴 때만"
       ]
      ]
     }
    },
    {
     "n": 12,
     "title": "거리 센서와 조작부 (자동 퍼팅)",
     "goal": "TF-Luna 로 홀까지 거리를 재고, 그 거리에 맞는 백스윙으로 스스로 퍼팅합니다. 조작 상자에서 안전 스위치를 켜고 채널을 고릅니다.",
     "steps": [
      "거리 센서 지지대를 틸트 측판에 붙이고, 끝 받침에 TF-Luna 를 머리 왼쪽(홀 쪽)에 렌즈가 홀을 수평으로 보게 답니다. 5번 핀(CFG)을 GND 에 이어 I2C 모드로 씁니다.",
      "조작 상자(100 × 100 × 70)를 베이스 뒤 오른쪽에 고정하고, 윗면에 OLED 창, 안전 스위치, 채널 버튼 ▲▼ 구멍을 냅니다. 상자 선은 기둥 뒷면을 따라 아두이노로 보냅니다.",
      "핀 배치표대로 잇습니다. TF-Luna 와 OLED 는 I2C(A4·A5)를 같이 쓰고, OLED 전원은 3.3V 입니다. 안전 스위치는 D11, 채널 버튼은 A0·A1 입니다.",
      "홀에 깃대나 흰 표적판을 세워 TF-Luna 가 그것까지의 거리를 재게 합니다. 센서와 공 자리의 앞뒤 차이(약 8 cm)는 프로그램에서 빼 줍니다.",
      "자동 퍼팅 순서: ① 안전 스위치를 켬 (꺼져 있으면 모터가 움직이지 않음) → ② TF-Luna 로 홀까지 거리를 잼 → ③ 고른 채널의 보정표에서 백스윙 각도를 골라 OLED 에 거리·채널·각도를 표시 → ④ 모터로 진자를 그 각도까지 들어 유지 → ⑤ 적외선 센서가 공을 1.5초 감지하면 모터 힘을 풀어 중력으로 치거나(중력 릴리스), 모터로 침(모터 구동)",
      "자동 퍼팅에서는 각도가 매번 바뀌므로 걸쇠를 젖혀 두고 모터로 유지합니다. 모터가 유지하는 동안 10~20 W 를 쓰므로 배터리 시간이 줄어듭니다."
     ],
     "check": [
      "TF-Luna 가 3 m 깃대까지 거리를 ±6 cm 안으로 재는지 (OLED 로 확인)",
      "안전 스위치를 끄면 모터가 움직이지 않는지",
      "▲▼ 로 채널이 바뀌고 OLED 에 표시되는지",
      "백스윙 10~35° 에서 각도별 거리를 재서 채널별 보정표를 만들었는지",
      "비상정지가 눌리면 진자가 멈춘 채 있는지",
      "보조배터리 한 번 충전으로 몇 시간 쓰는지 기록"
     ],
     "extras": [
      {
       "name": "홀 깃대 (거리 측정 표적)",
       "buyKeyword": "퍼팅 연습 깃대",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EC%97%B0%EC%8A%B5%20%EA%B9%83%EB%8C%80"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20green%20flag"
        }
       ]
      },
      {
       "name": "M3 볼트·스페이서 (센서·OLED 고정)",
       "buyKeyword": "M3 볼트 스페이서 세트",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=M3%20%EB%B3%BC%ED%8A%B8%20%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%84%9C%20%EC%84%B8%ED%8A%B8"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=M3%20standoff%20kit"
        }
       ]
      },
      {
       "name": "케이블 글랜드 (조작 상자 선 구멍)",
       "buyKeyword": "케이블 글랜드 PG7",
       "buy": [
        {
         "shop": "디바이스마트",
         "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "엘레파츠",
         "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%BC%80%EC%9D%B4%EB%B8%94%20%EA%B8%80%EB%9E%9C%EB%93%9C%20PG7"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=cable%20gland%20PG7"
        }
       ]
      }
     ]
    },
    {
     "n": 13,
     "title": "외형 커버 (완성)",
     "goal": "사람 모습의 커버를 씌워 완성합니다. 기능에는 필요 없는 선택 단계입니다.",
     "steps": [
      "머리·배·골반·다리·신발은 고정부(기둥, 베이스, 거리 센서 지지대)에 붙입니다.",
      "가슴·팔·손 커버는 흔들리는 부분에 붙으므로 가벼운 폼으로 만듭니다.",
      "배와 골반 커버는 뒤쪽을 여닫게 만들어 제어 보드와 배선에 손이 닿게 합니다.",
      "커버를 단 뒤 흔들리는 부분의 무게를 다시 재서 모델에 반영하고, 보정표를 다시 확인합니다."
     ],
     "check": [
      "커버가 스윙 중 기둥·가새·각도판·서보에 닿지 않는지",
      "커버를 단 뒤에도 정지 자세가 0도인지 (좌우 무게 균형)",
      "머리 커버가 거리 센서의 렌즈를 가리지 않는지"
     ],
     "extras": [
      {
       "name": "티셔츠·바지 (어린이 큰 치수 등)",
       "buyKeyword": "골프 티셔츠",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%ED%8B%B0%EC%85%94%EC%B8%A0"
        }
       ]
      },
      {
       "name": "골프 모자",
       "buyKeyword": "골프 모자",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EB%AA%A8%EC%9E%90"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20cap"
        }
       ]
      }
     ]
    }
   ],
   "parts": [
    {
     "id": "base",
     "stage": 1,
     "kind": "나무 부재",
     "name": "베이스 판",
     "geoms": [
      "base"
     ],
     "spec": "합판 18T",
     "size": "700 × 630 mm",
     "qty": "1",
     "note": "로봇 전체가 올라서는 바닥판입니다. 앞쪽 끝은 공에서 약 90 mm 떨어집니다."
    },
    {
     "id": "ballast",
     "stage": 1,
     "kind": "기성 부품",
     "name": "밸러스트",
     "geoms": [
      "ballast_left",
      "ballast_right"
     ],
     "spec": "추 또는 모래주머니",
     "size": "약 160 × 140 × 60 mm",
     "qty": "2",
     "note": "베이스 뒤쪽 좌우에 놓아 스윙할 때 로봇이 흔들리거나 밀리지 않게 합니다.",
     "buyKeyword": "모래주머니 웨이트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%AA%A8%EB%9E%98%EC%A3%BC%EB%A8%B8%EB%8B%88%20%EC%9B%A8%EC%9D%B4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=sandbag%20weight"
      }
     ]
    },
    {
     "id": "column",
     "stage": 2,
     "kind": "나무 부재",
     "name": "기둥",
     "geoms": [
      "column"
     ],
     "spec": "구조목 2×4 두 겹 (76 × 89)",
     "size": "길이 약 1,150 mm",
     "qty": "1조",
     "note": "회전축 유닛을 받치는 등뼈입니다. 두 장을 본드와 나사로 겹쳐 붙입니다."
    },
    {
     "id": "brace_side",
     "stage": 2,
     "kind": "나무 부재",
     "name": "좌우 가새",
     "geoms": [
      "brace_left",
      "brace_right"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 590 mm",
     "qty": "2",
     "note": "기둥 아래쪽을 좌우에서 버팁니다. 스윙 방향(좌우)으로 기둥이 흔들리는 것을 막는 가장 중요한 보강재입니다."
    },
    {
     "id": "brace_rear",
     "stage": 2,
     "kind": "나무 부재",
     "name": "뒤 가새",
     "geoms": [
      "brace_rear"
     ],
     "spec": "구조목 2×4",
     "size": "길이 약 585 mm",
     "qty": "1",
     "note": "기둥이 앞뒤로 기우는 것을 막습니다."
    },
    {
     "id": "tilt_cheek",
     "stage": 3,
     "kind": "나무 부재",
     "name": "틸트 측판",
     "geoms": [
      "tilt_cheek_left",
      "tilt_cheek_right"
     ],
     "spec": "합판 12T",
     "size": "140 × 140 mm",
     "qty": "2",
     "note": "기둥 꼭대기 양옆에 붙여 틸트 힌지 볼트를 받칩니다."
    },
    {
     "id": "tilt_bolt",
     "stage": 3,
     "kind": "기성 부품",
     "name": "틸트 힌지 볼트",
     "geoms": [
      "tilt_bolt"
     ],
     "spec": "M10 볼트·너트",
     "size": "길이 약 130 mm 이상",
     "qty": "1",
     "note": "측판 두 장을 관통하는 힌지입니다. 축 유닛이 이 볼트를 중심으로 0~20도 기울어집니다.",
     "buyKeyword": "M10 육각볼트 130mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M10%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%20130mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M10%20hex%20bolt%20130mm"
      }
     ]
    },
    {
     "id": "tilt_slot",
     "stage": 3,
     "kind": "제작 부품",
     "name": "틸트 고정 원호 구멍",
     "geoms": [],
     "spec": "측판에 뚫는 원호 긴 구멍, 폭 7 mm",
     "size": "힌지 볼트 중심에서 반지름 약 50 mm, 0~20°",
     "qty": "2",
     "note": "두 측판을 겹쳐 한 번에 뚫습니다. 4단계의 손잡이 볼트가 이 구멍을 지나 받침판을 잡아, 스윙 반동에도 틸트 각도가 밀리지 않게 합니다."
    },
    {
     "id": "shelf",
     "stage": 4,
     "kind": "나무 부재",
     "name": "받침판",
     "geoms": [
      "shelf"
     ],
     "spec": "합판 18T",
     "size": "89 × 230 mm",
     "qty": "1",
     "note": "베어링 두 개와 모터를 한 판 위에 올려 축 정렬을 유지합니다."
    },
    {
     "id": "tilt_block",
     "stage": 4,
     "kind": "나무 부재",
     "name": "틸트 블록",
     "geoms": [
      "tilt_block"
     ],
     "spec": "각재",
     "size": "89 × 60 × 34 mm",
     "qty": "1",
     "note": "받침판 아래에 붙어 틸트 힌지 볼트에 걸립니다."
    },
    {
     "id": "bearing",
     "stage": 4,
     "kind": "기성 부품",
     "name": "필로우 블록 베어링",
     "geoms": [
      "bearing_front",
      "bearing_rear"
     ],
     "spec": "KP08 (축 지름 8 mm)",
     "size": "간격 140 mm",
     "qty": "2",
     "note": "회전축을 앞뒤 두 곳에서 받칩니다. 두 베어링 구멍이 일직선이어야 축이 걸림 없이 돕니다.",
     "buyKeyword": "KP08 필로우블록 베어링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=KP08%20%ED%95%84%EB%A1%9C%EC%9A%B0%EB%B8%94%EB%A1%9D%20%EB%B2%A0%EC%96%B4%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=KP08%20pillow%20block%20bearing"
      }
     ]
    },
    {
     "id": "tilt_knob",
     "stage": 4,
     "kind": "기성 부품",
     "name": "틸트 고정 손잡이 볼트",
     "geoms": [
      "tilt_knob_left",
      "tilt_knob_right"
     ],
     "spec": "M6 손잡이 볼트(노브) + 받침판 옆면 M6 인서트 너트",
     "size": "볼트 길이 약 30 mm",
     "qty": "2",
     "note": "측판의 원호 구멍을 지나 받침판 옆면의 인서트 너트에 조입니다. 풀면 틸트를 바꾸고, 조이면 각도가 고정됩니다.",
     "buyKeyword": "M6 손잡이 볼트 노브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%86%90%EC%9E%A1%EC%9D%B4%20%EB%B3%BC%ED%8A%B8%20%EB%85%B8%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20knob%20bolt"
      }
     ]
    },
    {
     "id": "axle",
     "stage": 5,
     "kind": "기성 부품",
     "name": "회전축",
     "geoms": [
      "axle"
     ],
     "spec": "8 mm 연마봉, 풀리·커플링·플랜지 자리에 D컷(평면)",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "로봇에서 유일하게 도는 관절입니다. 어깨·팔·퍼터 전체가 이 축 하나로 흔들립니다. 셋스크루는 D컷 평면에 조여야 최대 약 5 N·m 의 토크에도 미끄러지지 않습니다.",
     "buyKeyword": "8mm 연마봉 300mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%97%B0%EB%A7%88%EB%B4%89%20300mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20linear%20shaft%20300mm"
      }
     ]
    },
    {
     "id": "collar",
     "stage": 5,
     "kind": "기성 부품",
     "name": "샤프트 칼라",
     "geoms": [
      "collar_front",
      "collar_rear"
     ],
     "spec": "8 mm 축용 칼라 (셋스크루형)",
     "size": "외경 약 18 mm",
     "qty": "2",
     "note": "두 베어링 바깥쪽에 끼워 회전축이 앞뒤로 밀리지 않게 합니다.",
     "buyKeyword": "샤프트 칼라 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shaft%20collar%208mm"
      }
     ]
    },
    {
     "id": "flange",
     "stage": 5,
     "kind": "기성 부품",
     "name": "플랜지 커플링",
     "geoms": [
      "flange"
     ],
     "spec": "8 mm 축용 플랜지",
     "size": "지름 약 40 mm",
     "qty": "1",
     "note": "회전축을 어깨 바에 나사로 고정합니다.",
     "buyKeyword": "8mm 축 플랜지 커플링",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=8mm%20%EC%B6%95%20%ED%94%8C%EB%9E%9C%EC%A7%80%20%EC%BB%A4%ED%94%8C%EB%A7%81"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=8mm%20rigid%20flange%20coupling"
      }
     ]
    },
    {
     "id": "shoulder_bar",
     "stage": 5,
     "kind": "나무 부재",
     "name": "어깨 바",
     "geoms": [
      "shoulder_bar"
     ],
     "spec": "각재 30 × 40",
     "size": "길이 400 mm",
     "qty": "1",
     "note": "사람의 양 어깨에 해당합니다. 가운데에 플랜지, 양 끝 가까이에 팔이 붙습니다."
    },
    {
     "id": "axle_pulley",
     "stage": 5,
     "kind": "기성 부품",
     "name": "엔코더 구동 풀리",
     "geoms": [
      "axle_pulley"
     ],
     "spec": "GT2 20T, 구멍 8 mm, 벨트 폭 6 mm 용",
     "size": "피치 지름 약 12.7 mm",
     "qty": "1",
     "note": "두 베어링 사이 회전축에 끼웁니다. 축을 베어링에 넣을 때 미리 끼워 두어야 합니다. 9단계에서 엔코더와 벨트로 잇습니다.",
     "buyKeyword": "GT2 풀리 20T 8mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20pulley%2020T%208mm%20bore"
      }
     ]
    },
    {
     "id": "arm",
     "stage": 6,
     "kind": "나무 부재",
     "name": "팔 링크",
     "geoms": [
      "arm_left",
      "arm_right"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 약 580 mm",
     "qty": "2",
     "note": "어깨 바와 그립 클램프를 이어 삼각형을 만듭니다. 위쪽 볼트 간격은 320 mm 입니다."
    },
    {
     "id": "crossbar",
     "stage": 6,
     "kind": "나무 부재",
     "name": "가로 보강대",
     "geoms": [
      "crossbar"
     ],
     "spec": "각재 20 × 30",
     "size": "길이 200 mm",
     "qty": "1",
     "note": "두 팔 중간을 이어 삼각형이 비틀리지 않게 합니다."
    },
    {
     "id": "grip_clamp",
     "stage": 6,
     "kind": "나무 부재",
     "name": "그립 클램프",
     "geoms": [
      "grip_clamp"
     ],
     "spec": "단단한 나무 블록 두 쪽",
     "size": "합쳐서 80 × 60 × 100 mm",
     "qty": "1조",
     "note": "퍼터 그립을 물어 잡는 '손'입니다. 회전축에서 클램프 중심까지 540 mm. M6 볼트와 나비너트, 고무 시트로 조입니다."
    },
    {
     "id": "putter",
     "stage": 7,
     "kind": "기성 부품",
     "name": "퍼터",
     "geoms": [
      "putter_grip",
      "putter_shaft",
      "putter_head"
     ],
     "spec": "34인치, 라이각 70도",
     "size": "헤드 350 g, 샤프트 110 g, 그립 60 g (모델 값)",
     "qty": "1",
     "note": "일반 퍼터를 그대로 씁니다. 클램프에 물렸을 때 헤드 바닥과 지면 사이가 5 mm 가 되게 높이를 맞춥니다.",
     "buyKeyword": "퍼터 34인치",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%84%B0%2034%EC%9D%B8%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putter%2034%20inch"
      }
     ]
    },
    {
     "id": "ball",
     "stage": 7,
     "kind": "시험 용품",
     "name": "골프공",
     "geoms": [
      "ball",
      "ball_stripe"
     ],
     "spec": "일반 골프공",
     "size": "지름 42.67 mm, 45.93 g",
     "qty": "1",
     "note": "어드레스에서 페이스와 공 사이를 약 2 mm 띄웁니다.",
     "buyKeyword": "골프공",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%EA%B3%B5"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20ball"
      }
     ]
    },
    {
     "id": "target",
     "stage": 7,
     "kind": "시험 용품",
     "name": "홀 표시",
     "geoms": [
      "target",
      "target_line"
     ],
     "spec": "그린 위 표시 (테이프 등)",
     "size": "3 m 지점, 지름 108 mm",
     "qty": "1",
     "note": "거리 시험용 표시입니다. 시뮬레이션에서는 공이 떨어지지 않습니다.",
     "buyKeyword": "퍼팅 매트",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8D%BC%ED%8C%85%20%EB%A7%A4%ED%8A%B8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=putting%20mat"
      }
     ]
    },
    {
     "id": "t_angle",
     "stage": 8,
     "kind": "제작 부품",
     "name": "백스윙 각도판",
     "geoms": [
      "t_angle_plate"
     ],
     "spec": "합판 12T 부채꼴, 10~35° 를 5° 간격으로 구멍",
     "size": "반지름 약 130~220 mm (모델)",
     "qty": "1",
     "note": "받침판 앞쪽에 세워 고정합니다. 걸쇠와 서보를 원하는 각도 구멍에 달아 백스윙 각도를 정합니다. 0° 자리에는 원점 센서가 붙습니다."
    },
    {
     "id": "t_catch_pin",
     "stage": 8,
     "kind": "기성 부품",
     "name": "걸림 핀",
     "geoms": [
      "t_catch_pin"
     ],
     "spec": "M6 볼트 (어깨 바 오른쪽 끝)",
     "size": "회전축에서 170 mm",
     "qty": "1",
     "note": "진자를 들어 올리면 이 핀이 각도판 쪽으로 내려가 걸쇠에 걸립니다. 무게가 작아 스윙에는 거의 영향이 없습니다.",
     "buyKeyword": "M6 육각볼트 50mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=M6%20%EC%9C%A1%EA%B0%81%EB%B3%BC%ED%8A%B8%2050mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=M6%20bolt%2050mm"
      }
     ]
    },
    {
     "id": "t_latch",
     "stage": 8,
     "kind": "제작 부품",
     "name": "걸쇠",
     "geoms": [
      "t_latch",
      "t_latch_pin"
     ],
     "spec": "알루미늄 판 3T 또는 단단한 나무, 경사면 + 복귀 스프링",
     "size": "약 28 × 18 × 14 mm",
     "qty": "1",
     "note": "핀이 내려오면 경사면으로 밀려 열렸다가 스프링으로 닫혀 핀을 잡습니다. 서보가 당기면 열립니다. 각도를 매번 바꾸는 자동 퍼팅에서는 젖혀서 고정해 둡니다.",
     "buyKeyword": "알루미늄 판 3T",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%8C%90%203T"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20plate%203mm"
      }
     ]
    },
    {
     "id": "e_servo",
     "stage": 8,
     "kind": "전자 부품",
     "name": "걸쇠 서보",
     "geoms": [
      "e_servo"
     ],
     "spec": "MG996R 정도 (메탈 기어, 5V)",
     "size": "약 41 × 20 × 43 mm",
     "qty": "1",
     "note": "아두이노 명령으로 걸쇠를 엽니다. 걸쇠를 여는 짧은 순간에만 힘을 써서 배터리 소모가 거의 없습니다. 전원은 강압 컨버터 5V 에서 직접 받습니다.",
     "buyKeyword": "MG996R 서보모터",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=MG996R%20%EC%84%9C%EB%B3%B4%EB%AA%A8%ED%84%B0"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=MG996R%20servo"
      }
     ]
    },
    {
     "id": "t_servo_link",
     "stage": 8,
     "kind": "제작 부품",
     "name": "서보 연결 막대",
     "geoms": [
      "t_servo_link"
     ],
     "spec": "2 mm 강선(푸시로드) 또는 짧은 줄",
     "size": "길이 약 20 mm",
     "qty": "1",
     "note": "서보 혼과 걸쇠를 잇습니다. 걸쇠가 스프링으로 닫힐 수 있게 약간의 여유를 둡니다.",
     "buyKeyword": "RC 푸시로드 2mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=RC%20%ED%91%B8%EC%8B%9C%EB%A1%9C%EB%93%9C%202mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=RC%20pushrod%202mm"
      }
     ]
    },
    {
     "id": "motor_plate",
     "stage": 9,
     "kind": "나무 부재",
     "name": "모터 고정판",
     "geoms": [
      "motor_plate"
     ],
     "spec": "합판 12T",
     "size": "90 × 90 mm",
     "qty": "1",
     "note": "받침판 뒤 끝에 세워 모터를 회전축과 일직선으로 고정합니다. 가운데 구멍은 모터 앞 돌출부에 맞춥니다 (NEMA 23: 지름 38.1 mm)."
    },
    {
     "id": "motor",
     "stage": 9,
     "kind": "기성 부품",
     "name": "웜기어 모터",
     "geoms": [
      "motor",
      "motor_can",
      "motor_shaft"
     ],
     "spec": "12V 웜기어 DC 모터 WGM32-2946 (메탈기어, 감속비 1/3037 선택)",
     "size": "기어박스 약 46 × 46 × 34 mm, 모터 지름 약 33 mm",
     "qty": "1",
     "note": "출력축이 회전축 뒤에 일직선으로 오게 모터 고정판에 답니다. 회전축과 잇지 않고, 출력축의 '들어 올리는 팔'이 회전축의 걸이 레버를 고리로 잡아 진자를 들어 올립니다. 최대 약 55 kg·cm(5.4 N·m)라 약 41° 까지 들 수 있고, 웜기어는 스스로 잠겨 전원 없이도 그 각도를 유지합니다. 감속비가 커 35° 까지 드는 데 약 3초 걸립니다.",
     "buyKeyword": "웜기어 모터 12V",
     "buy": [
      {
       "shop": "아이씨뱅큐 WGM32-2946 (상품)",
       "url": "https://www.icbanq.com/P017191540",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%9B%9C%EA%B8%B0%EC%96%B4%20%EB%AA%A8%ED%84%B0%2012V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%9B%9C%EA%B8%B0%EC%96%B4%20%EB%AA%A8%ED%84%B0%2012V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%9B%9C%EA%B8%B0%EC%96%B4%20%EB%AA%A8%ED%84%B0%2012V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%9B%9C%EA%B8%B0%EC%96%B4%20%EB%AA%A8%ED%84%B0%2012V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=12V%20worm%20gear%20motor%20high%20torque"
      }
     ]
    },
    {
     "id": "lift_arm",
     "stage": 9,
     "kind": "제작 부품",
     "name": "들어 올리는 팔과 고리",
     "geoms": [
      "lift_arm",
      "lift_hook"
     ],
     "spec": "알루미늄 판 3T 또는 합판 12T, 끝에 걸이 핀을 잡는 고리",
     "size": "팔 길이 약 70 mm",
     "qty": "1",
     "note": "웜기어 출력축에 고정합니다. 끝의 고리가 회전축 걸이 레버의 핀을 잡고, 서보가 고리를 열면 진자가 중력으로 내려갑니다. 다시 올라오는 진자는 고리의 경사면에 밀려 다시 걸립니다."
    },
    {
     "id": "e_hook_servo",
     "stage": 9,
     "kind": "전자 부품",
     "name": "고리 서보",
     "geoms": [
      "e_hook_servo"
     ],
     "spec": "마이크로 서보 MG90S (메탈 기어, 5V)",
     "size": "약 23 × 12 × 22 mm",
     "qty": "1",
     "note": "들어 올리는 팔 위에 달려 함께 돕니다. 고리를 여는 순간만 힘을 씁니다. 배선은 팔이 도는 범위(0~40°)만큼 여유를 둡니다.",
     "buyKeyword": "MG90S 서보",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=MG90S%20%EC%84%9C%EB%B3%B4"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=MG90S%20%EC%84%9C%EB%B3%B4"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=MG90S%20%EC%84%9C%EB%B3%B4"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=MG90S%20%EC%84%9C%EB%B3%B4"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=MG90S%20servo"
      }
     ]
    },
    {
     "id": "lift_dog",
     "stage": 9,
     "kind": "제작 부품",
     "name": "걸이 레버",
     "geoms": [
      "lift_dog",
      "lift_dog_pin"
     ],
     "spec": "알루미늄 판 3T, 끝에 M3 핀",
     "size": "길이 약 70 mm",
     "qty": "1",
     "note": "회전축 뒤 끝(칼라 뒤)에 고정해 진자와 함께 돕니다. 팔의 고리가 이 핀을 잡습니다."
    },
    {
     "id": "encoder",
     "stage": 9,
     "kind": "전자 부품",
     "name": "축 엔코더",
     "geoms": [
      "encoder",
      "encoder_shaft"
     ],
     "spec": "증분형 로터리 엔코더 600P/R (A·B 2상, 5~24V, 축 6 mm)",
     "size": "지름 약 38 mm",
     "qty": "1",
     "note": "회전축 뒤 끝을 걸이 레버가 쓰므로, 회전축 위 59 mm 에 따로 달고 GT2 벨트 1:1 로 돌립니다. 4체배하면 한 바퀴 2,400 카운트(약 0.15°)입니다.",
     "buyKeyword": "로터리 엔코더 600P/R",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A1%9C%ED%84%B0%EB%A6%AC%20%EC%97%94%EC%BD%94%EB%8D%94%20600P/R"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=rotary%20encoder%20600%20P/R"
      }
     ]
    },
    {
     "id": "encoder_pulley",
     "stage": 9,
     "kind": "기성 부품",
     "name": "엔코더 풀리",
     "geoms": [
      "encoder_pulley"
     ],
     "spec": "GT2 20T, 구멍 6 mm, 벨트 폭 6 mm 용",
     "size": "피치 지름 약 12.7 mm",
     "qty": "1",
     "note": "엔코더 축에 끼웁니다.",
     "buyKeyword": "GT2 풀리 20T 6mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20pulley%2020T%206mm%20bore"
      }
     ]
    },
    {
     "id": "encoder_belt",
     "stage": 9,
     "kind": "기성 부품",
     "name": "엔코더 벨트",
     "geoms": [],
     "spec": "GT2 폐루프 벨트, 폭 6 mm",
     "size": "둘레 약 158 mm (중심 간격 59 mm)",
     "qty": "1",
     "note": "회전축 풀리와 엔코더 풀리를 잇습니다. 힘을 전달하지 않으므로 살짝 팽팽하면 됩니다.",
     "buyKeyword": "GT2 폐쇄형 벨트 158mm",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=GT2%20closed%20loop%20belt%20158mm%206mm"
      }
     ]
    },
    {
     "id": "encoder_bracket",
     "stage": 9,
     "kind": "제작 부품",
     "name": "엔코더 지지대",
     "geoms": [
      "encoder_bracket",
      "encoder_bracket_leg_left",
      "encoder_bracket_leg_right"
     ],
     "spec": "합판 6T 또는 알루미늄 판, 다리 2개 (회전축 양옆으로 내려와 받침판에 고정)",
     "size": "판 50 × 50 mm, 높이 약 100 mm",
     "qty": "1",
     "note": "엔코더를 회전축 위에 붙잡습니다. 엔코더 구멍을 위아래 긴 구멍으로 내 벨트 장력을 맞춥니다.",
     "buyKeyword": "엔코더 브라켓",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%97%94%EC%BD%94%EB%8D%94%20%EB%B8%8C%EB%9D%BC%EC%BC%93"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%97%94%EC%BD%94%EB%8D%94%20%EB%B8%8C%EB%9D%BC%EC%BC%93"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=rotary%20encoder%20mounting%20bracket"
      }
     ]
    },
    {
     "id": "e_powerbank",
     "stage": 10,
     "kind": "전자 부품",
     "name": "보조배터리",
     "geoms": [
      "e_powerbank"
     ],
     "spec": "20000 mAh, USB-C PD 20V 3A 출력 (65W 이상 표시)",
     "size": "160 × 75 × 28 mm (Coms UB459)",
     "qty": "1",
     "note": "전체 전원입니다. 약 74 Wh 로 퍼팅 수천 번 분량입니다. 아두이노·센서는 1 W 남짓이라, 사용 시간은 주로 모터가 진자를 들고 있는 시간이 정합니다. 18~22.5W 제품은 20V 가 나오지 않아 안 됩니다.",
     "buyKeyword": "보조배터리 20000mAh PD 65W",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B3%B4%EC%A1%B0%EB%B0%B0%ED%84%B0%EB%A6%AC%2020000mAh%20PD%2065W"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=power%20bank%2020000mAh%20PD%2065W"
      }
     ]
    },
    {
     "id": "e_pd_trigger",
     "stage": 10,
     "kind": "전자 부품",
     "name": "PD 트리거 보드",
     "geoms": [
      "e_pd_trigger"
     ],
     "spec": "USB-C PD 트리거, 20V 고정",
     "size": "약 25 × 18 mm",
     "qty": "1",
     "note": "보조배터리에 20V 를 요청해 일반 전선 단자로 꺼냅니다. 전압 선택 점퍼나 납땜 패드를 20V 로 맞춥니다.",
     "buyKeyword": "PD 트리거 보드 20V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=PD%20%ED%8A%B8%EB%A6%AC%EA%B1%B0%20%EB%B3%B4%EB%93%9C%2020V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=USB%20C%20PD%20trigger%2020V"
      }
     ]
    },
    {
     "id": "e_fuse",
     "stage": 10,
     "kind": "전자 부품",
     "name": "퓨즈와 퓨즈 홀더",
     "geoms": [
      "e_fuse"
     ],
     "spec": "인라인 블레이드 퓨즈 홀더 + 5A 퓨즈 (샘플3·3-1은 7.5A)",
     "size": "약 30 × 12 mm",
     "qty": "1",
     "note": "PD 트리거 바로 뒤에 넣어, 배선이 합선되면 보조배터리와 드라이버를 보호합니다.",
     "buyKeyword": "인라인 블레이드 퓨즈 홀더",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%9D%B8%EB%9D%BC%EC%9D%B8%20%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=inline%20blade%20fuse%20holder"
      }
     ]
    },
    {
     "id": "e_buck",
     "stage": 10,
     "kind": "전자 부품",
     "name": "강압 컨버터",
     "geoms": [
      "e_buck"
     ],
     "spec": "DC-DC 20V → 5V, 5A",
     "size": "54 × 23 × 15 mm (XL4015 모듈)",
     "qty": "1",
     "note": "아두이노·센서·서보의 5V 를 만듭니다. 출력을 5.1V 로 맞춘 뒤 연결합니다. 같은 20V 에서 쓰므로 보조배터리의 저전류 자동 꺼짐을 피합니다.",
     "buyKeyword": "DC-DC 강압 컨버터 5V 5A",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=DC-DC%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0%205V%205A"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=DC-DC%20buck%20converter%205V%205A"
      }
     ]
    },
    {
     "id": "e_estop",
     "stage": 10,
     "kind": "전자 부품",
     "name": "비상정지 스위치",
     "geoms": [
      "e_estop_box",
      "e_estop_button"
     ],
     "spec": "버섯형 22 mm, NC 접점 2개",
     "size": "상자 70 × 70 mm",
     "qty": "1",
     "note": "누르면 모터 전원을 끊고 아두이노에 알립니다. 시험할 때는 늘 손이 닿는 곳에 둡니다.",
     "buyKeyword": "비상정지 스위치 22mm 2NC",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B9%84%EC%83%81%EC%A0%95%EC%A7%80%20%EC%8A%A4%EC%9C%84%EC%B9%98%2022mm%202NC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=emergency%20stop%20button%2022mm"
      }
     ]
    },
    {
     "id": "e_wires_power",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전원·모터 배선",
     "geoms": [],
     "spec": "USB-C 케이블(PD 100W 지원), 전선 18AWG, 모터 연장 케이블",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "20V 와 모터 선은 굵은 선을 쓰고, 기둥 뒷면을 따라 케이블 타이로 묶습니다. 흔들리는 진자에 걸리지 않게 합니다.",
     "buyKeyword": "전선 18AWG",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%EC%84%A0%2018AWG"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=18AWG%20wire"
      }
     ]
    },
    {
     "id": "e_buck12",
     "stage": 10,
     "kind": "전자 부품",
     "name": "강압 컨버터 (12V)",
     "geoms": [
      "e_buck12"
     ],
     "spec": "DC-DC 강압 20V → 12V, 3 A 이상",
     "size": "54 × 23 × 15 mm (XL4015 모듈)",
     "qty": "1",
     "note": "웜기어 모터 전원을 만듭니다. 출력을 12V 로 맞춘 뒤 모터 드라이버에 연결합니다.",
     "buyKeyword": "XL4015 강압 컨버터",
     "buy": [
      {
       "shop": "디바이스마트 XL4015 (상품)",
       "url": "https://www.devicemart.co.kr/goods/view?no=1321141",
       "product": true
      },
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=XL4015%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=XL4015%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=XL4015%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=XL4015%20%EA%B0%95%EC%95%95%20%EC%BB%A8%EB%B2%84%ED%84%B0"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=XL4015%20buck%20converter"
      }
     ]
    },
    {
     "id": "e_capacitor",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전해 콘덴서",
     "geoms": [
      "e_capacitor"
     ],
     "spec": "2200 µF, 35V 이상",
     "size": "지름 약 16 mm",
     "qty": "1",
     "note": "모터 드라이버 입력에 병렬로 달아 전압 출렁임을 흡수합니다. 극성(−)을 꼭 확인합니다.",
     "buyKeyword": "전해 콘덴서 2200uF 35V",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%202200uF%2035V"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%202200uF%2035V"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%202200uF%2035V"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%A0%84%ED%95%B4%20%EC%BD%98%EB%8D%B4%EC%84%9C%202200uF%2035V"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=electrolytic%20capacitor%202200uF%2035V"
      }
     ]
    },
    {
     "id": "e_driver",
     "stage": 10,
     "kind": "전자 부품",
     "name": "DC 모터 드라이버",
     "geoms": [
      "e_driver"
     ],
     "spec": "BTS7960 또는 L298N 계열 DC 모터 드라이버 (12V, 정·역회전)",
     "size": "약 50 × 50 mm",
     "qty": "1",
     "note": "아두이노 신호로 웜기어 모터를 정·역회전시킵니다. 회전축 엔코더 각도가 목표에 닿으면 멈춥니다.",
     "buyKeyword": "BTS7960 모터 드라이버",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=BTS7960%20%EB%AA%A8%ED%84%B0%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=BTS7960%20%EB%AA%A8%ED%84%B0%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=BTS7960%20%EB%AA%A8%ED%84%B0%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=BTS7960%20%EB%AA%A8%ED%84%B0%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=BTS7960%20motor%20driver"
      }
     ]
    },
    {
     "id": "e_arduino",
     "stage": 11,
     "kind": "전자 부품",
     "name": "아두이노 우노",
     "geoms": [
      "e_arduino"
     ],
     "spec": "Arduino Uno R3 (호환 보드 가능)",
     "size": "68.6 × 53.4 mm",
     "qty": "1",
     "note": "모터 펄스를 만들고, 엔코더·적외선 공 감지·원점 센서·비상정지 상태를 읽고, 서보로 걸쇠를 엽니다. 공이 1.5초 동안 계속 감지돼야 치도록 해서 손을 뺄 시간을 줍니다.",
     "buyKeyword": "아두이노 우노 R3",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%84%EB%91%90%EC%9D%B4%EB%85%B8%20%EC%9A%B0%EB%85%B8%20R3"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=Arduino%20Uno%20R3"
      }
     ]
    },
    {
     "id": "e_ir_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "적외선 공 감지 센서",
     "geoms": [
      "e_ir_sensor"
     ],
     "spec": "TCRT5000 반사형 적외선 센서 모듈 (디지털 출력, 감도 조절)",
     "size": "센서 약 10 × 6 mm",
     "qty": "1",
     "note": "공 자리 바로 아래 매트에 묻고 위를 보게 합니다. 흰 공 바닥이 2~5 mm 위에 오면 감지합니다. 매트 구멍은 투명 아크릴로 덮어 공이 빠지지 않게 하고, 감도 나사로 공만 감지되게 맞춥니다.",
     "buyKeyword": "TCRT5000 적외선 센서 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TCRT5000%20%EC%A0%81%EC%99%B8%EC%84%A0%20%EC%84%BC%EC%84%9C%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TCRT5000%20IR%20sensor%20module"
      }
     ]
    },
    {
     "id": "e_home_sensor",
     "stage": 11,
     "kind": "전자 부품",
     "name": "원점 센서",
     "geoms": [
      "e_home_sensor"
     ],
     "spec": "포토 인터럽터 모듈 (슬롯형)",
     "size": "약 24 × 16 × 20 mm",
     "qty": "1",
     "note": "각도판의 0° 자리에 달아 걸림 핀이 지나가는 것을 감지합니다. 전원을 켤 때 진자 각도 0° 를 맞추는 데 씁니다.",
     "buyKeyword": "포토 인터럽터 모듈",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%8F%AC%ED%86%A0%20%EC%9D%B8%ED%84%B0%EB%9F%BD%ED%84%B0%20%EB%AA%A8%EB%93%88"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=photo%20interrupter%20module"
      }
     ]
    },
    {
     "id": "e_wires_signal",
     "stage": 11,
     "kind": "전자 부품",
     "name": "신호 배선",
     "geoms": [],
     "spec": "점퍼선, 실드 4심 케이블 (엔코더), 3심 연장선 (센서·서보)",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "엔코더와 센서 선은 모터 선과 떨어뜨려 노이즈를 줄입니다. 공 감지 센서 선은 매트 밑으로 지나가게 합니다.",
     "buyKeyword": "실드 케이블 4심",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8B%A4%EB%93%9C%20%EC%BC%80%EC%9D%B4%EB%B8%94%204%EC%8B%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=shielded%20cable%204%20core"
      }
     ]
    },
    {
     "id": "e_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "거리 센서 TF-Luna",
     "geoms": [
      "e_lidar",
      "e_lidar_lens_0",
      "e_lidar_lens_1"
     ],
     "spec": "TF-Luna 레이저 거리 센서 (0.2~8 m, I2C 모드)",
     "size": "35 × 21 × 12 mm",
     "qty": "1",
     "note": "머리 왼쪽(홀 쪽)에서 홀 깃대를 수평으로 겨눠 거리를 잽니다. 5번 핀(CFG)을 GND 에 이으면 I2C(주소 0x10)로 동작합니다. 통신 전압은 3.3V 입니다.",
     "buyKeyword": "TF-Luna 라이다",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=TF-Luna%20%EB%9D%BC%EC%9D%B4%EB%8B%A4"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=TF-Luna%20lidar"
      }
     ]
    },
    {
     "id": "e_lidar_post",
     "stage": 12,
     "kind": "제작 부품",
     "name": "거리 센서 지지대",
     "geoms": [
      "e_lidar_post",
      "e_lidar_bracket"
     ],
     "spec": "알루미늄 봉 12 mm 또는 각재 + 끝에 센서 받침",
     "size": "길이 약 300 mm",
     "qty": "1",
     "note": "틸트 측판(고정부)에 붙여 센서가 스윙과 상관없이 멈춰 있게 합니다. 머리 커버도 이 지지대에 붙습니다.",
     "buyKeyword": "알루미늄 환봉 12mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84%20%ED%99%98%EB%B4%89%2012mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=aluminum%20rod%2012mm"
      }
     ]
    },
    {
     "id": "e_panel",
     "stage": 12,
     "kind": "기성 부품",
     "name": "조작 상자",
     "geoms": [
      "e_panel_box"
     ],
     "spec": "방수 하이박스 100 × 100 × 70",
     "size": "100 × 100 × 70 mm",
     "qty": "1",
     "note": "베이스 뒤 오른쪽에 고정하고, 윗면에 OLED·안전 스위치·채널 버튼 구멍을 냅니다.",
     "buyKeyword": "하이박스 100x100x70",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%ED%95%98%EC%9D%B4%EB%B0%95%EC%8A%A4%20100x100x70"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=junction%20box%20100x100x70"
      }
     ]
    },
    {
     "id": "e_oled",
     "stage": 12,
     "kind": "전자 부품",
     "name": "각도 표시 OLED",
     "geoms": [
      "e_oled",
      "e_oled_screen"
     ],
     "spec": "1.3인치 OLED, I2C 4핀 (SH1106 계열)",
     "size": "약 35 × 33 mm",
     "qty": "1",
     "note": "잰 홀 거리, 고른 채널, 백스윙 각도를 보여 줍니다. VCC 를 아두이노 3.3V 에 이어 I2C 선을 3.3V 로 둡니다 (TF-Luna 와 같은 선을 씀).",
     "buyKeyword": "1.3인치 OLED I2C",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=1.3%EC%9D%B8%EC%B9%98%20OLED%20I2C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=1.3%20inch%20OLED%20I2C"
      }
     ]
    },
    {
     "id": "e_arm_switch",
     "stage": 12,
     "kind": "전자 부품",
     "name": "안전 스위치",
     "geoms": [
      "e_arm_switch"
     ],
     "spec": "빨간 덮개 달린 토글 스위치",
     "size": "덮개 약 18 × 26 mm",
     "qty": "1",
     "note": "덮개를 올리고 켜야 모터가 움직입니다. 켜짐 상태를 아두이노 D11 로 읽습니다. 모터 전원을 끊는 일은 비상정지가 맡습니다. LED 단자(12V용)는 쓰지 않아도 됩니다.",
     "buyKeyword": "커버 토글 스위치",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%BB%A4%EB%B2%84%20%ED%86%A0%EA%B8%80%20%EC%8A%A4%EC%9C%84%EC%B9%98"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=toggle%20switch%20with%20cover"
      }
     ]
    },
    {
     "id": "e_buttons",
     "stage": 12,
     "kind": "전자 부품",
     "name": "채널 버튼 ▲▼",
     "geoms": [
      "e_button_up",
      "e_button_down"
     ],
     "spec": "16 mm 메탈 푸시 버튼 (모멘터리)",
     "size": "지름 16 mm",
     "qty": "2",
     "note": "보정표 채널(그린 빠르기·매트마다 하나)을 바꿉니다. A0·A1 에서 INPUT_PULLUP 으로 읽습니다.",
     "buyKeyword": "16mm 메탈 푸시 버튼",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=16mm%20%EB%A9%94%ED%83%88%20%ED%91%B8%EC%8B%9C%20%EB%B2%84%ED%8A%BC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=16mm%20metal%20push%20button"
      }
     ]
    },
    {
     "id": "e_wires_lidar",
     "stage": 12,
     "kind": "전자 부품",
     "name": "센서·조작부 배선",
     "geoms": [],
     "spec": "4심 케이블 (I2C), 점퍼선",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "TF-Luna 선은 지지대를 따라, 조작 상자 선은 기둥 뒷면을 따라 아두이노로 갑니다. I2C 선은 1 m 안쪽으로 짧게 합니다.",
     "buyKeyword": "4심 케이블",
     "buy": [
      {
       "shop": "디바이스마트",
       "url": "https://www.devicemart.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "엘레파츠",
       "url": "https://www.eleparts.co.kr/goods/search?keyword=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=4%EC%8B%AC%20%EC%BC%80%EC%9D%B4%EB%B8%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=4%20core%20cable"
      }
     ]
    },
    {
     "id": "h_head",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "머리와 모자",
     "geoms": [
      "h_head",
      "h_eye_left",
      "h_eye_right",
      "h_nose",
      "h_ear_left",
      "h_ear_right",
      "h_cap",
      "h_cap_brim",
      "h_neck"
     ],
     "spec": "제작 제안: 스티로폼 공 + 골프 모자",
     "size": "머리 약 160 × 190 × 210 mm (모델)",
     "qty": "1",
     "note": "거리 센서 지지대에 붙이므로 스윙에 영향이 없습니다. 왼쪽 볼에 붙은 거리 센서의 렌즈를 가리지 않게 합니다.",
     "buyKeyword": "스티로폼 공 200mm",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%8A%A4%ED%8B%B0%EB%A1%9C%ED%8F%BC%20%EA%B3%B5%20200mm"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=styrofoam%20ball%20200mm"
      }
     ]
    },
    {
     "id": "h_chest",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "가슴과 어깨 커버",
     "geoms": [
      "h_chest",
      "h_shoulder_left",
      "h_shoulder_right"
     ],
     "spec": "제작 제안: EVA 폼을 깎아 만들고 티셔츠를 입힘",
     "size": "가슴 약 350 × 240 × 360 mm (모델)",
     "qty": "1",
     "note": "어깨 바에 붙어 함께 흔들립니다. 무게가 더해지면 스윙 속도와 거리가 바뀌므로 최대한 가볍게 만들고, 단 무게를 재서 모델에 반영하세요. 각도판·걸쇠를 가리지 않게 뒤를 터 둡니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_arm",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "팔 커버",
     "geoms": [
      "h_upper_arm_left",
      "h_upper_arm_right",
      "h_elbow_left",
      "h_elbow_right",
      "h_forearm_left",
      "h_forearm_right"
     ],
     "spec": "제작 제안: 폼 튜브(배관 보온재)를 팔 링크에 씌움",
     "size": "굵기 약 70~85 mm (모델)",
     "qty": "2",
     "note": "팔 링크와 함께 흔들립니다. 가슴 커버와 같은 이유로 가벼운 재료를 쓰세요.",
     "buyKeyword": "배관 보온재 폼 튜브",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%B0%B0%EA%B4%80%20%EB%B3%B4%EC%98%A8%EC%9E%AC%20%ED%8F%BC%20%ED%8A%9C%EB%B8%8C"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=foam%20pipe%20insulation"
      }
     ]
    },
    {
     "id": "h_hand",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "손 (장갑)",
     "geoms": [
      "h_hand_left",
      "h_hand_right"
     ],
     "spec": "제작 제안: 골프 장갑에 솜을 채워 클램프에 씌움",
     "size": "약 85 × 90 × 110 mm (모델)",
     "qty": "2",
     "note": "클램프 조임 볼트를 가리지 않게 만들어 퍼터를 바꾸기 쉽게 합니다.",
     "buyKeyword": "골프 장갑",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%20%EC%9E%A5%EA%B0%91"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20glove"
      }
     ]
    },
    {
     "id": "h_body",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "배와 골반",
     "geoms": [
      "h_belly",
      "h_pelvis"
     ],
     "spec": "제작 제안: 폼 블록 + 셔츠·바지",
     "size": "골반 약 320 × 210 × 210 mm (모델)",
     "qty": "1",
     "note": "기둥에 고정합니다. 기둥 뒷면의 제어 보드에 손이 닿도록 뒤쪽을 여닫게 만듭니다.",
     "buyKeyword": "EVA 폼 블록",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=EVA%20%ED%8F%BC%20%EB%B8%94%EB%A1%9D"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=EVA%20foam%20block"
      }
     ]
    },
    {
     "id": "h_leg",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "다리",
     "geoms": [
      "h_thigh_left",
      "h_thigh_right",
      "h_knee_left",
      "h_knee_right",
      "h_shin_left",
      "h_shin_right"
     ],
     "spec": "제작 제안: 폼 튜브나 마네킹 다리 + 바지",
     "size": "허벅지 굵기 약 130 mm (모델)",
     "qty": "2",
     "note": "가새와 겹치는 자리는 홈을 파서 끼웁니다. 고정부라 스윙에 영향이 없습니다.",
     "buyKeyword": "마네킹 다리",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EB%A7%88%EB%84%A4%ED%82%B9%20%EB%8B%A4%EB%A6%AC"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=mannequin%20legs"
      }
     ]
    },
    {
     "id": "h_shoe",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "신발",
     "geoms": [
      "h_shoe_left",
      "h_shoe_right"
     ],
     "spec": "제작 제안: 실제 골프화",
     "size": "약 110 × 260 mm (모델)",
     "qty": "2",
     "note": "베이스에 나사로 고정합니다. 전원 공급기와 비상정지 상자를 가리지 않게 놓습니다.",
     "buyKeyword": "골프화",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EA%B3%A8%ED%94%84%ED%99%94"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=golf%20shoes"
      }
     ]
    }
   ],
   "geomPart": {
    "base": "base",
    "ballast_left": "ballast",
    "ballast_right": "ballast",
    "column": "column",
    "brace_left": "brace_side",
    "brace_right": "brace_side",
    "brace_rear": "brace_rear",
    "tilt_cheek_left": "tilt_cheek",
    "tilt_cheek_right": "tilt_cheek",
    "tilt_bolt": "tilt_bolt",
    "tilt_slot_left_0": "tilt_slot",
    "tilt_slot_left_1": "tilt_slot",
    "tilt_slot_left_2": "tilt_slot",
    "tilt_slot_left_3": "tilt_slot",
    "tilt_slot_right_0": "tilt_slot",
    "tilt_slot_right_1": "tilt_slot",
    "tilt_slot_right_2": "tilt_slot",
    "tilt_slot_right_3": "tilt_slot",
    "shelf": "shelf",
    "tilt_block": "tilt_block",
    "bearing_front": "bearing",
    "bearing_rear": "bearing",
    "tilt_knob_left": "tilt_knob",
    "tilt_knob_right": "tilt_knob",
    "axle": "axle",
    "collar_front": "collar",
    "collar_rear": "collar",
    "flange": "flange",
    "shoulder_bar": "shoulder_bar",
    "axle_pulley": "axle_pulley",
    "arm_left": "arm",
    "arm_right": "arm",
    "crossbar": "crossbar",
    "grip_clamp": "grip_clamp",
    "putter_grip": "putter",
    "putter_shaft": "putter",
    "putter_head": "putter",
    "ball": "ball",
    "ball_stripe": "ball",
    "target": "target",
    "target_line": "target",
    "t_angle_plate": "t_angle",
    "t_catch_pin": "t_catch_pin",
    "t_latch": "t_latch",
    "t_latch_pin": "t_latch",
    "e_servo": "e_servo",
    "t_servo_link": "t_servo_link",
    "motor_plate": "motor_plate",
    "motor": "motor",
    "motor_can": "motor",
    "motor_shaft": "motor",
    "lift_arm": "lift_arm",
    "lift_hook": "lift_arm",
    "e_hook_servo": "e_hook_servo",
    "lift_dog": "lift_dog",
    "lift_dog_pin": "lift_dog",
    "encoder": "encoder",
    "encoder_shaft": "encoder",
    "encoder_pulley": "encoder_pulley",
    "encoder_belt_0": "encoder_belt",
    "encoder_belt_1": "encoder_belt",
    "encoder_bracket": "encoder_bracket",
    "encoder_bracket_leg_left": "encoder_bracket",
    "encoder_bracket_leg_right": "encoder_bracket",
    "e_powerbank": "e_powerbank",
    "e_pd_trigger": "e_pd_trigger",
    "e_fuse": "e_fuse",
    "e_buck": "e_buck",
    "e_estop_box": "e_estop",
    "e_estop_button": "e_estop",
    "e_wire_power_0": "e_wires_power",
    "e_wire_power_1": "e_wires_power",
    "e_wire_power_2": "e_wires_power",
    "e_wire_estop_0": "e_wires_power",
    "e_wire_motor_0": "e_wires_power",
    "e_wire_motor_1": "e_wires_power",
    "e_buck12": "e_buck12",
    "e_capacitor": "e_capacitor",
    "e_driver": "e_driver",
    "e_arduino": "e_arduino",
    "e_ir_sensor": "e_ir_sensor",
    "e_home_sensor": "e_home_sensor",
    "e_wire_ir_0": "e_wires_signal",
    "e_wire_ir_1": "e_wires_signal",
    "e_wire_ir_2": "e_wires_signal",
    "e_wire_ir_3": "e_wires_signal",
    "e_wire_servo_0": "e_wires_signal",
    "e_wire_servo_1": "e_wires_signal",
    "e_wire_servo_2": "e_wires_signal",
    "e_wire_encoder_0": "e_wires_signal",
    "e_wire_encoder_1": "e_wires_signal",
    "e_lidar": "e_lidar",
    "e_lidar_lens_0": "e_lidar",
    "e_lidar_lens_1": "e_lidar",
    "e_lidar_post": "e_lidar_post",
    "e_lidar_bracket": "e_lidar_post",
    "e_panel_box": "e_panel",
    "e_oled": "e_oled",
    "e_oled_screen": "e_oled",
    "e_arm_switch": "e_arm_switch",
    "e_button_up": "e_buttons",
    "e_button_down": "e_buttons",
    "e_wire_lidar_0": "e_wires_lidar",
    "e_wire_lidar_1": "e_wires_lidar",
    "e_wire_lidar_2": "e_wires_lidar",
    "e_wire_lidar_3": "e_wires_lidar",
    "e_wire_panel_0": "e_wires_lidar",
    "e_wire_panel_1": "e_wires_lidar",
    "e_wire_panel_2": "e_wires_lidar",
    "h_head": "h_head",
    "h_eye_left": "h_head",
    "h_eye_right": "h_head",
    "h_nose": "h_head",
    "h_ear_left": "h_head",
    "h_ear_right": "h_head",
    "h_cap": "h_head",
    "h_cap_brim": "h_head",
    "h_neck": "h_head",
    "h_chest": "h_chest",
    "h_shoulder_left": "h_chest",
    "h_shoulder_right": "h_chest",
    "h_upper_arm_left": "h_arm",
    "h_upper_arm_right": "h_arm",
    "h_elbow_left": "h_arm",
    "h_elbow_right": "h_arm",
    "h_forearm_left": "h_arm",
    "h_forearm_right": "h_arm",
    "h_hand_left": "h_hand",
    "h_hand_right": "h_hand",
    "h_belly": "h_body",
    "h_pelvis": "h_body",
    "h_thigh_left": "h_leg",
    "h_thigh_right": "h_leg",
    "h_knee_left": "h_leg",
    "h_knee_right": "h_leg",
    "h_shin_left": "h_leg",
    "h_shin_right": "h_leg",
    "h_shoe_left": "h_shoe",
    "h_shoe_right": "h_shoe"
   },
   "hw": {
    "rows": [
     {
      "name": "12V 웜기어 DC 모터",
      "item": "고토크 12V 소형웜기어모터 WGM32-2946 (감속비 1/3037: +7,000원 VAT 별도 포함)",
      "qty": 1,
      "price": 33220,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P017191540",
      "parts": [
       "motor"
      ],
      "approx": false,
      "note": "감속비 선택"
     },
     {
      "name": "고리 서보 MG90S",
      "item": "TowerPro 호환 서보모터 MG90S",
      "qty": 1,
      "price": 4620,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1313389",
      "parts": [
       "e_hook_servo"
      ],
      "approx": false,
      "note": "디바이스마트 품절, 입고 확인"
     },
     {
      "name": "DC 모터 드라이버",
      "item": "BTS7960 모터 드라이버",
      "qty": 1,
      "price": 8000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=BTS7960%20%EB%AA%A8%ED%84%B0%20%EB%93%9C%EB%9D%BC%EC%9D%B4%EB%B2%84",
      "parts": [
       "e_driver"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "강압 컨버터 20→12V",
      "item": "XL4015 강하형 DC-DC 5A 가변 [SZH-PWSD-009]",
      "qty": 1,
      "price": 1650,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1321141",
      "parts": [
       "e_buck12"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "전해 콘덴서 2200 µF 35V",
      "item": "NHA 35V 2200UF 16*25",
      "qty": 1,
      "price": 1331,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P015872163",
      "parts": [
       "e_capacitor"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "엔코더 구동 풀리 GT2 20T 8 mm",
      "item": "GT2 풀리 20T 구멍 8mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%208mm",
      "parts": [
       "axle_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 풀리 GT2 20T 6 mm",
      "item": "GT2 풀리 20T 구멍 6mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%92%80%EB%A6%AC%2020T%206mm",
      "parts": [
       "encoder_pulley"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "엔코더 벨트 GT2 158 mm",
      "item": "GT2 폐쇄형 벨트 158mm 6mm",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=GT2%20%ED%8F%90%EC%87%84%ED%98%95%20%EB%B2%A8%ED%8A%B8%20158mm",
      "parts": [
       "encoder_belt"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "축 엔코더",
      "item": "증분형 광전 로터리 엔코더 400P/R [SEN0230]",
      "qty": 1,
      "price": 38610,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P008178822",
      "parts": [
       "encoder"
      ],
      "approx": false,
      "note": "600P/R 대신 400P/R. 디바이스마트 ENAB400-C 는 69,300원"
     },
     {
      "name": "필로우 블록 베어링 KP08",
      "item": "베어링 블록 KP08",
      "qty": 2,
      "price": 4000,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P006190918",
      "parts": [
       "bearing"
      ],
      "approx": true,
      "note": "가격 미표시(견적 요청)"
     },
     {
      "name": "회전축 8 mm",
      "item": "8mm D컷 샤프트 D8 (길이 확인)",
      "qty": 1,
      "price": 9900,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16886324",
      "parts": [
       "axle"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "샤프트 칼라 8 mm",
      "item": "셋스크루형 샤프트 칼라",
      "qty": 2,
      "price": 2500,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EC%83%A4%ED%94%84%ED%8A%B8%20%EC%B9%BC%EB%9D%BC%208mm",
      "parts": [
       "collar"
      ],
      "approx": true,
      "note": ""
     },
     {
      "name": "플랜지 커플링 8 mm",
      "item": "모터 플랜지커플링 MFC 내경 3~12파이 (8파이 선택)",
      "qty": 1,
      "price": 5500,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P017191063",
      "parts": [
       "flange"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 힌지 볼트 M10×130",
      "item": "고장력 육각 볼트 M10 130mm",
      "qty": 1,
      "price": 1310,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=18056644",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M10 너트",
      "item": "육각너트(스틸) M10 (판매 단위 확인)",
      "qty": 2,
      "price": 44,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=16625357",
      "parts": [
       "tilt_bolt"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "틸트 고정 손잡이 볼트 M6",
      "item": "오각 노브볼트 M6x30",
      "qty": 2,
      "price": 660,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=10911392",
      "parts": [
       "tilt_knob"
      ],
      "approx": false,
      "note": "받침판 인서트 너트 깊이에 맞춰 길이 선택"
     },
     {
      "name": "M6 볼트 (걸림 핀·클램프)",
      "item": "철육각볼트 M6 (길이 선택)",
      "qty": 4,
      "price": 55,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=41151",
      "parts": [
       "t_catch_pin"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "M6 나비너트 (그립 클램프)",
      "item": "나비 너트 - M6",
      "qty": 4,
      "price": 44,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1330965",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "걸쇠 복귀 스프링",
      "item": "인장 코일 스프링 8505",
      "qty": 1,
      "price": 1980,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15296403",
      "parts": [],
      "approx": false,
      "note": "치수 확인 (약하면 엘레파츠 1.5Ø/14Ø/60mm)"
     },
     {
      "name": "걸쇠 서보 MG996R",
      "item": "MG996R 호환 서보모터 180도 [VLT-MT056]",
      "qty": 1,
      "price": 7260,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961062",
      "parts": [
       "e_servo"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "보조배터리 PD 100W",
      "item": "Coms PD PPS 100W 보조배터리 20000mAh [UB459]",
      "qty": 1,
      "price": 80080,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15815126",
      "parts": [
       "e_powerbank"
      ],
      "approx": false,
      "note": "20V 출력 확인. 더 싸게: 아이씨뱅큐 엑티몬 PD65W 49,940원"
     },
     {
      "name": "PD 트리거 보드 20V",
      "item": "USB C PD 트리거 모듈 20V [HPRO-0010]",
      "qty": 1,
      "price": 3520,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=14993956",
      "parts": [
       "e_pd_trigger"
      ],
      "approx": false,
      "note": "디바이스마트 품절, 입고 확인"
     },
     {
      "name": "퓨즈와 퓨즈 홀더",
      "item": "자동차 블레이드 퓨즈 홀더 + 10A 퓨즈",
      "qty": 1,
      "price": 3000,
      "shop": "네이버쇼핑 검색",
      "url": "https://search.shopping.naver.com/search/all?query=%EB%B8%94%EB%A0%88%EC%9D%B4%EB%93%9C%20%ED%93%A8%EC%A6%88%20%ED%99%80%EB%8D%94",
      "parts": [
       "e_fuse"
      ],
      "approx": true,
      "note": "디바이스마트 품절"
     },
     {
      "name": "강압 컨버터 5V",
      "item": "XL4015 강하형 DC-DC 5A 가변 [SZH-PWSD-009]",
      "qty": 1,
      "price": 1650,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1321141",
      "parts": [
       "e_buck"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "비상정지 스위치 (2NC, 보호커버)",
      "item": "(PP-B275) 보호커버박스 일체형 비상정지스위치 (2B)",
      "qty": 1,
      "price": 36960,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019041521",
      "parts": [
       "e_estop"
      ],
      "approx": false,
      "note": "반품 불가 상품, 디바이스마트 품절"
     },
     {
      "name": "USB-C PD 100W 케이블",
      "item": "Coms USB 3.1 Type C PD 케이블 1M 100W 5A E-Marker [IF793]",
      "qty": 1,
      "price": 6050,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15816280",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "전원 전선 18AWG",
      "item": "UL2468 18AWG 2색 전원 케이블 키트 6M",
      "qty": 1,
      "price": 17600,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=12521271",
      "parts": [
       "e_wires_power"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "아두이노 우노 R3",
      "item": "아두이노 우노 R3 호환 보드 (케이블 포함)",
      "qty": 1,
      "price": 14850,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007320613",
      "parts": [
       "e_arduino"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "적외선 공 감지 센서",
      "item": "(PP-A144) TCRT5000 모듈",
      "qty": 1,
      "price": 792,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P019040557",
      "parts": [
       "e_ir_sensor"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "원점 센서 (포토 인터럽터)",
      "item": "포토 인터럽터 모듈 KY-010 [VLT-LCM019]",
      "qty": 1,
      "price": 1210,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15959474",
      "parts": [
       "e_home_sensor"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "엔코더 실드 케이블 4심",
      "item": "카나레 L-4E6S 1미터",
      "qty": 2,
      "price": 2860,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016613573",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 없음"
     },
     {
      "name": "점퍼선",
      "item": "점퍼 케이블 40pcs 20cm M/F",
      "qty": 1,
      "price": 3080,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P007324313",
      "parts": [
       "e_wires_signal"
      ],
      "approx": false,
      "note": "디바이스마트 품절"
     },
     {
      "name": "케이블 타이",
      "item": "재사용 케이블타이 150mm (10개)",
      "qty": 2,
      "price": 209,
      "shop": "엘레파츠",
      "url": "https://www.eleparts.co.kr/goods/view?no=12740846",
      "parts": [],
      "approx": false,
      "note": ""
     },
     {
      "name": "거리 센서 TF-Luna",
      "item": "TF Luna I2C",
      "qty": 1,
      "price": 41836,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P013974134",
      "parts": [
       "e_lidar"
      ],
      "approx": false,
      "note": "디바이스마트는 176,000원 (구매대행)"
     },
     {
      "name": "안전 스위치 (커버 토글)",
      "item": "Illuminated Toggle Switch with Cover - Red [ada-3218]",
      "qty": 1,
      "price": 7920,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15819640",
      "parts": [
       "e_arm_switch"
      ],
      "approx": false,
      "note": "LED 12V용"
     },
     {
      "name": "채널 버튼 ▲▼",
      "item": "LED 메탈 푸쉬 스위치 링(파랑) [HX16-A3]",
      "qty": 2,
      "price": 4400,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=1325031",
      "parts": [
       "e_buttons"
      ],
      "approx": false,
      "note": "모멘터리·5V LED 옵션 확인"
     },
     {
      "name": "각도 표시 OLED 1.3인치",
      "item": "아두이노 1.3인치 OLED 4핀 I2C 모듈 (WHITE) [VLT-OL002]",
      "qty": 1,
      "price": 9460,
      "shop": "디바이스마트",
      "url": "https://www.devicemart.co.kr/goods/view?no=15961063",
      "parts": [
       "e_oled"
      ],
      "approx": false,
      "note": ""
     },
     {
      "name": "조작 상자",
      "item": "Coms 하이박스 100x100x70 IP65",
      "qty": 1,
      "price": 2420,
      "shop": "아이씨뱅큐",
      "url": "https://www.icbanq.com/P016383262",
      "parts": [
       "e_panel"
      ],
      "approx": false,
      "note": "디바이스마트 하이박스는 재고 1개"
     }
    ],
    "total": 382551,
    "skip": {}
   }
  }
 }
};
