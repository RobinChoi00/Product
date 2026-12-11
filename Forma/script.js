/* Forma Product Page Script */

var baseURL = "https://RobinChoi00.github.io/Product/Forma/";

var slideData = [
    {
        chair: "https://cdn.shopify.com/s/files/1/0086/1297/0558/files/5.forma_colors_all.png",
        name: "All"
    },
    {
        chair: "https://cdn.shopify.com/s/files/1/0086/1297/0558/files/3.forma_color_black.png",
        name: "Black"
    },
    {
        chair: "https://cdn.shopify.com/s/files/1/0086/1297/0558/files/4.forma_color_brown.png",
        name: "Brown"
    },
    {
        chair: "https://cdn.shopify.com/s/files/1/0086/1297/0558/files/2.forma_color_taupe.png",
        name: "Taupe"
    }
];

var currentIndex = 0;

function updateDisplay() {
    var imgEl = document.getElementById("current-chair");
    var btnImages = document.querySelectorAll(".forma-swatch");

    if (imgEl && slideData[currentIndex]) {
        imgEl.style.opacity = 0;

        setTimeout(function() {
            imgEl.src = slideData[currentIndex].chair;
            imgEl.style.opacity = 1;
        }, 150);
    }

    if (btnImages.length > 0) {
        btnImages.forEach(function(btn, index) {
            if (index === currentIndex) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });
    }
}

window.moveSlide = function(direction) {
    currentIndex += direction;

    if (currentIndex >= slideData.length) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = slideData.length - 1;
    }

    updateDisplay();
};

window.changeColor = function(index) {
    if (index >= 0 && index < slideData.length) {
        currentIndex = index;
        updateDisplay();
    }
};

document.addEventListener("DOMContentLoaded", function() {
    updateDisplay();
});
