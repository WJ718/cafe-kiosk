// URL에서 메뉴 id 가져오기
const params = new URLSearchParams(window.location.search);
const menuId = Number(params.get("id"));

let menuData = null;
let selectedTemperature = null;
let selectedSize = null;
let selectedShot = 0;

let hasTemperatureOption = false;
let hasSizeOption = false;
let hasShotOption = false;

const sizePriceMap = {
  "Small" : 0,
  "Medium" : 300,
  "Large" : 500
}

// backBtn
document.getElementById("backBtn").addEventListener("click", () => {
  window.history.back();
});

// JSON 불러오기
fetch("../data/menu.json")
  .then(res => res.json())
  .then(data => {
    // id에 해당하는 메뉴 찾기
    menuData = data.menu.find(item => item.id === menuId);

    hasTemperatureOption = menuData.options.temperature.length > 0;
    hasSizeOption = menuData.options.size.length > 0;
    hasShotOption = menuData.options.shot?.length > 0;

    if (!hasTemperatureOption) {
      document.getElementById("temperatureSection").style.display = "none";
    }

    if (!hasSizeOption) {
      document.getElementById("sizeSection").style.display = "none";
    }

    if (!hasShotOption) {
      document.getElementById("shotSection").style.display = "none";
    }

    // 기본정보 표시
    document.getElementById("menuImage").src = menuData.image;
    document.getElementById("menuName").textContent = menuData.name;
    document.getElementById("basePrice").textContent = `${menuData.basePrice.toLocaleString()}원`;
  
    // 온도 옵션
    const temperatureDiv = document.getElementById("temperatureOptions");
    menuData.options.temperature.forEach(temp => { // temp => 사용자가 고른 ice/hot
      const btn = document.createElement("button");
      btn.textContent = temp;
      btn.className = "option-btn";
      btn.addEventListener("click", () => {
        selectedTemperature = temp;
        highlightButtons(temperatureDiv, btn);
        updateTotalPrice();
      });
      temperatureDiv.appendChild(btn);      
    });

    // 사이즈 옵션
    const sizeDiv = document.getElementById("sizeOptions");
    menuData.options.size.forEach(size => {
      const btn = document.createElement("button");
      btn.textContent = size;
      btn.className = "option-btn";

      const extraPrice = sizePriceMap[size];
      btn.textContent = `${size} (+${extraPrice})`;

      btn.addEventListener("click", () => {
        selectedSize = size;
        highlightButtons(sizeDiv, btn);
        updateTotalPrice();
      });

      sizeDiv.appendChild(btn);
    });

    // 샷 옵션
    document.getElementById("shotPlus").addEventListener("click", () => {
      selectedShot++;
      document.getElementById("shotCount").textContent = selectedShot;
      updateTotalPrice();
    });

    document.getElementById("shotMinus").addEventListener("click", () => {
      if (selectedShot > 0) selectedShot--;
      document.getElementById("shotCount").textContent = selectedShot;
      updateTotalPrice();
    });

    updateTotalPrice();

  });

// 버튼 active 표시
function highlightButtons(div, activeBtn) {
  div.querySelectorAll(".option-btn").forEach(btn => btn.classList.remove("active"));
  activeBtn.classList.add("active");
}

// 총액 계산
function updateTotalPrice() {
  if (!menuData) return;

  let total = menuData.basePrice;

  // 사이즈 추가 금액
  total += sizePriceMap[selectedSize] || 0;

  // 샷 추가 금액
  total += selectedShot * 500;

  document.getElementById("totalPrice").textContent = `총 가격: ${total.toLocaleString()}원`;
}

// 장바구니 담기
document.getElementById("addCartBtn").addEventListener("click", () => {
  // 선택 안했을 때?
  if ((hasTemperatureOption && !selectedTemperature) || 
  (hasSizeOption && !selectedSize)) {
    alert("옵션을 모두 선택해주세요");
    return;
  }

  // 장바구니 불러오기
  const cart = JSON.parse(localStorage.getItem("cart")||"[]");

  // cart 변수에 저장할 Data
  const item = {
    id: menuData.id,
    name: menuData.name,
    size: hasSizeOption ? selectedSize: "없음",
    temperature: hasTemperatureOption ? selectedTemperature : "없음",
    shot: selectedShot,
    price: Number(
      document.getElementById("totalPrice").textContent
        .replace("총 가격: ", "")
        .replace("원", "")
        .replace(/,/g,"")
    ),
    quantity: 1
  };

  cart.push(item);
  alert("장바구니에 담겼습니다");

  // 다시 저장
  localStorage.setItem("cart", JSON.stringify(cart));
});
