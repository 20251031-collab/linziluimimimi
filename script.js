// 等待 DOM 載入完成
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 首頁圖片輪播功能 ---
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 3000); // 每 3 秒切換一次
    }

    // --- 首頁彈出視窗功能 ---
    const modal = document.getElementById('news-modal');
    const btn = document.getElementById('popup-btn');
    const span = document.querySelector('.close-btn');

    if (btn && modal && span) {
        // 點擊按鈕打開視窗
        btn.onclick = function() {
            modal.style.display = "block";
        }

        // 點擊 X 關閉視窗
        span.onclick = function() {
            modal.style.display = "none";
        }

        // 點擊視窗外部關閉視窗
        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }
});

// --- 通用彈出提示功能 (供產品頁與聯絡頁使用) ---
function showAlert(message) {
    alert(message);
}