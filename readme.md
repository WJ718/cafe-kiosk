# Cafe Kiosk Program (웹 기반 키오스크 프로그램)

### 주제: Cafe Kiosk Program (메뉴 주문 · 옵션 선택 · 결제 시뮬레이션)

---

### 시스템 구성
- **Frontend**: HTML / CSS / JavaScript
- **데이터 관리**: JSON 기반 메뉴 데이터
- **상태 저장**: LocalStorage (장바구니 관리) / MySQL (주문 내용 저장)
- **실행 환경**: 브라우저 기반 키오스크 시뮬레이션

> 현재 구조
- 메뉴/옵션 데이터: JSON
- 장바구니 상태: LocalStorage
- 주문/결제 결과: MySQL
> 이유
- 정적 데이터와 동적 데이터 분리해서 관리
- UI/흐름 집중
> 향후 개선
- 메뉴/옵션/카테고리 DB 이전
- 관리자 페이지에서 메뉴 CRUD 지원
- 품절 여부 및 재고 관리 연동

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
![cart](./screenshot/codes/cart.png)

- 메뉴 선택 시 장바구니에 저장되는 단일 상품 객체 구조
- 디저트 메뉴처럼 옵션이 없는 경우에도 오류가 발생하지 않도록  
  옵션 존재 여부에 따라 기본 문자열("없음")을 저장하도록 설계
- 가격 정보는 화면에 표시된 총 가격을 문자열 처리 후 숫자로 변환하여 저장<br>
  
![cart2](./screenshot/codes/cart2.png)

- 장바구니 데이터를 LocalStorage에 저장
- 페이지 이동 이후에도 주문 상태가 유지되도록 구현<br>

![savedata](./screenshot/codes/savedata.png)
![savedata](./screenshot/codes/savedata2.png)
![db](./screenshot/codes/db.png)

-결제 확정 시 주문 번호, 장바구니 목록, 총 금액을 서버로 전송, DB에 저장
- fetch POST 요청을 사용하여 주문 데이터를 JSON 형태로 전달

---

### 전체 화면 흐름
<img src="./screenshot/main.png"/>
<img src="./screenshot/menu.png"/>
<img src="./screenshot/select.png"/>
<img src="./screenshot/pay.png"/>
<img src="./screenshot/reciept.png"/>

---
