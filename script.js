// 確保 HTML 元素都載入完成後，才開始執行 JS
document.addEventListener('DOMContentLoaded', () => {
    // 1. 頂端提示列關閉
    const topNotice = document.querySelector('.top-notice');
    const topClose = document.querySelector('.top-close');
    if (topNotice && topClose) {
        topClose.addEventListener('click', () => {
            topNotice.style.display = 'none';
        });
    }

    // 2. Hero 輪播（純 JS，自動輪播 + 37 顆點依序切換）
    const slides = Array.from(document.querySelectorAll('.hero-slide'));
    const dots = Array.from(document.querySelectorAll('.hero-dot'));
    const prevBtn = document.querySelector('.hero-prev');
    const nextBtn = document.querySelector('.hero-next');
    let currentDotIndex = 0; // 0 ~ dots.length - 1
    let timerId;

    function setActiveByDot(dotIndex) {
        if (!dots.length || !slides.length) return;

        const normalizedDotIndex = ((dotIndex % dots.length) + dots.length) % dots.length;
        const slideIndex = normalizedDotIndex % slides.length; // 只有 3 張圖循環

        slides.forEach((slide, i) => {
            slide.classList.toggle('is-active', i === slideIndex);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('is-active', i === normalizedDotIndex);
        });

        currentDotIndex = normalizedDotIndex;
    }

    function nextSlide() {
        setActiveByDot(currentDotIndex + 1);
    }

    function prevSlide() {
        setActiveByDot(currentDotIndex - 1);
    }

    function startAutoPlay() {
        stopAutoPlay();
        timerId = setInterval(nextSlide, 4000);
    }

    function stopAutoPlay() {
        if (timerId) {
            clearInterval(timerId);
            timerId = null;
        }
    }

    if (slides.length && dots.length) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                setActiveByDot(index);
                startAutoPlay();
            });
        });

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                startAutoPlay();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                startAutoPlay();
            });
        }

        // 初始化第一張與第一顆點
        setActiveByDot(0);
        startAutoPlay();
    }

    // 3. 節目資訊 tab 切換（近期演出 / 最新開賣）
    const tabs = Array.from(document.querySelectorAll('.event-tab'));
    const eventCards = Array.from(document.querySelectorAll('.event-card'));

    function filterEvents(type) {
        eventCards.forEach(card => {
            const cardType = card.getAttribute('data-type');
            card.style.display = !type || cardType === type ? '' : 'none';
        });
    }

    if (tabs.length) {
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const filter = tab.getAttribute('data-filter');
                tabs.forEach(t => t.classList.remove('is-active'));
                tab.classList.add('is-active');
                filterEvents(filter === 'near' ? 'near' : 'new');
            });
        });

        // 預設顯示近期演出
        filterEvents('near');
    }

    // 4. 會員登入按鈕提示
    const loginBtn = document.querySelector('.btn-login');
    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('此為前端版面練習，未串接實際登入系統。');
        });
    }

    // 5. 手機版側邊選單開關
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavClose = document.querySelector('.mobile-nav-close');
    const navBackdrop = document.querySelector('.nav-backdrop');

    function openMobileNav() {
        if (!mobileNav || !navBackdrop) return;
        mobileNav.classList.add('is-open');
        mobileNav.removeAttribute('aria-hidden');
        navBackdrop.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    function closeMobileNav() {
        if (!mobileNav || !navBackdrop) return;
        mobileNav.classList.remove('is-open');
        mobileNav.setAttribute('aria-hidden', 'true');
        navBackdrop.hidden = true;
        document.body.style.overflow = '';
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            if (mobileNav && mobileNav.classList.contains('is-open')) {
                closeMobileNav();
            } else {
                openMobileNav();
            }
        });
    }

    if (mobileNavClose) {
        mobileNavClose.addEventListener('click', () => {
            closeMobileNav();
        });
    }

    if (navBackdrop) {
        navBackdrop.addEventListener('click', () => {
            closeMobileNav();
        });
    }

    // 6. 搜尋建議（靜態示意）
    const searchInput = document.querySelector('.search-form input[type="text"]');
    const suggestionsBox = document.querySelector('.search-suggestions');

    const sampleSuggestions = [
        '演唱會',
        '音樂劇',
        '親子節目',
        '體育賽事',
        '展覽活動'
    ];

    function renderSuggestions(keyword) {
        if (!suggestionsBox) return;
        const trimmed = (keyword || '').trim();
        const matched = trimmed
            ? sampleSuggestions.filter(text => text.includes(trimmed))
            : sampleSuggestions;

        if (!matched.length) {
            suggestionsBox.hidden = true;
            suggestionsBox.innerHTML = '';
            return;
        }

        const items = matched
            .map(text => `<li data-value="${text}">${text}</li>`)
            .join('');
        suggestionsBox.innerHTML = `<ul>${items}</ul>`;
        suggestionsBox.hidden = false;

        suggestionsBox.querySelectorAll('li').forEach(li => {
            li.addEventListener('click', () => {
                if (searchInput) {
                    searchInput.value = li.getAttribute('data-value') || '';
                    searchInput.focus();
                }
                suggestionsBox.hidden = true;
            });
        });
    }

    if (searchInput && suggestionsBox) {
        searchInput.addEventListener('input', () => {
            renderSuggestions(searchInput.value);
        });

        searchInput.addEventListener('focus', () => {
            renderSuggestions(searchInput.value);
        });

        document.addEventListener('click', (e) => {
            if (!suggestionsBox.contains(e.target) && e.target !== searchInput) {
                suggestionsBox.hidden = true;
            }
        });
    }

    // 7. 回到頂端按鈕
    const backToTopBtn = document.querySelector('.back-to-top');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY || document.documentElement.scrollTop;
            backToTopBtn.hidden = scrolled < 200;
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});