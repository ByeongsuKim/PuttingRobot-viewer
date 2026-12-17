# 나무 퍼팅 로봇 시뮬레이션 (웹 뷰어)

**바로 보기: https://byeongsukim.github.io/PuttingRobot-viewer/** · 제작 단계 화면: [#build](https://byeongsukim.github.io/PuttingRobot-viewer/#build)

나무로 만드는 골프 퍼팅 로봇의 3D 뷰어입니다.

- **구동 방식 샘플** (오른쪽 위): 샘플1 NEMA 23 + 1:3 벨트 감속, 샘플2 NEMA 23 직결(백스윙 20°까지), 샘플3 NEMA 34 직결, 샘플4 일반 NEMA 23 + TB6600 + 1:3 벨트, 샘플5 웜기어 + 들어 올리는 팔(중력 릴리스만)을 바꿔 보며 모델·결과·부품을 비교합니다. 오른쪽 맨 아래에 샘플별 구입 하드웨어의 대략 가격과 상품 링크가 나옵니다.
- **폰에서**: 한 손가락으로 회전, 두 손가락으로 확대·이동하거나 화면 오른쪽 아래 버튼(회전/이동, +, −, 처음)을 씁니다.
- **모터 방식 2D 비교**: [motor-drive-compare.html](https://byeongsukim.github.io/PuttingRobot-viewer/motor-drive-compare.html)
- **퍼팅 시뮬레이션**: 구동 방식(중력 릴리스/모터), 회전축 틸트(0·10·20°), 백스윙 각도(10~35°)를 골라 MuJoCo 로 미리 계산한 스트로크를 재생합니다.
- **제작 단계**: 13단계로 조립되는 모습, 작업 순서, 확인할 것, 배선도와 핀 배치표를 보여 줍니다.
- 부품을 클릭하면 이름, 규격, 치수, 수량과 구입처(쇼핑몰 검색과 일부 상품 페이지) 링크가 나옵니다.

왼쪽 위 탭으로 다섯 로봇을 오갑니다. **MuJoCo · 나무 퍼팅 로봇** 과 **MuJoCo 2 · 나무 퍼팅 로봇 2** 는 미리 계산한 결과를 재생하고, 나머지 셋은 브라우저에서 물리 엔진으로 바로 계산합니다.

- **MuJoCo 2 · 나무 퍼팅 로봇 2** ([mujoco2.html](https://byeongsukim.github.io/PuttingRobot-viewer/mujoco2.html)): 같은 진자에 모터·벨트·전자 장치를 모두 사람 모습 커버 안에 넣은 배치 (기능은 MuJoCo 탭과 같음)

- **Rapier · 레일 스트라이커** ([rapier.html](https://byeongsukim.github.io/PuttingRobot-viewer/rapier.html)): 목표만 놓고 새로 설계한 갠트리 + 직선 레일 로봇
- **Havok · 어깨 진자 골퍼** ([havok.html](https://byeongsukim.github.io/PuttingRobot-viewer/havok.html)): 사람 모습, 가슴 축 하나에 어깨·팔·퍼터가 매달린 진자
- **Jolt · 평행 팔 골퍼** ([jolt.html](https://byeongsukim.github.io/PuttingRobot-viewer/jolt.html)): 사람 모습, 두 팔이 평행사변형을 이뤄 퍼터가 평행 이동

세 탭 모두 퍼팅 시뮬레이션(로봇이 조준·세기를 직접 찾음), 제작 단계, 부품 클릭 정보와 구입처, 전체 부품 목록과 장착 위치 표시, 폰용 시점 버튼이 있습니다.

이 저장소는 보기 전용 사본입니다. 원본은 비공개 프로젝트 저장소의 `web/` 폴더이며, 거기서 바뀌면 이곳에 다시 복사합니다.
