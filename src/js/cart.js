// backBtn
document.getElementById("backBtn").addEventListener("click", () => {
  window.history.back();
});

// 장바구니 불러오기
let cart = JSON.parse(localStorage.getItem("cart") || "[]");

const cartList = document.getElementById("cartList");
const totalPriceDiv = document.getElementById("totalPrice");

function renderCart() {
    cartList.innerHTML = "";
    let total = 0

    // 매개변수: 물품, 수량
    cart.forEach((item, index) => {
        const wrapper = document.createElement("div");
        wrapper.class = "cart-item"

        const itemTotalPrice = item.price * item.quantity;
        total += itemTotalPrice;

        wrapper.innerHTML = `
            <div class="cart-header">
                <div class="cart-name">${item.name}</div>
                <button class="removeBtn" data-index="${index}">삭제</button>
            </div>

            <div class="cart-options">${item.temperature} / ${item.size} / 샷: ${item.shot}</div>
            
            <div class="quantity-control">
                    <button class="qty-btn qty-minus" data-index="${index}">-</button>
                    <div class="qty-number">${item.quantity}</div>
                    <button class="qty-btn qty-plus" data-index="${index}">+</button>
            </div>

            <div class="cart-price">${itemTotalPrice.toLocaleString()}원</div>

            <button class="removeBtn" data-index="${index}>삭제</button>
        `;

        cartList.appendChild(wrapper);
    });

    totalPriceDiv.textContent = `총 금액: ${total.toLocaleString()}원`;

    attachEvents();    
}

function attachEvents() {
    // qty plus BTN
    document.querySelectorAll(".qty-plus").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = btn.dataset.index;
            cart[idx].quantity++;
            saveAndRender();
        });
    });

    // qty minus BTN
    document.querySelectorAll(".qty-minus").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = btn.dataset.index;
            cart[idx].quantity--;
            saveAndRender();
        });
    });

    // remove BTN
    document.querySelectorAll(".removeBtn").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = btn.dataset.index;
            cart.splice(idx,1);
            saveAndRender();
        });
    });
}

function saveAndRender() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

renderCart();

document.getElementById("payBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("장바구니가 비었습니다.");
        return;
    }

    alert("결제가 완료되었습니다.");
    window.location.href="order_complete.html";
});

