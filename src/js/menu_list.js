let currentCategory = "coffee"; // 기본적으로 커피를 보여줌

// URL 파라미터 방식 채용
const params = new URLSearchParams(window.location.search);
if(params.get("category")) {
    currentCategory = params.get("category");
}

// 뒤로가기
document.getElementById("backBtn").addEventListener("click", () => {
    window.location.href = "home.html";
})

// 탭 스타일 변경 함수
function updateActiveTab() {
    document.querySelectorAll(".tab").forEach( t => {
        t.classList.remove("active");

        if(t.dataset.category === currentCategory) {
            t.classList.add("active");
        }
    });
}

// 메뉴 로드 함수
function loadMenu(category) {
    fetch("../data/menu.json")
        .then(res => res.json())
        .then(data => {
            const menuList = document.getElementById("menuList");
            menuList.innerHTML = "";

            // filtered = 선택된 category에 해당하는  메뉴 데이터
            const filtered = data.menu.filter(item => item.category === category);
            filtered.forEach(item => {
                // 메뉴 카드 생성
                const card = document.createElement("div"); // div요소 생성
                card.className = "menu-card"; // 클래스명 부여

                card.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="menu-info">
                        <h3>${item.name}</h3>
                        <div class="price">${item.basePrice.toLocaleString()}원</div>
                    </div>
                `;

                card.addEventListener("click", () => {
                    window.location.href=`detail.html?id=${item.id}`;
                });

                // 화면에 카드 삽입
                menuList.appendChild(card);
            });
        });
}

// 탭 클릭 이벤트 등록
document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
        const category = tab.dataset.category;
        currentCategory = category;
        updateActiveTab();
        loadMenu(category);
    });
});

// 계산 화면 이동
document.getElementById("goCartBtn").addEventListener("click", () => {
    window.location.href = "cart.html";
});

document.addEventListener("DOMContentLoaded", () => {
    updateActiveTab();
    loadMenu(currentCategory);
});
