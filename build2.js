// 나무 퍼팅 로봇 2 (MuJoCo 2 탭) 의 제작 단계, 부품 정보, 구입처 링크.
// simulation/make_build_guide2.py 가 만든 파일입니다. 직접 고치지 말고 그 파일을 고친 뒤 실행하세요.
window.PUTT_BUILD = {
 "order": [
  "belt3",
  "belt3d",
  "belt3o"
 ],
 "samples": {
  "belt3": {
   "label": "샘플1",
   "title": "NEMA 23 + 1:3 벨트 감속",
   "badge": "추천",
   "summary": "나무 퍼팅 로봇의 샘플1 과 같은 모터·벨트를, 모터를 회전축 옆에 눕혀 가슴 안에 넣었습니다. 3.0 N·m 폐루프 모터의 힘을 20T:60T 벨트로 3배 키워 백스윙 35° 까지 들 수 있습니다.",
   "pros": [
    "회전축에서 약 8.1 N·m",
    "모터·벨트·엔코더가 모두 가슴 커버 안",
    "엔코더를 회전축 끝에 직접 연결"
   ],
   "cons": [
    "36V 승압이 필요해 골반 안 부품이 하나 더 많음",
    "모터 힘을 풀어도 걸림 토크가 3배로 느껴져 중력 릴리스가 조금 약해질 수 있음 (9단계에서 확인)"
   ]
  },
  "belt3d": {
   "label": "샘플1-1",
   "title": "산요덴키 NEMA 23 + TB6600 + 1:3 벨트",
   "badge": "디바이스마트, 10만 원 이하",
   "summary": "샘플1 의 폐루프 세트 대신 디바이스마트 산요덴키 SF2563C31B401(2.35 N·m)과 TB6600 을 씁니다. 모터 길이가 약 80 mm 로 가장 짧아 가슴 안에 여유가 가장 많고, 20V 를 바로 받아 승압 컨버터도 필요 없습니다.",
   "pros": [
    "모터+드라이버 약 9.8만 원, 모두 디바이스마트 재고 상품",
    "회전축에서 약 6.3 N·m 로 35° 가능 (약 50° 까지)",
    "가장 짧은 모터, 승압 컨버터 없음"
   ],
   "cons": [
    "오픈루프라 힘이 모자라면 스텝을 놓칠 수 있음 (회전축 엔코더로 확인·보정)",
    "모터 축 지름을 판매 도면에서 확인해 20T 풀리 구멍을 맞춰야 함"
   ]
  },
  "belt3o": {
   "label": "샘플4",
   "title": "일반 NEMA 23 + TB6600 + 1:3 벨트",
   "badge": "10만 원 이하",
   "summary": "일반 NEMA 23(57H100)과 TB6600 을 같은 1:3 벨트로 씁니다. 길이 100 mm 모터도 옆으로 눕히면 가슴 안에 들어갑니다.",
   "pros": [
    "모터+드라이버 약 2.3만 원",
    "회전축에서 약 6.5 N·m (2.4 N·m 가정) 로 35° 가능",
    "승압 컨버터가 필요 없음"
   ],
   "cons": [
    "오픈루프라 스텝 누락을 엔코더로 확인",
    "모터 사양이 판매 페이지에 없어 주문 전 확인 필요",
    "재고 정리 상품이라 다시 사기 어려울 수 있음"
   ]
  }
 },
 "compare": {
  "head": [
   "항목",
   "샘플1",
   "샘플1-1",
   "샘플4"
  ],
  "rows": [
   [
    "모터",
    "NEMA 23 폐루프 3.0 N·m",
    "산요덴키 SF2563C31B401 2.35 N·m",
    "일반 NEMA 23 57H100 (약 2.4 N·m 가정)"
   ],
   [
    "드라이버",
    "CL57T (세트)",
    "TB6600 [DRI0043]",
    "TB6600"
   ],
   [
    "연결",
    "HTD 5M 벨트 1:3",
    "HTD 5M 벨트 1:3",
    "HTD 5M 벨트 1:3"
   ],
   [
    "회전축 최대 토크",
    "약 8.1 N·m",
    "약 6.3 N·m",
    "약 6.5 N·m"
   ],
   [
    "모터로 드는 백스윙",
    "35° 이상",
    "35° 이상 (약 50°)",
    "35° 이상 (약 52°)"
   ],
   [
    "모터 구동 스윙",
    "가능",
    "가능",
    "가능"
   ],
   [
    "엔코더",
    "회전축 끝에 직결",
    "회전축 끝에 직결",
    "회전축 끝에 직결"
   ],
   [
    "드라이버 전원",
    "36V 승압",
    "20V 그대로",
    "20V 그대로"
   ],
   [
    "모터+드라이버 비용",
    "약 10만~20만 원 (해외)",
    "97,900원 (디바이스마트)",
    "약 2.3만 원"
   ],
   [
    "모터 자리",
    "회전축 왼쪽 위에 옆으로 눕힘 (가슴 안)",
    "회전축 왼쪽 위에 옆으로 눕힘 (가슴 안)",
    "회전축 왼쪽 위에 옆으로 눕힘 (가슴 안)"
   ],
   [
    "모터 길이 (회전축과 나란히)",
    "138 mm (엔코더 포함)",
    "약 80 mm",
    "100 mm"
   ]
  ]
 },
 "drives": {
  "belt3": {
   "stages": [
    {
     "n": 1,
     "title": "발판과 밸러스트",
     "goal": "베이스 판 없이 두 발로 서도록, 무거운 발판 두 개를 만듭니다.",
     "steps": [
      "합판 18T 를 104 × 300 mm 로 두 장 재단합니다.",
      "발판 뒤쪽 위에 강철 판 밸러스트(한 발에 약 4 kg)를 볼트로 고정합니다.",
      "두 발판을 바닥에 놓고 안쪽 끝 사이를 250 mm, 앞 끝을 공 선에서 250 mm 뒤로 맞춥니다 (발판 중심 간격 350 mm). 바닥에 테이프로 자리를 표시해 둡니다."
     ],
     "check": [
      "두 발판 윗면이 같은 높이인지 (수평계)",
      "발판 앞 끝과 퍼터 헤드가 지날 자리 사이가 150 mm 이상인지"
     ],
     "extras": [
      {
       "name": "미끄럼 방지 고무 패드",
       "buyKeyword": "미끄럼방지 고무패드",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AF%B8%EB%81%84%EB%9F%BC%EB%B0%A9%EC%A7%80%20%EA%B3%A0%EB%AC%B4%ED%8C%A8%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AF%B8%EB%81%84%EB%9F%BC%EB%B0%A9%EC%A7%80%20%EA%B3%A0%EB%AC%B4%ED%8C%A8%EB%93%9C"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=anti%20slip%20rubber%20pad"
        }
       ]
      },
      {
       "name": "M6 볼트·너트 (밸러스트 고정)",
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
     "n": 2,
     "title": "다리 기둥, 골반 상자, 등뼈 기둥",
     "goal": "사람 다리 모양의 나무 뼈대 위에 골반 상자와 짧은 등뼈 기둥을 세웁니다.",
     "steps": [
      "각재 38 × 38 로 허벅지 기둥(약 415 mm) 2개, 정강이 기둥(약 490 mm) 2개를 자릅니다.",
      "허벅지와 정강이 기둥을 무릎 각도(약 15°)로 맞대고, 양옆에 무릎 보강판(합판 12T 80 × 80 mm)을 본드와 나사로 붙입니다.",
      "합판 12T 로 골반 상자(240 × 150 × 90 mm)를 짜고, 아래쪽 양옆(중심에서 90 mm)에 허벅지 기둥 위 끝을 나사로 고정합니다.",
      "정강이 기둥 아래 끝을 발판에 L 브래킷으로 고정합니다 (발목 중심 간격 340 mm).",
      "구조목 2×4 두 장을 겹쳐 약 220 mm 등뼈 기둥을 만들고 골반 상자 윗면 가운데 뒤쪽(골반 상자 중심에서 뒤로 40 mm)에 세웁니다."
     ],
     "check": [
      "등뼈 기둥 꼭대기 높이: 틸트 0도에서 지면에서 약 1,167 mm",
      "등뼈 기둥이 앞뒤·좌우로 수직인지",
      "골반 상자를 좌우로 밀었을 때 다리가 흔들리지 않는지, 무릎 이음부가 꺾이지 않는지",
      "로봇을 앞으로 기울여 봐도 넘어지지 않는지 (밸러스트가 뒤쪽에 있어야 함)"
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
       "buyKeyword": "목재용 피스 50mm",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2050mm"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2050mm"
        }
       ]
      },
      {
       "name": "L 브래킷 (발목 고정)",
       "buyKeyword": "L 브라켓 철물",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=L%20%EB%B8%8C%EB%9D%BC%EC%BC%93%20%EC%B2%A0%EB%AC%BC"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=L%20%EB%B8%8C%EB%9D%BC%EC%BC%93%20%EC%B2%A0%EB%AC%BC"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=L%20bracket"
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
      "측판 두 장을 등뼈 기둥 꼭대기 양옆에 붙입니다.",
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
      "받침판(89 × 245 mm) 아래에 틸트 블록을 붙이고 M10 볼트에 겁니다.",
      "KP08 베어링 두 개를 120 mm 간격으로 (받침판 앞 끝에서 40 mm, 160 mm) 받침판 위에 올립니다.",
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
     "goal": "유일한 관절인 회전축에 어깨 바를 답니다. 벨트 풀리는 회전축 앞쪽에 옵니다.",
     "steps": [
      "8 mm 연마봉(약 250 mm)의 플랜지·풀리·커플링 자리에 줄로 D컷(평면, 깊이 약 0.5 mm)을 냅니다.",
      "회전축 앞쪽부터 60T 풀리, 앞 칼라를 끼우고 두 베어링에 넣은 뒤 뒤 칼라를 끼웁니다. 칼라로 앞뒤 움직임을 없앱니다 (풀리는 9단계에서 위치를 맞춰 조임).",
      "플랜지 커플링을 어깨 바(30 × 40 × 400 mm) 가운데 뒷면에 나사로 고정합니다.",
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
      "손목 위(회전축에서 460 mm, 클램프 바로 위)에 가로 보강대(약 90 mm)를 붙입니다. 팔 중간에 두면 팔 커버 사이로 보입니다. 이음부는 본드 + M6 볼트 4세트."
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
      "각도판을 받침판 앞쪽 오른편(모터 반대편)에 세우고, 어깨 바 오른쪽(축에서 130 mm)에 걸림 핀을 답니다.",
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
     "title": "옆으로 눕힌 모터, 1:3 벨트, 엔코더",
     "goal": "모터를 회전축과 나란히 옆에 눕혀 가슴 안에 넣고, 회전축 앞쪽 풀리를 벨트로 돌립니다. 엔코더는 회전축 뒤 끝에 바로 답니다.",
     "steps": [
      "받침판 앞쪽 왼편에 모터 받침(합판 18T 90 × 60 mm)을 본드와 나사로 덧대고, 그 위에 모터 고정판(합판 12T 84 × 90 mm)을 세웁니다. 고정판 위치는 받침판 앞 끝에서 23 mm 뒤입니다.",
      "고정판의 모터 자리(회전축 중심에서 왼쪽 90.5 mm, 위 28 mm)에 모터 돌출부 구멍(지름 39 mm)과 M5 긴 구멍 4개를 냅니다. 긴 구멍은 회전축 반대 방향으로 10 mm 입니다.",
      "NEMA 23 폐루프 모터를 고정판 뒤에 눕혀 M5 볼트로 가볍게 달고, 고정판 앞으로 나온 모터 축에 20T 풀리를 끼웁니다.",
      "회전축 60T 풀리를 20T 풀리와 같은 면에 맞춰 조이고, HTD 5M 벨트(폭 15 mm, 둘레 400 mm)를 겁니다. 모터를 회전축 반대쪽으로 밀어 장력을 준 뒤 볼트를 조입니다.",
      "받침판 뒤 끝에 엔코더 지지판을 세우고, 뒷면에 엔코더를 단 뒤 회전축 끝과 엔코더 축을 커플링으로 잇습니다."
     ],
     "check": [
      "모터와 틸트 측판 사이가 5 mm 이상인지, 틸트 0·10·20° 에서 모두 닿지 않는지",
      "벨트 가운데를 손가락으로 눌러 5 mm 정도 들어가는지",
      "모터로 35° 까지 들어 올려 1초 이상 버티는지 (회전축 약 4.7 N·m → 모터 축 약 1.7 N·m)",
      "모터 힘을 푼 상태(ENA 끔)에서 진자를 20° 들었다 놓아 7단계 거리(약 2.6 m)와 비교",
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
      },
      {
       "name": "M3 나사 (엔코더 고정)",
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
      }
     ]
    },
    {
     "n": 10,
     "title": "전원과 비상정지 (골반 안 보조배터리, 머리 위 버튼)",
     "goal": "보조배터리와 전원 보드를 골반 안에, 비상정지 스위치를 머리 안에 넣고 모터 드라이버에 전원을 줍니다.",
     "steps": [
      "보조배터리를 골반 상자 뒤에 세워 벨크로로 고정합니다. 충전 단자가 골반 커버의 작은 구멍 쪽을 보게 합니다.",
      "PD 트리거 보드, 퓨즈, 강압 컨버터를 골반 상자 아래쪽에 붙이고, PD 트리거를 20V 로 맞춰 테스터로 먼저 확인합니다.",
      "비상정지 상자를 머리 안(목 기둥 끝)에 고정하고 버튼이 모자 위 구멍으로 나오게 합니다. 비상정지 선 두 가닥을 목 기둥을 따라 골반까지 내립니다.",
      "승압 컨버터를 골반 상자 아래에 붙이고, 20V 를 넣어 출력을 36V 로 맞춥니다. 드라이버를 연결하기 전에 테스터로 확인합니다.",
      "폐루프 드라이버를 등뼈 기둥 앞면(배 안)에 붙이고 모터 선 4가닥과 모터 엔코더 선을 연결합니다.",
      "20V → 퓨즈 → 비상정지 접점1 → 승압 컨버터(36V) → 드라이버 V+ 로 잇고, 드라이버 입력에 1000 µF 63V 콘덴서를 극성에 맞게 답니다.",
      "강압 컨버터 출력을 5.1V 로 맞춘 뒤 아두이노·서보 전원으로 씁니다."
     ],
     "check": [
      "전원을 넣기 전에 테스터로 20V·36V·5V 극성과 단락 확인",
      "모자 위 버튼을 누르면 드라이버 전원이 꺼지는지",
      "대기 상태로 몇 분 두어도 보조배터리가 저절로 꺼지지 않는지",
      "모터를 갑자기 움직여도 아두이노가 리셋되지 않는지",
      "커버를 닫은 채 10분 스윙해 보고 배 안이 뜨거워지지 않는지 (드라이버 방열, 필요하면 배 커버에 통풍 구멍)",
      "배선이 흔들리는 팔·어깨 커버에 닿지 않는지"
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
       "name": "벨크로 (보조배터리 고정)",
       "buyKeyword": "양면 벨크로 테이프",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%96%91%EB%A9%B4%20%EB%B2%A8%ED%81%AC%EB%A1%9C%20%ED%85%8C%EC%9D%B4%ED%94%84"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%96%91%EB%A9%B4%20%EB%B2%A8%ED%81%AC%EB%A1%9C%20%ED%85%8C%EC%9D%B4%ED%94%84"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=velcro%20tape"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도 (연결은 나무 퍼팅 로봇과 같고, 부품 자리만 몸 안으로 옮김)"
     }
    },
    {
     "n": 11,
     "title": "아두이노와 센서",
     "goal": "아두이노가 공을 감지하고, 걸쇠를 열고, 모터와 센서를 다루게 합니다.",
     "steps": [
      "아두이노를 등뼈 기둥 뒷면(배 안) 위쪽에 붙입니다.",
      "적외선 센서를 공 자리 바로 아래 매트에 묻고(투명 아크릴 창), 선을 매트 밑으로 오른발 신발까지 보낸 뒤 오른쪽 다리 기둥을 따라 골반으로 올립니다. 원점 센서는 각도판 0° 자리에 답니다.",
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
      "목 기둥(거리 센서 지지대)을 틸트 측판 위에 붙여 가슴 안을 올라가 목 자리에서 앞으로 꺾고, 끝 받침에 TF-Luna 를 머리 왼쪽 볼(홀 쪽)에 렌즈가 홀을 수평으로 보게 답니다. 5번 핀(CFG)을 GND 에 이어 I2C 모드로 씁니다.",
      "등뼈 기둥 뒷면에 받침대를 달아 배 커버 등 쪽 구멍으로 내보내고, 그 끝에 조작 상자(100 × 100 × 70)를 멥니다. 상자 뒷면에 OLED 창, 안전 스위치, 채널 버튼 ▲▼ 구멍을 냅니다. 상자 선은 받침대를 따라 아두이노로 보냅니다.",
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
     "goal": "사람 모습의 커버를 씌워 완성합니다. 이 로봇은 모든 구동부와 전자 장치가 커버 안에 들어갑니다.",
     "steps": [
      "가슴 커버(원통 + 등판)는 축 유닛 받침판에 고정합니다. 틸트를 바꾸면 함께 기울어집니다.",
      "어깨·팔·손 커버는 흔들리는 부분에 붙으므로 가벼운 폼으로 만들고, 가슴 커버 앞면과 1 mm 이상 띄웁니다.",
      "배·골반 커버는 등뼈 기둥과 골반 상자에, 다리·신발 커버는 다리 기둥과 발판에 고정합니다. 배·골반 커버의 등 쪽은 여닫게 만듭니다.",
      "머리와 목 커버는 목 기둥에 고정하고, 모자 위에 비상정지 버튼 구멍을 냅니다. 왼쪽 볼의 거리 센서 렌즈를 가리지 않게 합니다.",
      "커버를 단 뒤 흔들리는 부분의 무게를 다시 재서 모델에 반영하고, 보정표를 다시 확인합니다."
     ],
     "check": [
      "진자를 -40~40° 로 손으로 흔들어 어깨·팔 커버가 가슴·배·목 커버에 닿지 않는지 (모델 점검: 닿는 곳 없음)",
      "커버를 다 닫았을 때 밖에서 모터·벨트·드라이버·배터리가 보이지 않는지 (모델 점검: 퍼터·공 감지 센서·비상정지 버튼·거리 센서·등의 조작 상자만 밖에 있음)",
      "틸트 0·10·20° 로 바꿔도 가슴 커버가 배 커버와 목 기둥에 걸리지 않는지",
      "커버를 단 뒤에도 정지 자세가 0도인지 (좌우 무게 균형)"
     ],
     "extras": [
      {
       "name": "티셔츠·바지 (큰 치수)",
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
      },
      {
       "name": "벨크로 (커버 여닫이)",
       "buyKeyword": "양면 벨크로 테이프",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%96%91%EB%A9%B4%20%EB%B2%A8%ED%81%AC%EB%A1%9C%20%ED%85%8C%EC%9D%B4%ED%94%84"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%96%91%EB%A9%B4%20%EB%B2%A8%ED%81%AC%EB%A1%9C%20%ED%85%8C%EC%9D%B4%ED%94%84"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=velcro%20tape"
        }
       ]
      }
     ]
    }
   ],
   "parts": [
    {
     "id": "foot",
     "stage": 1,
     "kind": "나무 부재",
     "name": "발판",
     "geoms": [
      "foot_left",
      "foot_right"
     ],
     "spec": "합판 18T",
     "size": "104 × 300 mm",
     "qty": "2",
     "note": "베이스 판 대신 두 발이 로봇을 받칩니다. 신발 바닥 안에 들어가고, 다리 기둥 아래 끝을 나사와 L 브래킷으로 고정합니다. 앞 끝은 공 선에서 약 250 mm 뒤라 퍼터 헤드가 지나는 길과 떨어져 있습니다."
    },
    {
     "id": "ballast",
     "stage": 1,
     "kind": "기성 부품",
     "name": "발 밸러스트 (강철 판)",
     "geoms": [
      "ballast_left",
      "ballast_right"
     ],
     "spec": "강철 판 (여러 장 겹쳐도 됨)",
     "size": "약 84 × 180 × 36 mm, 한 발에 약 4 kg",
     "qty": "2",
     "note": "발판 뒤쪽 위에 볼트로 고정해 신발 안에 숨깁니다. 베이스 판이 없으므로 이 무게가 스윙 반동(모터 최대 약 8 N·m)에 로봇이 밀리거나 기우는 것을 막습니다.",
     "buyKeyword": "철판 재단",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%B2%A0%ED%8C%90%20%EC%9E%AC%EB%8B%A8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%B2%A0%ED%8C%90%20%EC%9E%AC%EB%8B%A8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=steel%20plate%20cut"
      }
     ]
    },
    {
     "id": "leg_post",
     "stage": 2,
     "kind": "나무 부재",
     "name": "다리 기둥",
     "geoms": [
      "thigh_post_left",
      "thigh_post_right",
      "shin_post_left",
      "shin_post_right"
     ],
     "spec": "각재 38 × 38",
     "size": "허벅지 약 415 mm, 정강이 약 490 mm",
     "qty": "2조 (4개)",
     "note": "다리 커버 안에서 골반 상자와 발판을 잇습니다. 무릎에서 살짝 굽은 사람 다리 모양을 따라가고, 두 다리가 아래로 벌어져(골반 180 mm → 발목 340 mm) 좌우 흔들림에 버팁니다."
    },
    {
     "id": "knee_plate",
     "stage": 2,
     "kind": "나무 부재",
     "name": "무릎 보강판",
     "geoms": [],
     "spec": "합판 12T",
     "size": "80 × 80 mm",
     "qty": "4",
     "note": "허벅지와 정강이 기둥 이음부 양옆에 본드와 나사로 붙여 무릎이 꺾이지 않게 합니다."
    },
    {
     "id": "hip_box",
     "stage": 2,
     "kind": "나무 부재",
     "name": "골반 상자",
     "geoms": [
      "hip_box"
     ],
     "spec": "합판 12T 상자",
     "size": "240 × 150 × 90 mm",
     "qty": "1",
     "note": "두 다리 기둥 위 끝과 등뼈 기둥 아래 끝이 모이는 곳입니다. 뒤쪽 아래에 보조배터리와 전원 보드가 붙습니다."
    },
    {
     "id": "column",
     "stage": 2,
     "kind": "나무 부재",
     "name": "등뼈 기둥",
     "geoms": [
      "column"
     ],
     "spec": "구조목 2×4 두 겹 (76 × 89)",
     "size": "길이 약 220 mm",
     "qty": "1조",
     "note": "골반 상자 위에 세워 꼭대기의 틸트 측판으로 회전축 유닛을 받칩니다. 나무 퍼팅 로봇의 1,150 mm 기둥이 배 안에 들어갈 만큼 짧아졌습니다. 앞면에 모터 드라이버, 뒷면에 아두이노와 조작 상자 받침대를 붙입니다."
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
     "size": "89 × 245 mm",
     "qty": "1",
     "note": "베어링 두 개와 엔코더 지지판을 한 판 위에 올려 축 정렬을 유지합니다. 왼쪽 앞에 모터 받침이 붙습니다."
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
     "size": "간격 120 mm",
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
     "size": "길이 약 250 mm",
     "qty": "1",
     "note": "로봇에서 유일하게 도는 관절입니다. 어깨·팔·퍼터 전체가 이 축 하나로 흔들립니다. 셋스크루는 D컷 평면에 조여야 최대 약 5 N·m 의 토크에도 미끄러지지 않습니다.",
     "buyKeyword": "8mm 연마봉 250mm",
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
     "note": "두 베어링 바깥쪽에 끼워 회전축이 앞뒤로 밀리지 않게 합니다. 앞 칼라 앞에는 60T 풀리, 뒤 칼라 뒤에는 엔코더 커플링이 옵니다.",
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
     "note": "사람의 양 어깨에 해당합니다. 가운데에 플랜지, 양 끝 가까이에 팔이 붙습니다. 가슴 커버 앞에서 흔들리고, 어깨 커버가 감쌉니다."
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
     "size": "길이 약 90 mm",
     "qty": "1",
     "note": "손목 위(회전축에서 460 mm)에서 두 팔을 이어 삼각형이 비틀리지 않게 합니다. 팔 중간에 두면 팔 커버 사이로 보여서 내렸습니다."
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
     "size": "반지름 약 100~170 mm (모델)",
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
     "size": "회전축에서 130 mm",
     "qty": "1",
     "note": "진자를 들어 올리면 이 핀이 각도판 쪽으로 내려가 걸쇠에 걸립니다. 가슴 커버 앞면 오른쪽 아래의 원호 홈으로 들어가 커버 안에서 걸립니다. 무게가 작아 스윙에는 거의 영향이 없습니다.",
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
     "name": "모터 고정판과 받침",
     "geoms": [
      "motor_plate",
      "motor_shelf"
     ],
     "spec": "합판 12T 고정판 + 합판 18T 받침 (L 자), 모터 자리에 M5 긴 구멍 4개 (벨트 장력 조절)",
     "size": "고정판 84 × 90 mm, 받침 90 × 60 mm",
     "qty": "1조",
     "note": "받침판 앞쪽 왼편에 받침을 덧대고, 그 위에 고정판을 세웁니다. 모터는 고정판 뒤에 옆으로 눕혀 회전축과 나란히 놓고, 모터 축이 고정판을 지나 앞쪽 풀리를 돌립니다. 틸트 측판과 5 mm 이상 떨어지는지 확인합니다."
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
     "note": "회전축 왼쪽 위(중심 간격 약 95 mm)에 옆으로 눕혀 가슴 커버 안에 넣고, 1:3 벨트로 회전축을 돌립니다. 엔코더 포함 138 mm 길이가 회전축과 나란히 놓여 등 뒤로 나오지 않습니다. 회전축에서 약 8.1 N·m (3.0 × 3 × 벨트 효율 0.9) 를 낼 수 있어, 백스윙 35° 에 붙잡아 두는 데 드는 4.7 N·m 를 넉넉히 넘습니다. 모터는 최대 약 70 rpm 으로 돌아 토크가 거의 줄지 않습니다.",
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
     "note": "모터 고정판 앞에서 모터 축 D컷에 셋스크루로 고정합니다.",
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
     "note": "플랜지와 앞 칼라 사이, 회전축 앞쪽 D컷 자리에 고정합니다. 진자와 함께 돕니다 (작고 가벼워 스윙에는 영향이 거의 없음).",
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
     "size": "둘레 400 mm (80치)",
     "qty": "1",
     "note": "중심 간격 약 95 mm 로 두 풀리를 잇습니다 (계산 둘레 400 mm). 모터를 긴 구멍에서 회전축 반대쪽으로 밀어 장력을 맞춥니다. GT2 6 mm 벨트는 이 토크에 약하니 쓰지 않습니다.",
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
     "note": "모터가 회전축 옆으로 옮겨 갔으므로 회전축 뒤 끝에 바로 답니다. 진자 각도를 직접 재며, 4체배하면 한 바퀴 2,400 카운트(약 0.15°)입니다.",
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
     "geoms": [
      "encoder_bracket"
     ],
     "spec": "합판 6T 또는 알루미늄 판, 가운데에 커플링이 지나는 지름 24 mm 구멍",
     "size": "60 × 6 × 42 mm",
     "qty": "1조",
     "note": "받침판 뒤 끝에 세웁니다. 엔코더를 지지판 뒷면에 M3 나사로 붙이고, 커플링이 구멍을 지나 회전축 끝과 엔코더 축을 잇습니다.",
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
     "size": "160 × 75 × 28 mm (Coms UB459, 골반 안 뒤쪽에 세워 둠)",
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
     "id": "e_wires_power",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전원·모터 배선",
     "geoms": [],
     "spec": "USB-C 케이블(PD 100W 지원), 전선 18AWG, 모터 연장 케이블",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "20V 와 모터 선은 굵은 선을 쓰고, 골반에서 등뼈 기둥 앞면을 따라 올라가 케이블 타이로 묶습니다. 비상정지 선은 목 기둥을 따라 머리까지 갑니다.",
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
     "id": "e_estop",
     "stage": 10,
     "kind": "전자 부품",
     "name": "비상정지 스위치",
     "geoms": [
      "e_estop_box",
      "e_estop_button"
     ],
     "spec": "버섯형 22 mm, NC 접점 2개",
     "size": "상자 60 × 60 × 60 mm, 버튼 지름 약 42 mm",
     "qty": "1",
     "note": "머리 안에 상자를 넣고 버튼만 모자 위로 나오게 합니다. 로봇 뒤나 옆 어디서든 손이 닿고, 흔들리는 팔과 멀리 떨어져 있습니다. 누르면 모터 전원을 끊고 아두이노에 알립니다.",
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
     "id": "e_boost",
     "stage": 10,
     "kind": "전자 부품",
     "name": "승압 컨버터",
     "geoms": [
      "e_boost"
     ],
     "spec": "DC-DC 승압, 입력 20V → 출력 36V, 150 W 이상",
     "size": "약 65 × 50 mm (골반 안 아래쪽)",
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
     "note": "아두이노의 펄스(PUL)·방향(DIR)·사용(ENA) 신호로 모터를 돌립니다. 설명서에서 신호 전압(5V)을 확인합니다. 등뼈 기둥 앞면(배 안)에 붙입니다.",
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
     "note": "등뼈 기둥 뒷면(배 안)에 붙습니다. 모터 펄스를 만들고, 엔코더·적외선 공 감지·원점 센서·비상정지 상태를 읽고, 서보로 걸쇠를 엽니다. 공이 1.5초 동안 계속 감지돼야 치도록 해서 손을 뺄 시간을 줍니다.",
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
     "note": "엔코더와 센서 선은 모터 선과 떨어뜨려 노이즈를 줄입니다. 공 감지 센서 선은 매트 밑으로 오른발 신발까지 가서 오른쪽 다리 커버 안으로 올라갑니다. 로봇 밖으로 보이는 선은 이 매트 밑 구간뿐입니다.",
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
     "note": "머리 왼쪽 볼(홀 쪽) 밖에서 홀 깃대를 수평으로 겨눠 거리를 잽니다. 5번 핀(CFG)을 GND 에 이으면 I2C(주소 0x10)로 동작합니다. 통신 전압은 3.3V 입니다.",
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
     "note": "TF-Luna 선은 목 기둥을 따라 가슴 안으로 내려오고, 조작 상자 선은 받침대를 따라 등뼈 기둥 뒷면의 아두이노로 갑니다. I2C 선은 1 m 안쪽으로 짧게 합니다.",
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
     "id": "e_lidar_post",
     "stage": 12,
     "kind": "제작 부품",
     "name": "목 기둥 (거리 센서 지지대)",
     "geoms": [
      "e_lidar_bracket"
     ],
     "spec": "알루미늄 봉 12 mm 또는 각재, 중간에서 한 번 꺾음 + 끝에 센서 받침",
     "size": "길이 약 190 + 290 mm",
     "qty": "1",
     "note": "틸트 측판(고정부) 위에서 가슴 커버 안을 올라가 목 커버를 지나 머리를 받칩니다. 머리·거리 센서·비상정지 상자가 스윙과 틸트에 상관없이 멈춰 있습니다.",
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
     "name": "조작 상자 (등에 멤)",
     "geoms": [
      "e_panel_box",
      "e_panel_bracket"
     ],
     "spec": "방수 하이박스 100 × 100 × 70 + 받침대 (알루미늄 봉 16 mm)",
     "size": "100 × 100 × 70 mm",
     "qty": "1",
     "note": "등뼈 기둥 뒷면에서 나온 받침대가 배 커버 등 쪽 구멍을 지나 상자를 잡습니다. 로봇 뒤에 선 사람이 손이 닿는 뒷면에 OLED·안전 스위치·채널 버튼을 답니다.",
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
     "id": "h_head",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "머리, 모자, 목",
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
     "spec": "제작 제안: 스티로폼 공 + 골프 모자, 모자 위 비상정지 버튼 구멍 (지름 23 mm)",
     "size": "머리 약 160 × 190 × 210 mm (모델)",
     "qty": "1",
     "note": "비상정지 스위치 상자가 머리 안에 들어가고, 거리 센서는 왼쪽 볼 밖에 붙습니다. 목 커버 안으로 목 기둥(거리 센서 지지대)과 배선이 지나갑니다. 스윙하는 어깨에 닿지 않게 머리를 어깨보다 앞에 둡니다.",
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
     "name": "가슴 커버",
     "geoms": [
      "h_chest",
      "h_back"
     ],
     "spec": "제작 제안: 원통형 폼 또는 얇은 합판 링(지름 430 mm) + 둥근 등판, 위에 티셔츠",
     "size": "지름 430 mm, 깊이 약 300 mm (모델)",
     "qty": "1",
     "note": "축 유닛(받침판)에 붙어 틸트와 함께 기울어지고, 스윙과 함께 흔들리지는 않습니다. 베어링, 풀리와 벨트, 옆으로 눕힌 모터, 엔코더, 걸쇠와 서보가 모두 이 안에 들어갑니다. 앞면은 어깨 커버 바로 뒤(1 mm)에 있고, 회전축이 지나는 앞면 가운데에 구멍을 냅니다. 목 기둥이 지나는 윗면 구멍은 틸트 0~20° 만큼 앞뒤로 길게 냅니다.",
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
     "id": "h_yoke",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "어깨 커버",
     "geoms": [
      "h_yoke",
      "h_shoulder_left",
      "h_shoulder_right"
     ],
     "spec": "제작 제안: EVA 폼 판 (두께 72 mm)",
     "size": "400 × 72 × 72 mm + 양 끝 어깨 (모델)",
     "qty": "1",
     "note": "어깨 바를 감싸 함께 흔들립니다. 가슴 커버보다 앞에만 있어 스윙해도 가슴에 닿지 않습니다. 무게를 재서 모델에 반영하세요.",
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
     "size": "굵기 약 72~80 mm (모델)",
     "qty": "2",
     "note": "팔 링크와 함께 흔들립니다. 손목 위 가로 보강대도 이 안에 들어갑니다. 가벼운 재료를 쓰세요.",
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
     "spec": "제작 제안: 골프 장갑 두 개에 솜을 채워 그립 클램프를 감쌈",
     "size": "약 130 × 110 × 145 mm (모델)",
     "qty": "2",
     "note": "그립 클램프와 가로 보강대 끝을 가립니다. 클램프 조임 볼트 자리는 벨크로로 여닫게 해 퍼터를 바꾸기 쉽게 합니다.",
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
     "spec": "제작 제안: 폼 블록 + 셔츠·바지, 등 쪽은 여닫는 덮개",
     "size": "배 약 400 × 300 × 380 mm, 골반 약 380 × 290 × 260 mm (모델)",
     "qty": "1",
     "note": "등뼈 기둥과 골반 상자에 고정합니다. 드라이버·아두이노·보조배터리가 이 안에 있으므로 등 쪽 덮개를 열어 손이 닿게 하고, 보조배터리 충전 단자 자리와 조작 상자 받침대 자리에 작은 구멍을 냅니다.",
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
     "size": "허벅지 굵기 약 140 mm (모델)",
     "qty": "2",
     "note": "다리 기둥을 감쌉니다. 오른쪽 다리 안으로 공 감지 센서 선이 올라갑니다.",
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
      "h_shoe_right",
      "h_sole_left",
      "h_sole_right"
     ],
     "spec": "제작 제안: 큰 치수 골프화 또는 폼으로 만든 신발",
     "size": "약 130 × 330 mm (모델)",
     "qty": "2",
     "note": "발판과 밸러스트를 감쌉니다. 발판이 길어 보통 신발보다 깁니다 (약 330 mm).",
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
    "foot_left": "foot",
    "foot_right": "foot",
    "ballast_left": "ballast",
    "ballast_right": "ballast",
    "thigh_post_left": "leg_post",
    "thigh_post_right": "leg_post",
    "shin_post_left": "leg_post",
    "shin_post_right": "leg_post",
    "knee_plate_left_in": "knee_plate",
    "knee_plate_left_out": "knee_plate",
    "knee_plate_right_in": "knee_plate",
    "knee_plate_right_out": "knee_plate",
    "hip_box": "hip_box",
    "column": "column",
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
    "motor_shelf": "motor_plate",
    "motor": "motor",
    "motor_shaft": "motor",
    "motor_pulley": "motor_pulley",
    "axle_pulley": "axle_pulley",
    "timing_belt_0": "timing_belt",
    "timing_belt_1": "timing_belt",
    "encoder": "encoder",
    "encoder_coupling": "encoder_coupling",
    "encoder_bracket": "encoder_bracket",
    "e_powerbank": "e_powerbank",
    "e_pd_trigger": "e_pd_trigger",
    "e_fuse": "e_fuse",
    "e_buck": "e_buck",
    "e_wire_power_0": "e_wires_power",
    "e_wire_power_1": "e_wires_power",
    "e_wire_power_2": "e_wires_power",
    "e_wire_estop_0": "e_wires_power",
    "e_wire_estop_1": "e_wires_power",
    "e_wire_estop_2": "e_wires_power",
    "e_wire_estop_3": "e_wires_power",
    "e_wire_estop_4": "e_wires_power",
    "e_wire_motor_0": "e_wires_power",
    "e_wire_motor_1": "e_wires_power",
    "e_wire_motor_2": "e_wires_power",
    "e_estop_box": "e_estop",
    "e_estop_button": "e_estop",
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
    "e_wire_ir_4": "e_wires_signal",
    "e_wire_ir_5": "e_wires_signal",
    "e_wire_ir_6": "e_wires_signal",
    "e_wire_ir_7": "e_wires_signal",
    "e_wire_servo_0": "e_wires_signal",
    "e_wire_servo_1": "e_wires_signal",
    "e_wire_servo_2": "e_wires_signal",
    "e_wire_encoder_0": "e_wires_signal",
    "e_wire_encoder_1": "e_wires_signal",
    "e_lidar": "e_lidar",
    "e_lidar_lens_0": "e_lidar",
    "e_lidar_lens_1": "e_lidar",
    "e_oled": "e_oled",
    "e_oled_screen": "e_oled",
    "e_arm_switch": "e_arm_switch",
    "e_button_up": "e_buttons",
    "e_button_down": "e_buttons",
    "e_wire_lidar_0": "e_wires_lidar",
    "e_wire_lidar_1": "e_wires_lidar",
    "e_wire_lidar_2": "e_wires_lidar",
    "e_wire_lidar_3": "e_wires_lidar",
    "e_wire_lidar_4": "e_wires_lidar",
    "e_wire_panel_0": "e_wires_lidar",
    "e_wire_panel_1": "e_wires_lidar",
    "e_lidar_bracket": "e_lidar_post",
    "e_lidar_post_0": "e_lidar_post",
    "e_lidar_post_1": "e_lidar_post",
    "e_panel_box": "e_panel",
    "e_panel_bracket": "e_panel",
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
    "h_back": "h_chest",
    "h_yoke": "h_yoke",
    "h_shoulder_left": "h_yoke",
    "h_shoulder_right": "h_yoke",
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
    "h_shoe_right": "h_shoe",
    "h_sole_left": "h_shoe",
    "h_sole_right": "h_shoe"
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
     "title": "발판과 밸러스트",
     "goal": "베이스 판 없이 두 발로 서도록, 무거운 발판 두 개를 만듭니다.",
     "steps": [
      "합판 18T 를 104 × 300 mm 로 두 장 재단합니다.",
      "발판 뒤쪽 위에 강철 판 밸러스트(한 발에 약 4 kg)를 볼트로 고정합니다.",
      "두 발판을 바닥에 놓고 안쪽 끝 사이를 250 mm, 앞 끝을 공 선에서 250 mm 뒤로 맞춥니다 (발판 중심 간격 350 mm). 바닥에 테이프로 자리를 표시해 둡니다."
     ],
     "check": [
      "두 발판 윗면이 같은 높이인지 (수평계)",
      "발판 앞 끝과 퍼터 헤드가 지날 자리 사이가 150 mm 이상인지"
     ],
     "extras": [
      {
       "name": "미끄럼 방지 고무 패드",
       "buyKeyword": "미끄럼방지 고무패드",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AF%B8%EB%81%84%EB%9F%BC%EB%B0%A9%EC%A7%80%20%EA%B3%A0%EB%AC%B4%ED%8C%A8%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AF%B8%EB%81%84%EB%9F%BC%EB%B0%A9%EC%A7%80%20%EA%B3%A0%EB%AC%B4%ED%8C%A8%EB%93%9C"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=anti%20slip%20rubber%20pad"
        }
       ]
      },
      {
       "name": "M6 볼트·너트 (밸러스트 고정)",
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
     "n": 2,
     "title": "다리 기둥, 골반 상자, 등뼈 기둥",
     "goal": "사람 다리 모양의 나무 뼈대 위에 골반 상자와 짧은 등뼈 기둥을 세웁니다.",
     "steps": [
      "각재 38 × 38 로 허벅지 기둥(약 415 mm) 2개, 정강이 기둥(약 490 mm) 2개를 자릅니다.",
      "허벅지와 정강이 기둥을 무릎 각도(약 15°)로 맞대고, 양옆에 무릎 보강판(합판 12T 80 × 80 mm)을 본드와 나사로 붙입니다.",
      "합판 12T 로 골반 상자(240 × 150 × 90 mm)를 짜고, 아래쪽 양옆(중심에서 90 mm)에 허벅지 기둥 위 끝을 나사로 고정합니다.",
      "정강이 기둥 아래 끝을 발판에 L 브래킷으로 고정합니다 (발목 중심 간격 340 mm).",
      "구조목 2×4 두 장을 겹쳐 약 220 mm 등뼈 기둥을 만들고 골반 상자 윗면 가운데 뒤쪽(골반 상자 중심에서 뒤로 40 mm)에 세웁니다."
     ],
     "check": [
      "등뼈 기둥 꼭대기 높이: 틸트 0도에서 지면에서 약 1,167 mm",
      "등뼈 기둥이 앞뒤·좌우로 수직인지",
      "골반 상자를 좌우로 밀었을 때 다리가 흔들리지 않는지, 무릎 이음부가 꺾이지 않는지",
      "로봇을 앞으로 기울여 봐도 넘어지지 않는지 (밸러스트가 뒤쪽에 있어야 함)"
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
       "buyKeyword": "목재용 피스 50mm",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2050mm"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2050mm"
        }
       ]
      },
      {
       "name": "L 브래킷 (발목 고정)",
       "buyKeyword": "L 브라켓 철물",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=L%20%EB%B8%8C%EB%9D%BC%EC%BC%93%20%EC%B2%A0%EB%AC%BC"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=L%20%EB%B8%8C%EB%9D%BC%EC%BC%93%20%EC%B2%A0%EB%AC%BC"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=L%20bracket"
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
      "측판 두 장을 등뼈 기둥 꼭대기 양옆에 붙입니다.",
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
      "받침판(89 × 245 mm) 아래에 틸트 블록을 붙이고 M10 볼트에 겁니다.",
      "KP08 베어링 두 개를 120 mm 간격으로 (받침판 앞 끝에서 40 mm, 160 mm) 받침판 위에 올립니다.",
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
     "goal": "유일한 관절인 회전축에 어깨 바를 답니다. 벨트 풀리는 회전축 앞쪽에 옵니다.",
     "steps": [
      "8 mm 연마봉(약 250 mm)의 플랜지·풀리·커플링 자리에 줄로 D컷(평면, 깊이 약 0.5 mm)을 냅니다.",
      "회전축 앞쪽부터 60T 풀리, 앞 칼라를 끼우고 두 베어링에 넣은 뒤 뒤 칼라를 끼웁니다. 칼라로 앞뒤 움직임을 없앱니다 (풀리는 9단계에서 위치를 맞춰 조임).",
      "플랜지 커플링을 어깨 바(30 × 40 × 400 mm) 가운데 뒷면에 나사로 고정합니다.",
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
      "손목 위(회전축에서 460 mm, 클램프 바로 위)에 가로 보강대(약 90 mm)를 붙입니다. 팔 중간에 두면 팔 커버 사이로 보입니다. 이음부는 본드 + M6 볼트 4세트."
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
      "각도판을 받침판 앞쪽 오른편(모터 반대편)에 세우고, 어깨 바 오른쪽(축에서 130 mm)에 걸림 핀을 답니다.",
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
     "title": "옆으로 눕힌 모터, 1:3 벨트, 엔코더",
     "goal": "모터를 회전축과 나란히 옆에 눕혀 가슴 안에 넣고, 회전축 앞쪽 풀리를 벨트로 돌립니다. 엔코더는 회전축 뒤 끝에 바로 답니다.",
     "steps": [
      "받침판 앞쪽 왼편에 모터 받침(합판 18T 90 × 60 mm)을 본드와 나사로 덧대고, 그 위에 모터 고정판(합판 12T 84 × 90 mm)을 세웁니다. 고정판 위치는 받침판 앞 끝에서 23 mm 뒤입니다.",
      "고정판의 모터 자리(회전축 중심에서 왼쪽 90.5 mm, 위 28 mm)에 모터 돌출부 구멍(지름 39 mm)과 M5 긴 구멍 4개를 냅니다. 긴 구멍은 회전축 반대 방향으로 10 mm 입니다.",
      "산요덴키 SF2563C31B401 모터를 고정판 뒤에 눕혀 M5 볼트로 가볍게 달고, 고정판 앞으로 나온 모터 축에 20T 풀리를 끼웁니다.",
      "회전축 60T 풀리를 20T 풀리와 같은 면에 맞춰 조이고, HTD 5M 벨트(폭 15 mm, 둘레 400 mm)를 겁니다. 모터를 회전축 반대쪽으로 밀어 장력을 준 뒤 볼트를 조입니다.",
      "받침판 뒤 끝에 엔코더 지지판을 세우고, 뒷면에 엔코더를 단 뒤 회전축 끝과 엔코더 축을 커플링으로 잇습니다.",
      "프로그램: 모터로 목표 각도까지 천천히(모터 약 30 rpm 이하) 올리고, 엔코더 각도와 스텝 수가 1° 넘게 어긋나면 멈추고 다시 원점을 찾습니다."
     ],
     "check": [
      "모터와 틸트 측판 사이가 5 mm 이상인지, 틸트 0·10·20° 에서 모두 닿지 않는지",
      "벨트 가운데를 손가락으로 눌러 5 mm 정도 들어가는지",
      "모터로 35° 까지 들어 올려 1초 이상 버티는지 (회전축 약 4.7 N·m → 모터 축 약 1.7 N·m)",
      "모터 힘을 푼 상태(ENA 끔)에서 진자를 20° 들었다 놓아 7단계 거리(약 2.6 m)와 비교",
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
      },
      {
       "name": "M3 나사 (엔코더 고정)",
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
      }
     ]
    },
    {
     "n": 10,
     "title": "전원과 비상정지 (골반 안 보조배터리, 머리 위 버튼)",
     "goal": "보조배터리와 전원 보드를 골반 안에, 비상정지 스위치를 머리 안에 넣고 모터 드라이버에 전원을 줍니다.",
     "steps": [
      "보조배터리를 골반 상자 뒤에 세워 벨크로로 고정합니다. 충전 단자가 골반 커버의 작은 구멍 쪽을 보게 합니다.",
      "PD 트리거 보드, 퓨즈, 강압 컨버터를 골반 상자 아래쪽에 붙이고, PD 트리거를 20V 로 맞춰 테스터로 먼저 확인합니다.",
      "비상정지 상자를 머리 안(목 기둥 끝)에 고정하고 버튼이 모자 위 구멍으로 나오게 합니다. 비상정지 선 두 가닥을 목 기둥을 따라 골반까지 내립니다.",
      "20V → 퓨즈 → 비상정지 접점1 → TB6600 VCC 로 바로 잇고(승압 없음), 입력에 2200 µF 35V 콘덴서를 극성에 맞게 답니다.",
      "TB6600 을 등뼈 기둥 앞면(배 안)에 붙이고 모터 선 4가닥(A+ A− B+ B−)을 연결합니다. 전류 딥스위치를 모터 정격 이하로 맞춥니다.",
      "강압 컨버터 출력을 5.1V 로 맞춘 뒤 아두이노·서보 전원으로 씁니다."
     ],
     "check": [
      "전원을 넣기 전에 테스터로 20V·5V 극성과 단락 확인",
      "모자 위 버튼을 누르면 드라이버 전원이 꺼지는지",
      "대기 상태로 몇 분 두어도 보조배터리가 저절로 꺼지지 않는지",
      "모터를 갑자기 움직여도 아두이노가 리셋되지 않는지",
      "커버를 닫은 채 10분 스윙해 보고 배 안이 뜨거워지지 않는지 (드라이버 방열, 필요하면 배 커버에 통풍 구멍)",
      "배선이 흔들리는 팔·어깨 커버에 닿지 않는지"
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
       "name": "벨크로 (보조배터리 고정)",
       "buyKeyword": "양면 벨크로 테이프",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%96%91%EB%A9%B4%20%EB%B2%A8%ED%81%AC%EB%A1%9C%20%ED%85%8C%EC%9D%B4%ED%94%84"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%96%91%EB%A9%B4%20%EB%B2%A8%ED%81%AC%EB%A1%9C%20%ED%85%8C%EC%9D%B4%ED%94%84"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=velcro%20tape"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도 (연결은 나무 퍼팅 로봇과 같고, 부품 자리만 몸 안으로 옮김)"
     }
    },
    {
     "n": 11,
     "title": "아두이노와 센서",
     "goal": "아두이노가 공을 감지하고, 걸쇠를 열고, 모터와 센서를 다루게 합니다.",
     "steps": [
      "아두이노를 등뼈 기둥 뒷면(배 안) 위쪽에 붙입니다.",
      "적외선 센서를 공 자리 바로 아래 매트에 묻고(투명 아크릴 창), 선을 매트 밑으로 오른발 신발까지 보낸 뒤 오른쪽 다리 기둥을 따라 골반으로 올립니다. 원점 센서는 각도판 0° 자리에 답니다.",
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
      "목 기둥(거리 센서 지지대)을 틸트 측판 위에 붙여 가슴 안을 올라가 목 자리에서 앞으로 꺾고, 끝 받침에 TF-Luna 를 머리 왼쪽 볼(홀 쪽)에 렌즈가 홀을 수평으로 보게 답니다. 5번 핀(CFG)을 GND 에 이어 I2C 모드로 씁니다.",
      "등뼈 기둥 뒷면에 받침대를 달아 배 커버 등 쪽 구멍으로 내보내고, 그 끝에 조작 상자(100 × 100 × 70)를 멥니다. 상자 뒷면에 OLED 창, 안전 스위치, 채널 버튼 ▲▼ 구멍을 냅니다. 상자 선은 받침대를 따라 아두이노로 보냅니다.",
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
     "goal": "사람 모습의 커버를 씌워 완성합니다. 이 로봇은 모든 구동부와 전자 장치가 커버 안에 들어갑니다.",
     "steps": [
      "가슴 커버(원통 + 등판)는 축 유닛 받침판에 고정합니다. 틸트를 바꾸면 함께 기울어집니다.",
      "어깨·팔·손 커버는 흔들리는 부분에 붙으므로 가벼운 폼으로 만들고, 가슴 커버 앞면과 1 mm 이상 띄웁니다.",
      "배·골반 커버는 등뼈 기둥과 골반 상자에, 다리·신발 커버는 다리 기둥과 발판에 고정합니다. 배·골반 커버의 등 쪽은 여닫게 만듭니다.",
      "머리와 목 커버는 목 기둥에 고정하고, 모자 위에 비상정지 버튼 구멍을 냅니다. 왼쪽 볼의 거리 센서 렌즈를 가리지 않게 합니다.",
      "커버를 단 뒤 흔들리는 부분의 무게를 다시 재서 모델에 반영하고, 보정표를 다시 확인합니다."
     ],
     "check": [
      "진자를 -40~40° 로 손으로 흔들어 어깨·팔 커버가 가슴·배·목 커버에 닿지 않는지 (모델 점검: 닿는 곳 없음)",
      "커버를 다 닫았을 때 밖에서 모터·벨트·드라이버·배터리가 보이지 않는지 (모델 점검: 퍼터·공 감지 센서·비상정지 버튼·거리 센서·등의 조작 상자만 밖에 있음)",
      "틸트 0·10·20° 로 바꿔도 가슴 커버가 배 커버와 목 기둥에 걸리지 않는지",
      "커버를 단 뒤에도 정지 자세가 0도인지 (좌우 무게 균형)"
     ],
     "extras": [
      {
       "name": "티셔츠·바지 (큰 치수)",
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
      },
      {
       "name": "벨크로 (커버 여닫이)",
       "buyKeyword": "양면 벨크로 테이프",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%96%91%EB%A9%B4%20%EB%B2%A8%ED%81%AC%EB%A1%9C%20%ED%85%8C%EC%9D%B4%ED%94%84"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%96%91%EB%A9%B4%20%EB%B2%A8%ED%81%AC%EB%A1%9C%20%ED%85%8C%EC%9D%B4%ED%94%84"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=velcro%20tape"
        }
       ]
      }
     ]
    }
   ],
   "parts": [
    {
     "id": "foot",
     "stage": 1,
     "kind": "나무 부재",
     "name": "발판",
     "geoms": [
      "foot_left",
      "foot_right"
     ],
     "spec": "합판 18T",
     "size": "104 × 300 mm",
     "qty": "2",
     "note": "베이스 판 대신 두 발이 로봇을 받칩니다. 신발 바닥 안에 들어가고, 다리 기둥 아래 끝을 나사와 L 브래킷으로 고정합니다. 앞 끝은 공 선에서 약 250 mm 뒤라 퍼터 헤드가 지나는 길과 떨어져 있습니다."
    },
    {
     "id": "ballast",
     "stage": 1,
     "kind": "기성 부품",
     "name": "발 밸러스트 (강철 판)",
     "geoms": [
      "ballast_left",
      "ballast_right"
     ],
     "spec": "강철 판 (여러 장 겹쳐도 됨)",
     "size": "약 84 × 180 × 36 mm, 한 발에 약 4 kg",
     "qty": "2",
     "note": "발판 뒤쪽 위에 볼트로 고정해 신발 안에 숨깁니다. 베이스 판이 없으므로 이 무게가 스윙 반동(모터 최대 약 8 N·m)에 로봇이 밀리거나 기우는 것을 막습니다.",
     "buyKeyword": "철판 재단",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%B2%A0%ED%8C%90%20%EC%9E%AC%EB%8B%A8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%B2%A0%ED%8C%90%20%EC%9E%AC%EB%8B%A8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=steel%20plate%20cut"
      }
     ]
    },
    {
     "id": "leg_post",
     "stage": 2,
     "kind": "나무 부재",
     "name": "다리 기둥",
     "geoms": [
      "thigh_post_left",
      "thigh_post_right",
      "shin_post_left",
      "shin_post_right"
     ],
     "spec": "각재 38 × 38",
     "size": "허벅지 약 415 mm, 정강이 약 490 mm",
     "qty": "2조 (4개)",
     "note": "다리 커버 안에서 골반 상자와 발판을 잇습니다. 무릎에서 살짝 굽은 사람 다리 모양을 따라가고, 두 다리가 아래로 벌어져(골반 180 mm → 발목 340 mm) 좌우 흔들림에 버팁니다."
    },
    {
     "id": "knee_plate",
     "stage": 2,
     "kind": "나무 부재",
     "name": "무릎 보강판",
     "geoms": [],
     "spec": "합판 12T",
     "size": "80 × 80 mm",
     "qty": "4",
     "note": "허벅지와 정강이 기둥 이음부 양옆에 본드와 나사로 붙여 무릎이 꺾이지 않게 합니다."
    },
    {
     "id": "hip_box",
     "stage": 2,
     "kind": "나무 부재",
     "name": "골반 상자",
     "geoms": [
      "hip_box"
     ],
     "spec": "합판 12T 상자",
     "size": "240 × 150 × 90 mm",
     "qty": "1",
     "note": "두 다리 기둥 위 끝과 등뼈 기둥 아래 끝이 모이는 곳입니다. 뒤쪽 아래에 보조배터리와 전원 보드가 붙습니다."
    },
    {
     "id": "column",
     "stage": 2,
     "kind": "나무 부재",
     "name": "등뼈 기둥",
     "geoms": [
      "column"
     ],
     "spec": "구조목 2×4 두 겹 (76 × 89)",
     "size": "길이 약 220 mm",
     "qty": "1조",
     "note": "골반 상자 위에 세워 꼭대기의 틸트 측판으로 회전축 유닛을 받칩니다. 나무 퍼팅 로봇의 1,150 mm 기둥이 배 안에 들어갈 만큼 짧아졌습니다. 앞면에 모터 드라이버, 뒷면에 아두이노와 조작 상자 받침대를 붙입니다."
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
     "size": "89 × 245 mm",
     "qty": "1",
     "note": "베어링 두 개와 엔코더 지지판을 한 판 위에 올려 축 정렬을 유지합니다. 왼쪽 앞에 모터 받침이 붙습니다."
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
     "size": "간격 120 mm",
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
     "size": "길이 약 250 mm",
     "qty": "1",
     "note": "로봇에서 유일하게 도는 관절입니다. 어깨·팔·퍼터 전체가 이 축 하나로 흔들립니다. 셋스크루는 D컷 평면에 조여야 최대 약 5 N·m 의 토크에도 미끄러지지 않습니다.",
     "buyKeyword": "8mm 연마봉 250mm",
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
     "note": "두 베어링 바깥쪽에 끼워 회전축이 앞뒤로 밀리지 않게 합니다. 앞 칼라 앞에는 60T 풀리, 뒤 칼라 뒤에는 엔코더 커플링이 옵니다.",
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
     "note": "사람의 양 어깨에 해당합니다. 가운데에 플랜지, 양 끝 가까이에 팔이 붙습니다. 가슴 커버 앞에서 흔들리고, 어깨 커버가 감쌉니다."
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
     "size": "길이 약 90 mm",
     "qty": "1",
     "note": "손목 위(회전축에서 460 mm)에서 두 팔을 이어 삼각형이 비틀리지 않게 합니다. 팔 중간에 두면 팔 커버 사이로 보여서 내렸습니다."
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
     "size": "반지름 약 100~170 mm (모델)",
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
     "size": "회전축에서 130 mm",
     "qty": "1",
     "note": "진자를 들어 올리면 이 핀이 각도판 쪽으로 내려가 걸쇠에 걸립니다. 가슴 커버 앞면 오른쪽 아래의 원호 홈으로 들어가 커버 안에서 걸립니다. 무게가 작아 스윙에는 거의 영향이 없습니다.",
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
     "name": "모터 고정판과 받침",
     "geoms": [
      "motor_plate",
      "motor_shelf"
     ],
     "spec": "합판 12T 고정판 + 합판 18T 받침 (L 자), 모터 자리에 M5 긴 구멍 4개 (벨트 장력 조절)",
     "size": "고정판 84 × 90 mm, 받침 90 × 60 mm",
     "qty": "1조",
     "note": "받침판 앞쪽 왼편에 받침을 덧대고, 그 위에 고정판을 세웁니다. 모터는 고정판 뒤에 옆으로 눕혀 회전축과 나란히 놓고, 모터 축이 고정판을 지나 앞쪽 풀리를 돌립니다. 틸트 측판과 5 mm 이상 떨어지는지 확인합니다."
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
     "note": "회전축 왼쪽 위(중심 간격 약 95 mm)에 옆으로 눕혀 가슴 커버 안에 넣고, 같은 1:3 벨트로 회전축을 돌립니다. 회전축에서 약 6.3 N·m (2.35 × 3 × 0.9) 라 백스윙 35°(4.7 N·m)를 들 수 있고, 계산으로는 약 50° 까지 됩니다. 사양이 판매 페이지에 적힌 일본 산요덴키 제품이라 믿을 수 있고, 3.1 A 라 TB6600 의 전류 범위(최대 4.0 A) 안에 듭니다. 오픈루프라 회전축 엔코더로 실제 각도를 확인합니다. 축 지름이 8 mm 가 아니면 20T 풀리 구멍을 그 지름으로 고릅니다.",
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
     "note": "모터 고정판 앞에서 모터 축 D컷에 셋스크루로 고정합니다.",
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
     "note": "플랜지와 앞 칼라 사이, 회전축 앞쪽 D컷 자리에 고정합니다. 진자와 함께 돕니다 (작고 가벼워 스윙에는 영향이 거의 없음).",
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
     "size": "둘레 400 mm (80치)",
     "qty": "1",
     "note": "중심 간격 약 95 mm 로 두 풀리를 잇습니다 (계산 둘레 400 mm). 모터를 긴 구멍에서 회전축 반대쪽으로 밀어 장력을 맞춥니다. GT2 6 mm 벨트는 이 토크에 약하니 쓰지 않습니다.",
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
     "note": "모터가 회전축 옆으로 옮겨 갔으므로 회전축 뒤 끝에 바로 답니다. 진자 각도를 직접 재며, 4체배하면 한 바퀴 2,400 카운트(약 0.15°)입니다.",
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
     "geoms": [
      "encoder_bracket"
     ],
     "spec": "합판 6T 또는 알루미늄 판, 가운데에 커플링이 지나는 지름 24 mm 구멍",
     "size": "60 × 6 × 42 mm",
     "qty": "1조",
     "note": "받침판 뒤 끝에 세웁니다. 엔코더를 지지판 뒷면에 M3 나사로 붙이고, 커플링이 구멍을 지나 회전축 끝과 엔코더 축을 잇습니다.",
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
     "size": "160 × 75 × 28 mm (Coms UB459, 골반 안 뒤쪽에 세워 둠)",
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
     "id": "e_wires_power",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전원·모터 배선",
     "geoms": [],
     "spec": "USB-C 케이블(PD 100W 지원), 전선 18AWG, 모터 연장 케이블",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "20V 와 모터 선은 굵은 선을 쓰고, 골반에서 등뼈 기둥 앞면을 따라 올라가 케이블 타이로 묶습니다. 비상정지 선은 목 기둥을 따라 머리까지 갑니다.",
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
     "id": "e_estop",
     "stage": 10,
     "kind": "전자 부품",
     "name": "비상정지 스위치",
     "geoms": [
      "e_estop_box",
      "e_estop_button"
     ],
     "spec": "버섯형 22 mm, NC 접점 2개",
     "size": "상자 60 × 60 × 60 mm, 버튼 지름 약 42 mm",
     "qty": "1",
     "note": "머리 안에 상자를 넣고 버튼만 모자 위로 나오게 합니다. 로봇 뒤나 옆 어디서든 손이 닿고, 흔들리는 팔과 멀리 떨어져 있습니다. 누르면 모터 전원을 끊고 아두이노에 알립니다.",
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
     "note": "보조배터리 20V 를 승압 없이 바로 받습니다. 전류 딥스위치를 모터 정격에 맞추고(SF2563C31B401 은 3.1 A 이하 가장 가까운 값), 마이크로스텝은 8 정도로 둡니다. 아두이노의 PUL·DIR·ENA 신호(5V)로 돌립니다. 등뼈 기둥 앞면(배 안)에 붙입니다.",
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
     "note": "등뼈 기둥 뒷면(배 안)에 붙습니다. 모터 펄스를 만들고, 엔코더·적외선 공 감지·원점 센서·비상정지 상태를 읽고, 서보로 걸쇠를 엽니다. 공이 1.5초 동안 계속 감지돼야 치도록 해서 손을 뺄 시간을 줍니다.",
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
     "note": "엔코더와 센서 선은 모터 선과 떨어뜨려 노이즈를 줄입니다. 공 감지 센서 선은 매트 밑으로 오른발 신발까지 가서 오른쪽 다리 커버 안으로 올라갑니다. 로봇 밖으로 보이는 선은 이 매트 밑 구간뿐입니다.",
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
     "note": "머리 왼쪽 볼(홀 쪽) 밖에서 홀 깃대를 수평으로 겨눠 거리를 잽니다. 5번 핀(CFG)을 GND 에 이으면 I2C(주소 0x10)로 동작합니다. 통신 전압은 3.3V 입니다.",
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
     "note": "TF-Luna 선은 목 기둥을 따라 가슴 안으로 내려오고, 조작 상자 선은 받침대를 따라 등뼈 기둥 뒷면의 아두이노로 갑니다. I2C 선은 1 m 안쪽으로 짧게 합니다.",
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
     "id": "e_lidar_post",
     "stage": 12,
     "kind": "제작 부품",
     "name": "목 기둥 (거리 센서 지지대)",
     "geoms": [
      "e_lidar_bracket"
     ],
     "spec": "알루미늄 봉 12 mm 또는 각재, 중간에서 한 번 꺾음 + 끝에 센서 받침",
     "size": "길이 약 190 + 290 mm",
     "qty": "1",
     "note": "틸트 측판(고정부) 위에서 가슴 커버 안을 올라가 목 커버를 지나 머리를 받칩니다. 머리·거리 센서·비상정지 상자가 스윙과 틸트에 상관없이 멈춰 있습니다.",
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
     "name": "조작 상자 (등에 멤)",
     "geoms": [
      "e_panel_box",
      "e_panel_bracket"
     ],
     "spec": "방수 하이박스 100 × 100 × 70 + 받침대 (알루미늄 봉 16 mm)",
     "size": "100 × 100 × 70 mm",
     "qty": "1",
     "note": "등뼈 기둥 뒷면에서 나온 받침대가 배 커버 등 쪽 구멍을 지나 상자를 잡습니다. 로봇 뒤에 선 사람이 손이 닿는 뒷면에 OLED·안전 스위치·채널 버튼을 답니다.",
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
     "id": "h_head",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "머리, 모자, 목",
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
     "spec": "제작 제안: 스티로폼 공 + 골프 모자, 모자 위 비상정지 버튼 구멍 (지름 23 mm)",
     "size": "머리 약 160 × 190 × 210 mm (모델)",
     "qty": "1",
     "note": "비상정지 스위치 상자가 머리 안에 들어가고, 거리 센서는 왼쪽 볼 밖에 붙습니다. 목 커버 안으로 목 기둥(거리 센서 지지대)과 배선이 지나갑니다. 스윙하는 어깨에 닿지 않게 머리를 어깨보다 앞에 둡니다.",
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
     "name": "가슴 커버",
     "geoms": [
      "h_chest",
      "h_back"
     ],
     "spec": "제작 제안: 원통형 폼 또는 얇은 합판 링(지름 430 mm) + 둥근 등판, 위에 티셔츠",
     "size": "지름 430 mm, 깊이 약 300 mm (모델)",
     "qty": "1",
     "note": "축 유닛(받침판)에 붙어 틸트와 함께 기울어지고, 스윙과 함께 흔들리지는 않습니다. 베어링, 풀리와 벨트, 옆으로 눕힌 모터, 엔코더, 걸쇠와 서보가 모두 이 안에 들어갑니다. 앞면은 어깨 커버 바로 뒤(1 mm)에 있고, 회전축이 지나는 앞면 가운데에 구멍을 냅니다. 목 기둥이 지나는 윗면 구멍은 틸트 0~20° 만큼 앞뒤로 길게 냅니다.",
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
     "id": "h_yoke",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "어깨 커버",
     "geoms": [
      "h_yoke",
      "h_shoulder_left",
      "h_shoulder_right"
     ],
     "spec": "제작 제안: EVA 폼 판 (두께 72 mm)",
     "size": "400 × 72 × 72 mm + 양 끝 어깨 (모델)",
     "qty": "1",
     "note": "어깨 바를 감싸 함께 흔들립니다. 가슴 커버보다 앞에만 있어 스윙해도 가슴에 닿지 않습니다. 무게를 재서 모델에 반영하세요.",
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
     "size": "굵기 약 72~80 mm (모델)",
     "qty": "2",
     "note": "팔 링크와 함께 흔들립니다. 손목 위 가로 보강대도 이 안에 들어갑니다. 가벼운 재료를 쓰세요.",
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
     "spec": "제작 제안: 골프 장갑 두 개에 솜을 채워 그립 클램프를 감쌈",
     "size": "약 130 × 110 × 145 mm (모델)",
     "qty": "2",
     "note": "그립 클램프와 가로 보강대 끝을 가립니다. 클램프 조임 볼트 자리는 벨크로로 여닫게 해 퍼터를 바꾸기 쉽게 합니다.",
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
     "spec": "제작 제안: 폼 블록 + 셔츠·바지, 등 쪽은 여닫는 덮개",
     "size": "배 약 400 × 300 × 380 mm, 골반 약 380 × 290 × 260 mm (모델)",
     "qty": "1",
     "note": "등뼈 기둥과 골반 상자에 고정합니다. 드라이버·아두이노·보조배터리가 이 안에 있으므로 등 쪽 덮개를 열어 손이 닿게 하고, 보조배터리 충전 단자 자리와 조작 상자 받침대 자리에 작은 구멍을 냅니다.",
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
     "size": "허벅지 굵기 약 140 mm (모델)",
     "qty": "2",
     "note": "다리 기둥을 감쌉니다. 오른쪽 다리 안으로 공 감지 센서 선이 올라갑니다.",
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
      "h_shoe_right",
      "h_sole_left",
      "h_sole_right"
     ],
     "spec": "제작 제안: 큰 치수 골프화 또는 폼으로 만든 신발",
     "size": "약 130 × 330 mm (모델)",
     "qty": "2",
     "note": "발판과 밸러스트를 감쌉니다. 발판이 길어 보통 신발보다 깁니다 (약 330 mm).",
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
    "foot_left": "foot",
    "foot_right": "foot",
    "ballast_left": "ballast",
    "ballast_right": "ballast",
    "thigh_post_left": "leg_post",
    "thigh_post_right": "leg_post",
    "shin_post_left": "leg_post",
    "shin_post_right": "leg_post",
    "knee_plate_left_in": "knee_plate",
    "knee_plate_left_out": "knee_plate",
    "knee_plate_right_in": "knee_plate",
    "knee_plate_right_out": "knee_plate",
    "hip_box": "hip_box",
    "column": "column",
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
    "motor_shelf": "motor_plate",
    "motor": "motor",
    "motor_shaft": "motor",
    "motor_pulley": "motor_pulley",
    "axle_pulley": "axle_pulley",
    "timing_belt_0": "timing_belt",
    "timing_belt_1": "timing_belt",
    "encoder": "encoder",
    "encoder_coupling": "encoder_coupling",
    "encoder_bracket": "encoder_bracket",
    "e_powerbank": "e_powerbank",
    "e_pd_trigger": "e_pd_trigger",
    "e_fuse": "e_fuse",
    "e_buck": "e_buck",
    "e_wire_power_0": "e_wires_power",
    "e_wire_power_1": "e_wires_power",
    "e_wire_power_2": "e_wires_power",
    "e_wire_estop_0": "e_wires_power",
    "e_wire_estop_1": "e_wires_power",
    "e_wire_estop_2": "e_wires_power",
    "e_wire_estop_3": "e_wires_power",
    "e_wire_estop_4": "e_wires_power",
    "e_wire_motor_0": "e_wires_power",
    "e_wire_motor_1": "e_wires_power",
    "e_wire_motor_2": "e_wires_power",
    "e_estop_box": "e_estop",
    "e_estop_button": "e_estop",
    "e_capacitor": "e_capacitor",
    "e_driver": "e_driver",
    "e_arduino": "e_arduino",
    "e_ir_sensor": "e_ir_sensor",
    "e_home_sensor": "e_home_sensor",
    "e_wire_ir_0": "e_wires_signal",
    "e_wire_ir_1": "e_wires_signal",
    "e_wire_ir_2": "e_wires_signal",
    "e_wire_ir_3": "e_wires_signal",
    "e_wire_ir_4": "e_wires_signal",
    "e_wire_ir_5": "e_wires_signal",
    "e_wire_ir_6": "e_wires_signal",
    "e_wire_ir_7": "e_wires_signal",
    "e_wire_servo_0": "e_wires_signal",
    "e_wire_servo_1": "e_wires_signal",
    "e_wire_servo_2": "e_wires_signal",
    "e_wire_encoder_0": "e_wires_signal",
    "e_wire_encoder_1": "e_wires_signal",
    "e_lidar": "e_lidar",
    "e_lidar_lens_0": "e_lidar",
    "e_lidar_lens_1": "e_lidar",
    "e_oled": "e_oled",
    "e_oled_screen": "e_oled",
    "e_arm_switch": "e_arm_switch",
    "e_button_up": "e_buttons",
    "e_button_down": "e_buttons",
    "e_wire_lidar_0": "e_wires_lidar",
    "e_wire_lidar_1": "e_wires_lidar",
    "e_wire_lidar_2": "e_wires_lidar",
    "e_wire_lidar_3": "e_wires_lidar",
    "e_wire_lidar_4": "e_wires_lidar",
    "e_wire_panel_0": "e_wires_lidar",
    "e_wire_panel_1": "e_wires_lidar",
    "e_lidar_bracket": "e_lidar_post",
    "e_lidar_post_0": "e_lidar_post",
    "e_lidar_post_1": "e_lidar_post",
    "e_panel_box": "e_panel",
    "e_panel_bracket": "e_panel",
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
    "h_back": "h_chest",
    "h_yoke": "h_yoke",
    "h_shoulder_left": "h_yoke",
    "h_shoulder_right": "h_yoke",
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
    "h_shoe_right": "h_shoe",
    "h_sole_left": "h_shoe",
    "h_sole_right": "h_shoe"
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
  "belt3o": {
   "stages": [
    {
     "n": 1,
     "title": "발판과 밸러스트",
     "goal": "베이스 판 없이 두 발로 서도록, 무거운 발판 두 개를 만듭니다.",
     "steps": [
      "합판 18T 를 104 × 300 mm 로 두 장 재단합니다.",
      "발판 뒤쪽 위에 강철 판 밸러스트(한 발에 약 4 kg)를 볼트로 고정합니다.",
      "두 발판을 바닥에 놓고 안쪽 끝 사이를 250 mm, 앞 끝을 공 선에서 250 mm 뒤로 맞춥니다 (발판 중심 간격 350 mm). 바닥에 테이프로 자리를 표시해 둡니다."
     ],
     "check": [
      "두 발판 윗면이 같은 높이인지 (수평계)",
      "발판 앞 끝과 퍼터 헤드가 지날 자리 사이가 150 mm 이상인지"
     ],
     "extras": [
      {
       "name": "미끄럼 방지 고무 패드",
       "buyKeyword": "미끄럼방지 고무패드",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AF%B8%EB%81%84%EB%9F%BC%EB%B0%A9%EC%A7%80%20%EA%B3%A0%EB%AC%B4%ED%8C%A8%EB%93%9C"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AF%B8%EB%81%84%EB%9F%BC%EB%B0%A9%EC%A7%80%20%EA%B3%A0%EB%AC%B4%ED%8C%A8%EB%93%9C"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=anti%20slip%20rubber%20pad"
        }
       ]
      },
      {
       "name": "M6 볼트·너트 (밸러스트 고정)",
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
     "n": 2,
     "title": "다리 기둥, 골반 상자, 등뼈 기둥",
     "goal": "사람 다리 모양의 나무 뼈대 위에 골반 상자와 짧은 등뼈 기둥을 세웁니다.",
     "steps": [
      "각재 38 × 38 로 허벅지 기둥(약 415 mm) 2개, 정강이 기둥(약 490 mm) 2개를 자릅니다.",
      "허벅지와 정강이 기둥을 무릎 각도(약 15°)로 맞대고, 양옆에 무릎 보강판(합판 12T 80 × 80 mm)을 본드와 나사로 붙입니다.",
      "합판 12T 로 골반 상자(240 × 150 × 90 mm)를 짜고, 아래쪽 양옆(중심에서 90 mm)에 허벅지 기둥 위 끝을 나사로 고정합니다.",
      "정강이 기둥 아래 끝을 발판에 L 브래킷으로 고정합니다 (발목 중심 간격 340 mm).",
      "구조목 2×4 두 장을 겹쳐 약 220 mm 등뼈 기둥을 만들고 골반 상자 윗면 가운데 뒤쪽(골반 상자 중심에서 뒤로 40 mm)에 세웁니다."
     ],
     "check": [
      "등뼈 기둥 꼭대기 높이: 틸트 0도에서 지면에서 약 1,167 mm",
      "등뼈 기둥이 앞뒤·좌우로 수직인지",
      "골반 상자를 좌우로 밀었을 때 다리가 흔들리지 않는지, 무릎 이음부가 꺾이지 않는지",
      "로봇을 앞으로 기울여 봐도 넘어지지 않는지 (밸러스트가 뒤쪽에 있어야 함)"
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
       "buyKeyword": "목재용 피스 50mm",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2050mm"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EB%AA%A9%EC%9E%AC%EC%9A%A9%20%ED%94%BC%EC%8A%A4%2050mm"
        }
       ]
      },
      {
       "name": "L 브래킷 (발목 고정)",
       "buyKeyword": "L 브라켓 철물",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=L%20%EB%B8%8C%EB%9D%BC%EC%BC%93%20%EC%B2%A0%EB%AC%BC"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=L%20%EB%B8%8C%EB%9D%BC%EC%BC%93%20%EC%B2%A0%EB%AC%BC"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=L%20bracket"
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
      "측판 두 장을 등뼈 기둥 꼭대기 양옆에 붙입니다.",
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
      "받침판(89 × 245 mm) 아래에 틸트 블록을 붙이고 M10 볼트에 겁니다.",
      "KP08 베어링 두 개를 120 mm 간격으로 (받침판 앞 끝에서 40 mm, 160 mm) 받침판 위에 올립니다.",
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
     "goal": "유일한 관절인 회전축에 어깨 바를 답니다. 벨트 풀리는 회전축 앞쪽에 옵니다.",
     "steps": [
      "8 mm 연마봉(약 250 mm)의 플랜지·풀리·커플링 자리에 줄로 D컷(평면, 깊이 약 0.5 mm)을 냅니다.",
      "회전축 앞쪽부터 60T 풀리, 앞 칼라를 끼우고 두 베어링에 넣은 뒤 뒤 칼라를 끼웁니다. 칼라로 앞뒤 움직임을 없앱니다 (풀리는 9단계에서 위치를 맞춰 조임).",
      "플랜지 커플링을 어깨 바(30 × 40 × 400 mm) 가운데 뒷면에 나사로 고정합니다.",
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
      "손목 위(회전축에서 460 mm, 클램프 바로 위)에 가로 보강대(약 90 mm)를 붙입니다. 팔 중간에 두면 팔 커버 사이로 보입니다. 이음부는 본드 + M6 볼트 4세트."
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
      "각도판을 받침판 앞쪽 오른편(모터 반대편)에 세우고, 어깨 바 오른쪽(축에서 130 mm)에 걸림 핀을 답니다.",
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
     "title": "옆으로 눕힌 모터, 1:3 벨트, 엔코더",
     "goal": "모터를 회전축과 나란히 옆에 눕혀 가슴 안에 넣고, 회전축 앞쪽 풀리를 벨트로 돌립니다. 엔코더는 회전축 뒤 끝에 바로 답니다.",
     "steps": [
      "받침판 앞쪽 왼편에 모터 받침(합판 18T 90 × 60 mm)을 본드와 나사로 덧대고, 그 위에 모터 고정판(합판 12T 84 × 90 mm)을 세웁니다. 고정판 위치는 받침판 앞 끝에서 23 mm 뒤입니다.",
      "고정판의 모터 자리(회전축 중심에서 왼쪽 90.5 mm, 위 28 mm)에 모터 돌출부 구멍(지름 39 mm)과 M5 긴 구멍 4개를 냅니다. 긴 구멍은 회전축 반대 방향으로 10 mm 입니다.",
      "57H100 모터를 고정판 뒤에 눕혀 M5 볼트로 가볍게 달고, 고정판 앞으로 나온 모터 축에 20T 풀리를 끼웁니다.",
      "회전축 60T 풀리를 20T 풀리와 같은 면에 맞춰 조이고, HTD 5M 벨트(폭 15 mm, 둘레 400 mm)를 겁니다. 모터를 회전축 반대쪽으로 밀어 장력을 준 뒤 볼트를 조입니다.",
      "받침판 뒤 끝에 엔코더 지지판을 세우고, 뒷면에 엔코더를 단 뒤 회전축 끝과 엔코더 축을 커플링으로 잇습니다.",
      "프로그램: 모터로 목표 각도까지 천천히(모터 약 30 rpm 이하) 올리고, 엔코더 각도와 스텝 수가 1° 넘게 어긋나면 멈추고 다시 원점을 찾습니다."
     ],
     "check": [
      "모터와 틸트 측판 사이가 5 mm 이상인지, 틸트 0·10·20° 에서 모두 닿지 않는지",
      "벨트 가운데를 손가락으로 눌러 5 mm 정도 들어가는지",
      "모터로 35° 까지 들어 올려 1초 이상 버티는지 (회전축 약 4.7 N·m → 모터 축 약 1.7 N·m)",
      "모터 힘을 푼 상태(ENA 끔)에서 진자를 20° 들었다 놓아 7단계 거리(약 2.6 m)와 비교",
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
      },
      {
       "name": "M3 나사 (엔코더 고정)",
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
      }
     ]
    },
    {
     "n": 10,
     "title": "전원과 비상정지 (골반 안 보조배터리, 머리 위 버튼)",
     "goal": "보조배터리와 전원 보드를 골반 안에, 비상정지 스위치를 머리 안에 넣고 모터 드라이버에 전원을 줍니다.",
     "steps": [
      "보조배터리를 골반 상자 뒤에 세워 벨크로로 고정합니다. 충전 단자가 골반 커버의 작은 구멍 쪽을 보게 합니다.",
      "PD 트리거 보드, 퓨즈, 강압 컨버터를 골반 상자 아래쪽에 붙이고, PD 트리거를 20V 로 맞춰 테스터로 먼저 확인합니다.",
      "비상정지 상자를 머리 안(목 기둥 끝)에 고정하고 버튼이 모자 위 구멍으로 나오게 합니다. 비상정지 선 두 가닥을 목 기둥을 따라 골반까지 내립니다.",
      "20V → 퓨즈 → 비상정지 접점1 → TB6600 VCC 로 바로 잇고(승압 없음), 입력에 2200 µF 35V 콘덴서를 극성에 맞게 답니다.",
      "TB6600 을 등뼈 기둥 앞면(배 안)에 붙이고 모터 선 4가닥(A+ A− B+ B−)을 연결합니다. 전류 딥스위치를 모터 정격 이하로 맞춥니다.",
      "강압 컨버터 출력을 5.1V 로 맞춘 뒤 아두이노·서보 전원으로 씁니다."
     ],
     "check": [
      "전원을 넣기 전에 테스터로 20V·5V 극성과 단락 확인",
      "모자 위 버튼을 누르면 드라이버 전원이 꺼지는지",
      "대기 상태로 몇 분 두어도 보조배터리가 저절로 꺼지지 않는지",
      "모터를 갑자기 움직여도 아두이노가 리셋되지 않는지",
      "커버를 닫은 채 10분 스윙해 보고 배 안이 뜨거워지지 않는지 (드라이버 방열, 필요하면 배 커버에 통풍 구멍)",
      "배선이 흔들리는 팔·어깨 커버에 닿지 않는지"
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
       "name": "벨크로 (보조배터리 고정)",
       "buyKeyword": "양면 벨크로 테이프",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%96%91%EB%A9%B4%20%EB%B2%A8%ED%81%AC%EB%A1%9C%20%ED%85%8C%EC%9D%B4%ED%94%84"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%96%91%EB%A9%B4%20%EB%B2%A8%ED%81%AC%EB%A1%9C%20%ED%85%8C%EC%9D%B4%ED%94%84"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=velcro%20tape"
        }
       ]
      }
     ],
     "image": {
      "src": "wiring-diagram.svg",
      "alt": "퍼팅 로봇 배선도 (연결은 나무 퍼팅 로봇과 같고, 부품 자리만 몸 안으로 옮김)"
     }
    },
    {
     "n": 11,
     "title": "아두이노와 센서",
     "goal": "아두이노가 공을 감지하고, 걸쇠를 열고, 모터와 센서를 다루게 합니다.",
     "steps": [
      "아두이노를 등뼈 기둥 뒷면(배 안) 위쪽에 붙입니다.",
      "적외선 센서를 공 자리 바로 아래 매트에 묻고(투명 아크릴 창), 선을 매트 밑으로 오른발 신발까지 보낸 뒤 오른쪽 다리 기둥을 따라 골반으로 올립니다. 원점 센서는 각도판 0° 자리에 답니다.",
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
      "목 기둥(거리 센서 지지대)을 틸트 측판 위에 붙여 가슴 안을 올라가 목 자리에서 앞으로 꺾고, 끝 받침에 TF-Luna 를 머리 왼쪽 볼(홀 쪽)에 렌즈가 홀을 수평으로 보게 답니다. 5번 핀(CFG)을 GND 에 이어 I2C 모드로 씁니다.",
      "등뼈 기둥 뒷면에 받침대를 달아 배 커버 등 쪽 구멍으로 내보내고, 그 끝에 조작 상자(100 × 100 × 70)를 멥니다. 상자 뒷면에 OLED 창, 안전 스위치, 채널 버튼 ▲▼ 구멍을 냅니다. 상자 선은 받침대를 따라 아두이노로 보냅니다.",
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
     "goal": "사람 모습의 커버를 씌워 완성합니다. 이 로봇은 모든 구동부와 전자 장치가 커버 안에 들어갑니다.",
     "steps": [
      "가슴 커버(원통 + 등판)는 축 유닛 받침판에 고정합니다. 틸트를 바꾸면 함께 기울어집니다.",
      "어깨·팔·손 커버는 흔들리는 부분에 붙으므로 가벼운 폼으로 만들고, 가슴 커버 앞면과 1 mm 이상 띄웁니다.",
      "배·골반 커버는 등뼈 기둥과 골반 상자에, 다리·신발 커버는 다리 기둥과 발판에 고정합니다. 배·골반 커버의 등 쪽은 여닫게 만듭니다.",
      "머리와 목 커버는 목 기둥에 고정하고, 모자 위에 비상정지 버튼 구멍을 냅니다. 왼쪽 볼의 거리 센서 렌즈를 가리지 않게 합니다.",
      "커버를 단 뒤 흔들리는 부분의 무게를 다시 재서 모델에 반영하고, 보정표를 다시 확인합니다."
     ],
     "check": [
      "진자를 -40~40° 로 손으로 흔들어 어깨·팔 커버가 가슴·배·목 커버에 닿지 않는지 (모델 점검: 닿는 곳 없음)",
      "커버를 다 닫았을 때 밖에서 모터·벨트·드라이버·배터리가 보이지 않는지 (모델 점검: 퍼터·공 감지 센서·비상정지 버튼·거리 센서·등의 조작 상자만 밖에 있음)",
      "틸트 0·10·20° 로 바꿔도 가슴 커버가 배 커버와 목 기둥에 걸리지 않는지",
      "커버를 단 뒤에도 정지 자세가 0도인지 (좌우 무게 균형)"
     ],
     "extras": [
      {
       "name": "티셔츠·바지 (큰 치수)",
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
      },
      {
       "name": "벨크로 (커버 여닫이)",
       "buyKeyword": "양면 벨크로 테이프",
       "buy": [
        {
         "shop": "네이버쇼핑",
         "url": "https://search.shopping.naver.com/search/all?query=%EC%96%91%EB%A9%B4%20%EB%B2%A8%ED%81%AC%EB%A1%9C%20%ED%85%8C%EC%9D%B4%ED%94%84"
        },
        {
         "shop": "쿠팡",
         "url": "https://www.coupang.com/np/search?q=%EC%96%91%EB%A9%B4%20%EB%B2%A8%ED%81%AC%EB%A1%9C%20%ED%85%8C%EC%9D%B4%ED%94%84"
        },
        {
         "shop": "알리익스프레스",
         "url": "https://www.aliexpress.com/wholesale?SearchText=velcro%20tape"
        }
       ]
      }
     ]
    }
   ],
   "parts": [
    {
     "id": "foot",
     "stage": 1,
     "kind": "나무 부재",
     "name": "발판",
     "geoms": [
      "foot_left",
      "foot_right"
     ],
     "spec": "합판 18T",
     "size": "104 × 300 mm",
     "qty": "2",
     "note": "베이스 판 대신 두 발이 로봇을 받칩니다. 신발 바닥 안에 들어가고, 다리 기둥 아래 끝을 나사와 L 브래킷으로 고정합니다. 앞 끝은 공 선에서 약 250 mm 뒤라 퍼터 헤드가 지나는 길과 떨어져 있습니다."
    },
    {
     "id": "ballast",
     "stage": 1,
     "kind": "기성 부품",
     "name": "발 밸러스트 (강철 판)",
     "geoms": [
      "ballast_left",
      "ballast_right"
     ],
     "spec": "강철 판 (여러 장 겹쳐도 됨)",
     "size": "약 84 × 180 × 36 mm, 한 발에 약 4 kg",
     "qty": "2",
     "note": "발판 뒤쪽 위에 볼트로 고정해 신발 안에 숨깁니다. 베이스 판이 없으므로 이 무게가 스윙 반동(모터 최대 약 8 N·m)에 로봇이 밀리거나 기우는 것을 막습니다.",
     "buyKeyword": "철판 재단",
     "buy": [
      {
       "shop": "네이버쇼핑",
       "url": "https://search.shopping.naver.com/search/all?query=%EC%B2%A0%ED%8C%90%20%EC%9E%AC%EB%8B%A8"
      },
      {
       "shop": "쿠팡",
       "url": "https://www.coupang.com/np/search?q=%EC%B2%A0%ED%8C%90%20%EC%9E%AC%EB%8B%A8"
      },
      {
       "shop": "알리익스프레스",
       "url": "https://www.aliexpress.com/wholesale?SearchText=steel%20plate%20cut"
      }
     ]
    },
    {
     "id": "leg_post",
     "stage": 2,
     "kind": "나무 부재",
     "name": "다리 기둥",
     "geoms": [
      "thigh_post_left",
      "thigh_post_right",
      "shin_post_left",
      "shin_post_right"
     ],
     "spec": "각재 38 × 38",
     "size": "허벅지 약 415 mm, 정강이 약 490 mm",
     "qty": "2조 (4개)",
     "note": "다리 커버 안에서 골반 상자와 발판을 잇습니다. 무릎에서 살짝 굽은 사람 다리 모양을 따라가고, 두 다리가 아래로 벌어져(골반 180 mm → 발목 340 mm) 좌우 흔들림에 버팁니다."
    },
    {
     "id": "knee_plate",
     "stage": 2,
     "kind": "나무 부재",
     "name": "무릎 보강판",
     "geoms": [],
     "spec": "합판 12T",
     "size": "80 × 80 mm",
     "qty": "4",
     "note": "허벅지와 정강이 기둥 이음부 양옆에 본드와 나사로 붙여 무릎이 꺾이지 않게 합니다."
    },
    {
     "id": "hip_box",
     "stage": 2,
     "kind": "나무 부재",
     "name": "골반 상자",
     "geoms": [
      "hip_box"
     ],
     "spec": "합판 12T 상자",
     "size": "240 × 150 × 90 mm",
     "qty": "1",
     "note": "두 다리 기둥 위 끝과 등뼈 기둥 아래 끝이 모이는 곳입니다. 뒤쪽 아래에 보조배터리와 전원 보드가 붙습니다."
    },
    {
     "id": "column",
     "stage": 2,
     "kind": "나무 부재",
     "name": "등뼈 기둥",
     "geoms": [
      "column"
     ],
     "spec": "구조목 2×4 두 겹 (76 × 89)",
     "size": "길이 약 220 mm",
     "qty": "1조",
     "note": "골반 상자 위에 세워 꼭대기의 틸트 측판으로 회전축 유닛을 받칩니다. 나무 퍼팅 로봇의 1,150 mm 기둥이 배 안에 들어갈 만큼 짧아졌습니다. 앞면에 모터 드라이버, 뒷면에 아두이노와 조작 상자 받침대를 붙입니다."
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
     "size": "89 × 245 mm",
     "qty": "1",
     "note": "베어링 두 개와 엔코더 지지판을 한 판 위에 올려 축 정렬을 유지합니다. 왼쪽 앞에 모터 받침이 붙습니다."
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
     "size": "간격 120 mm",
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
     "size": "길이 약 250 mm",
     "qty": "1",
     "note": "로봇에서 유일하게 도는 관절입니다. 어깨·팔·퍼터 전체가 이 축 하나로 흔들립니다. 셋스크루는 D컷 평면에 조여야 최대 약 5 N·m 의 토크에도 미끄러지지 않습니다.",
     "buyKeyword": "8mm 연마봉 250mm",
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
     "note": "두 베어링 바깥쪽에 끼워 회전축이 앞뒤로 밀리지 않게 합니다. 앞 칼라 앞에는 60T 풀리, 뒤 칼라 뒤에는 엔코더 커플링이 옵니다.",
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
     "note": "사람의 양 어깨에 해당합니다. 가운데에 플랜지, 양 끝 가까이에 팔이 붙습니다. 가슴 커버 앞에서 흔들리고, 어깨 커버가 감쌉니다."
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
     "size": "길이 약 90 mm",
     "qty": "1",
     "note": "손목 위(회전축에서 460 mm)에서 두 팔을 이어 삼각형이 비틀리지 않게 합니다. 팔 중간에 두면 팔 커버 사이로 보여서 내렸습니다."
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
     "size": "반지름 약 100~170 mm (모델)",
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
     "size": "회전축에서 130 mm",
     "qty": "1",
     "note": "진자를 들어 올리면 이 핀이 각도판 쪽으로 내려가 걸쇠에 걸립니다. 가슴 커버 앞면 오른쪽 아래의 원호 홈으로 들어가 커버 안에서 걸립니다. 무게가 작아 스윙에는 거의 영향이 없습니다.",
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
     "name": "모터 고정판과 받침",
     "geoms": [
      "motor_plate",
      "motor_shelf"
     ],
     "spec": "합판 12T 고정판 + 합판 18T 받침 (L 자), 모터 자리에 M5 긴 구멍 4개 (벨트 장력 조절)",
     "size": "고정판 84 × 90 mm, 받침 90 × 60 mm",
     "qty": "1조",
     "note": "받침판 앞쪽 왼편에 받침을 덧대고, 그 위에 고정판을 세웁니다. 모터는 고정판 뒤에 옆으로 눕혀 회전축과 나란히 놓고, 모터 축이 고정판을 지나 앞쪽 풀리를 돌립니다. 틸트 측판과 5 mm 이상 떨어지는지 확인합니다."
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
     "note": "회전축 왼쪽 위(중심 간격 약 95 mm)에 옆으로 눕혀 가슴 커버 안에 넣고, 같은 1:3 벨트로 회전축을 돌립니다. 홀딩 토크를 같은 크기 모터의 보통 값 2.4 N·m 로 잡으면 회전축에서 약 6.5 N·m (2.4 × 3 × 0.9) 라 백스윙 35°(4.7 N·m)를 들 수 있습니다. 오픈루프라 힘이 모자라면 스텝을 놓칠 수 있지만, 회전축 엔코더로 실제 각도를 확인해 바로잡습니다. 주문 전에 판매자에게 홀딩 토크(2.4 N·m 이상)와 정격 전류(TB6600 최대 4.0 A 이하)를 꼭 확인하세요.",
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
     "note": "모터 고정판 앞에서 모터 축 D컷에 셋스크루로 고정합니다.",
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
     "note": "플랜지와 앞 칼라 사이, 회전축 앞쪽 D컷 자리에 고정합니다. 진자와 함께 돕니다 (작고 가벼워 스윙에는 영향이 거의 없음).",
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
     "size": "둘레 400 mm (80치)",
     "qty": "1",
     "note": "중심 간격 약 95 mm 로 두 풀리를 잇습니다 (계산 둘레 400 mm). 모터를 긴 구멍에서 회전축 반대쪽으로 밀어 장력을 맞춥니다. GT2 6 mm 벨트는 이 토크에 약하니 쓰지 않습니다.",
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
     "note": "모터가 회전축 옆으로 옮겨 갔으므로 회전축 뒤 끝에 바로 답니다. 진자 각도를 직접 재며, 4체배하면 한 바퀴 2,400 카운트(약 0.15°)입니다.",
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
     "geoms": [
      "encoder_bracket"
     ],
     "spec": "합판 6T 또는 알루미늄 판, 가운데에 커플링이 지나는 지름 24 mm 구멍",
     "size": "60 × 6 × 42 mm",
     "qty": "1조",
     "note": "받침판 뒤 끝에 세웁니다. 엔코더를 지지판 뒷면에 M3 나사로 붙이고, 커플링이 구멍을 지나 회전축 끝과 엔코더 축을 잇습니다.",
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
     "size": "160 × 75 × 28 mm (Coms UB459, 골반 안 뒤쪽에 세워 둠)",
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
     "id": "e_wires_power",
     "stage": 10,
     "kind": "전자 부품",
     "name": "전원·모터 배선",
     "geoms": [],
     "spec": "USB-C 케이블(PD 100W 지원), 전선 18AWG, 모터 연장 케이블",
     "size": "필요한 길이",
     "qty": "1식",
     "note": "20V 와 모터 선은 굵은 선을 쓰고, 골반에서 등뼈 기둥 앞면을 따라 올라가 케이블 타이로 묶습니다. 비상정지 선은 목 기둥을 따라 머리까지 갑니다.",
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
     "id": "e_estop",
     "stage": 10,
     "kind": "전자 부품",
     "name": "비상정지 스위치",
     "geoms": [
      "e_estop_box",
      "e_estop_button"
     ],
     "spec": "버섯형 22 mm, NC 접점 2개",
     "size": "상자 60 × 60 × 60 mm, 버튼 지름 약 42 mm",
     "qty": "1",
     "note": "머리 안에 상자를 넣고 버튼만 모자 위로 나오게 합니다. 로봇 뒤나 옆 어디서든 손이 닿고, 흔들리는 팔과 멀리 떨어져 있습니다. 누르면 모터 전원을 끊고 아두이노에 알립니다.",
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
     "note": "보조배터리 20V 를 승압 없이 바로 받습니다. 전류 딥스위치를 모터 정격에 맞추고(예: 3.5 A), 마이크로스텝은 8 정도로 둡니다. 아두이노의 PUL·DIR·ENA 신호(5V)로 돌립니다. 등뼈 기둥 앞면(배 안)에 붙입니다.",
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
     "note": "등뼈 기둥 뒷면(배 안)에 붙습니다. 모터 펄스를 만들고, 엔코더·적외선 공 감지·원점 센서·비상정지 상태를 읽고, 서보로 걸쇠를 엽니다. 공이 1.5초 동안 계속 감지돼야 치도록 해서 손을 뺄 시간을 줍니다.",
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
     "note": "엔코더와 센서 선은 모터 선과 떨어뜨려 노이즈를 줄입니다. 공 감지 센서 선은 매트 밑으로 오른발 신발까지 가서 오른쪽 다리 커버 안으로 올라갑니다. 로봇 밖으로 보이는 선은 이 매트 밑 구간뿐입니다.",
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
     "note": "머리 왼쪽 볼(홀 쪽) 밖에서 홀 깃대를 수평으로 겨눠 거리를 잽니다. 5번 핀(CFG)을 GND 에 이으면 I2C(주소 0x10)로 동작합니다. 통신 전압은 3.3V 입니다.",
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
     "note": "TF-Luna 선은 목 기둥을 따라 가슴 안으로 내려오고, 조작 상자 선은 받침대를 따라 등뼈 기둥 뒷면의 아두이노로 갑니다. I2C 선은 1 m 안쪽으로 짧게 합니다.",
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
     "id": "e_lidar_post",
     "stage": 12,
     "kind": "제작 부품",
     "name": "목 기둥 (거리 센서 지지대)",
     "geoms": [
      "e_lidar_bracket"
     ],
     "spec": "알루미늄 봉 12 mm 또는 각재, 중간에서 한 번 꺾음 + 끝에 센서 받침",
     "size": "길이 약 190 + 290 mm",
     "qty": "1",
     "note": "틸트 측판(고정부) 위에서 가슴 커버 안을 올라가 목 커버를 지나 머리를 받칩니다. 머리·거리 센서·비상정지 상자가 스윙과 틸트에 상관없이 멈춰 있습니다.",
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
     "name": "조작 상자 (등에 멤)",
     "geoms": [
      "e_panel_box",
      "e_panel_bracket"
     ],
     "spec": "방수 하이박스 100 × 100 × 70 + 받침대 (알루미늄 봉 16 mm)",
     "size": "100 × 100 × 70 mm",
     "qty": "1",
     "note": "등뼈 기둥 뒷면에서 나온 받침대가 배 커버 등 쪽 구멍을 지나 상자를 잡습니다. 로봇 뒤에 선 사람이 손이 닿는 뒷면에 OLED·안전 스위치·채널 버튼을 답니다.",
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
     "id": "h_head",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "머리, 모자, 목",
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
     "spec": "제작 제안: 스티로폼 공 + 골프 모자, 모자 위 비상정지 버튼 구멍 (지름 23 mm)",
     "size": "머리 약 160 × 190 × 210 mm (모델)",
     "qty": "1",
     "note": "비상정지 스위치 상자가 머리 안에 들어가고, 거리 센서는 왼쪽 볼 밖에 붙습니다. 목 커버 안으로 목 기둥(거리 센서 지지대)과 배선이 지나갑니다. 스윙하는 어깨에 닿지 않게 머리를 어깨보다 앞에 둡니다.",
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
     "name": "가슴 커버",
     "geoms": [
      "h_chest",
      "h_back"
     ],
     "spec": "제작 제안: 원통형 폼 또는 얇은 합판 링(지름 430 mm) + 둥근 등판, 위에 티셔츠",
     "size": "지름 430 mm, 깊이 약 300 mm (모델)",
     "qty": "1",
     "note": "축 유닛(받침판)에 붙어 틸트와 함께 기울어지고, 스윙과 함께 흔들리지는 않습니다. 베어링, 풀리와 벨트, 옆으로 눕힌 모터, 엔코더, 걸쇠와 서보가 모두 이 안에 들어갑니다. 앞면은 어깨 커버 바로 뒤(1 mm)에 있고, 회전축이 지나는 앞면 가운데에 구멍을 냅니다. 목 기둥이 지나는 윗면 구멍은 틸트 0~20° 만큼 앞뒤로 길게 냅니다.",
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
     "id": "h_yoke",
     "stage": 13,
     "kind": "외형 (선택)",
     "name": "어깨 커버",
     "geoms": [
      "h_yoke",
      "h_shoulder_left",
      "h_shoulder_right"
     ],
     "spec": "제작 제안: EVA 폼 판 (두께 72 mm)",
     "size": "400 × 72 × 72 mm + 양 끝 어깨 (모델)",
     "qty": "1",
     "note": "어깨 바를 감싸 함께 흔들립니다. 가슴 커버보다 앞에만 있어 스윙해도 가슴에 닿지 않습니다. 무게를 재서 모델에 반영하세요.",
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
     "size": "굵기 약 72~80 mm (모델)",
     "qty": "2",
     "note": "팔 링크와 함께 흔들립니다. 손목 위 가로 보강대도 이 안에 들어갑니다. 가벼운 재료를 쓰세요.",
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
     "spec": "제작 제안: 골프 장갑 두 개에 솜을 채워 그립 클램프를 감쌈",
     "size": "약 130 × 110 × 145 mm (모델)",
     "qty": "2",
     "note": "그립 클램프와 가로 보강대 끝을 가립니다. 클램프 조임 볼트 자리는 벨크로로 여닫게 해 퍼터를 바꾸기 쉽게 합니다.",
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
     "spec": "제작 제안: 폼 블록 + 셔츠·바지, 등 쪽은 여닫는 덮개",
     "size": "배 약 400 × 300 × 380 mm, 골반 약 380 × 290 × 260 mm (모델)",
     "qty": "1",
     "note": "등뼈 기둥과 골반 상자에 고정합니다. 드라이버·아두이노·보조배터리가 이 안에 있으므로 등 쪽 덮개를 열어 손이 닿게 하고, 보조배터리 충전 단자 자리와 조작 상자 받침대 자리에 작은 구멍을 냅니다.",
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
     "size": "허벅지 굵기 약 140 mm (모델)",
     "qty": "2",
     "note": "다리 기둥을 감쌉니다. 오른쪽 다리 안으로 공 감지 센서 선이 올라갑니다.",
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
      "h_shoe_right",
      "h_sole_left",
      "h_sole_right"
     ],
     "spec": "제작 제안: 큰 치수 골프화 또는 폼으로 만든 신발",
     "size": "약 130 × 330 mm (모델)",
     "qty": "2",
     "note": "발판과 밸러스트를 감쌉니다. 발판이 길어 보통 신발보다 깁니다 (약 330 mm).",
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
    "foot_left": "foot",
    "foot_right": "foot",
    "ballast_left": "ballast",
    "ballast_right": "ballast",
    "thigh_post_left": "leg_post",
    "thigh_post_right": "leg_post",
    "shin_post_left": "leg_post",
    "shin_post_right": "leg_post",
    "knee_plate_left_in": "knee_plate",
    "knee_plate_left_out": "knee_plate",
    "knee_plate_right_in": "knee_plate",
    "knee_plate_right_out": "knee_plate",
    "hip_box": "hip_box",
    "column": "column",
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
    "motor_shelf": "motor_plate",
    "motor": "motor",
    "motor_shaft": "motor",
    "motor_pulley": "motor_pulley",
    "axle_pulley": "axle_pulley",
    "timing_belt_0": "timing_belt",
    "timing_belt_1": "timing_belt",
    "encoder": "encoder",
    "encoder_coupling": "encoder_coupling",
    "encoder_bracket": "encoder_bracket",
    "e_powerbank": "e_powerbank",
    "e_pd_trigger": "e_pd_trigger",
    "e_fuse": "e_fuse",
    "e_buck": "e_buck",
    "e_wire_power_0": "e_wires_power",
    "e_wire_power_1": "e_wires_power",
    "e_wire_power_2": "e_wires_power",
    "e_wire_estop_0": "e_wires_power",
    "e_wire_estop_1": "e_wires_power",
    "e_wire_estop_2": "e_wires_power",
    "e_wire_estop_3": "e_wires_power",
    "e_wire_estop_4": "e_wires_power",
    "e_wire_motor_0": "e_wires_power",
    "e_wire_motor_1": "e_wires_power",
    "e_wire_motor_2": "e_wires_power",
    "e_estop_box": "e_estop",
    "e_estop_button": "e_estop",
    "e_capacitor": "e_capacitor",
    "e_driver": "e_driver",
    "e_arduino": "e_arduino",
    "e_ir_sensor": "e_ir_sensor",
    "e_home_sensor": "e_home_sensor",
    "e_wire_ir_0": "e_wires_signal",
    "e_wire_ir_1": "e_wires_signal",
    "e_wire_ir_2": "e_wires_signal",
    "e_wire_ir_3": "e_wires_signal",
    "e_wire_ir_4": "e_wires_signal",
    "e_wire_ir_5": "e_wires_signal",
    "e_wire_ir_6": "e_wires_signal",
    "e_wire_ir_7": "e_wires_signal",
    "e_wire_servo_0": "e_wires_signal",
    "e_wire_servo_1": "e_wires_signal",
    "e_wire_servo_2": "e_wires_signal",
    "e_wire_encoder_0": "e_wires_signal",
    "e_wire_encoder_1": "e_wires_signal",
    "e_lidar": "e_lidar",
    "e_lidar_lens_0": "e_lidar",
    "e_lidar_lens_1": "e_lidar",
    "e_oled": "e_oled",
    "e_oled_screen": "e_oled",
    "e_arm_switch": "e_arm_switch",
    "e_button_up": "e_buttons",
    "e_button_down": "e_buttons",
    "e_wire_lidar_0": "e_wires_lidar",
    "e_wire_lidar_1": "e_wires_lidar",
    "e_wire_lidar_2": "e_wires_lidar",
    "e_wire_lidar_3": "e_wires_lidar",
    "e_wire_lidar_4": "e_wires_lidar",
    "e_wire_panel_0": "e_wires_lidar",
    "e_wire_panel_1": "e_wires_lidar",
    "e_lidar_bracket": "e_lidar_post",
    "e_lidar_post_0": "e_lidar_post",
    "e_lidar_post_1": "e_lidar_post",
    "e_panel_box": "e_panel",
    "e_panel_bracket": "e_panel",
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
    "h_back": "h_chest",
    "h_yoke": "h_yoke",
    "h_shoulder_left": "h_yoke",
    "h_shoulder_right": "h_yoke",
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
    "h_shoe_right": "h_shoe",
    "h_sole_left": "h_shoe",
    "h_sole_right": "h_shoe"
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
  }
 }
};
