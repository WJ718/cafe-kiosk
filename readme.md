# Cafe Kiosk Program (웹 기반 카페 키오스크)

### 주제: Cafe Kiosk Program (메뉴 주문 · 옵션 선택 · 결제 시뮬레이션)

---

### 시스템 구성
- **Frontend**: HTML / CSS / JavaScript
- **데이터 관리**: JSON 기반 메뉴 데이터
- **상태 저장**: LocalStorage (장바구니 관리) / MySQL (주문 내용 저장)
- **실행 환경**: 브라우저 기반 키오스크 시뮬레이션

---

### 주요 기능

| 기능 | 설명 |
|------|------|
| **GUI** | electron 사용으로 깔끔한 화면 구성 |
| **장바구니 관리** | 메뉴 추가, 수량 증가/감소, 삭제 기능 |
| **주문내역 관리** | 상세 주문 내용(시간, 금액, 수량 등) 실시간으로 Database에 저장 |
| **결제 시뮬레이션** | 총 금액 계산 및 결제 완료 화면 표시 |
| **자동 홈 복귀** | 결제 완료 후 일정 시간 뒤 홈 화면 이동 |

---

### 주요 코드


---

### 전체 화면 흐름
<img src="./screenshot/main.png"/>
<img src="./screenshot/menu.png"/>
<img src="./screenshot/select.png"/>
<img src="./screenshot/pay.png"/>
<img src="./screenshot/receipt.png"/>

---
