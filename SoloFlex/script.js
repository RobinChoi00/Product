
var baseURL = "https://RobinChoi00.github.io/Product/SoloFlex/";

// 2. 데이터 정의 (HTML 버튼 순서와 1:1 매칭)
// Index 0: All (Both)
// Index 1: Black
// Index 2: Brown
var slideData = [
    {
        chair: "https://cdn.shopify.com/s/files/1/0086/1297/0558/files/5.solo_flex_colors_all.png",
        name: "All"
    },
    {
        chair: "https://cdn.shopify.com/s/files/1/0086/1297/0558/files/4.solo_flex_color_brown.png",
        name: "Black"
    },
    {
        chair: "https://cdn.shopify.com/s/files/1/0086/1297/0558/files/2.solo_flex_color_taupe.png",
        name: "Brown"
    },
    {
        chair: "https://cdn.shopify.com/s/files/1/0086/1297/0558/files/3.solo_flex_color_black.png",
        name: "Taupe"
    }
];

var currentIndex = 0; // 초기값 0 (All)

// 화면 업데이트 로직
function updateDisplay() {
    var imgEl = document.getElementById("current-chair");
    var btnImages = document.querySelectorAll(".color-btn");

    // 1. 의자 이미지 변경
    if (imgEl && slideData[currentIndex]) {
        // 부드러운 전환을 위한 투명도 조절
        imgEl.style.opacity = 0; 
        
        setTimeout(function() {
            imgEl.src = slideData[currentIndex].chair; 
            imgEl.style.opacity = 1;
        }, 150);
    }

    // 2. 버튼 활성화 상태 동기화
    if (btnImages.length > 0) {
        btnImages.forEach(function(btn, index) {
            if (index === currentIndex) {
                btn.classList.add("active"); // CSS .active 클래스 적용
            } else {
                btn.classList.remove("active");
            }
        });
    }
}

// 화살표 클릭 핸들러
window.moveSlide = function(direction) {
    currentIndex += direction;
    
    // 순환 구조 (Loop)
    if (currentIndex >= slideData.length) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = slideData.length - 1;
    }
    
    updateDisplay();
};

// 색상 버튼 클릭 핸들러
window.changeColor = function(index) {
    if (index >= 0 && index < slideData.length) {
        currentIndex = index;
        updateDisplay();
    } else {
        console.error("Invalid Index:", index);
    }
};

// 초기화
document.addEventListener("DOMContentLoaded", function() {
    console.log("✅ HelixLE Script Loaded. Total Slides:", slideData.length);
    updateDisplay();
});

// 스크립트가 로드되자마자, 절대 경로가 적용된 배열의 첫 번째(0번) 이미지를 강제로 화면에 렌더링합니다.
changeColor(0);