const cart = JSON.parse(localStorage.getItem("cart") || "[]");

// 날짜 번호 추출
function getTodayString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}${m}${d}`;
}

// 날짜 번호 + 고유번호
function getOrderNumber() {
  const today = getTodayString();

  // localStorage에서 마지막 주문 정보 불러오기
  const lastOrder = JSON.parse(
    localStorage.getItem("lastOrderInfo") || "{}"
  );

  let count = 1;

  // 같은 날짜면 번호 증가
  if (lastOrder.date === today) {
    count = lastOrder.count + 1;
  }

  // 다시 저장
  localStorage.setItem(
    "lastOrderInfo",
    JSON.stringify({
      date: today,
      count: count
    })
  );

  return `${today}-${String(count).padStart(3, "0")}`;
}

const orderNumber = getOrderNumber()

document.getElementById("orderNumber").textContent = `주문번호: ${orderNumber}`;

let listText = "";
let total = 0;

cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    listText += `
    ${item.name} (${item.quantity}개)<br>
    <span style-"font-size:20px; color:#555;">
    ${item.temperature} / ${item.size} / 샷${item.shot}
    </span><br>
    ${itemTotal.toLocaleString()}원<br>
    `;
    total += itemTotal;
});

document.getElementById("orderList").innerHTML = listText;
document.getElementById("totalPrice").textContent = `총 결제금액: ${total.toLocaleString()}원`;

fetch("http://localhost:3000/orders", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    orderNumber,
    items: cart,
    totalPrice: total
  })
})
.then(res => {
  if (!res.ok) throw new Error("주문 저장 실패");
  return res.json();
})
.then(data => {
  console.log("서버 저장 성공: ", data);
})
.catch(err => {
  console.error("서버 저장 오류: ", err);
});

let sec = 7;
document.getElementById("timer").textContent = `${sec}초 후 홈 화면으로 이동합니다...`;

// 결제완료 후 장바구니 초기화
localStorage.removeItem("cart");

const timer = setInterval(() => {
    sec --;
    if (sec <= 0) {
        clearInterval(timer);
        window.location.href = "home.html";
    } else {
        document.getElementById("timer").textContent = 
        `${sec}초 후 홈 화면으로 이동합니다...`;
    }
}, 1000);





