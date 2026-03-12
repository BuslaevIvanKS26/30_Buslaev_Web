document.addEventListener('DOMContentLoaded', () => {
    
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const THEME_COOKIE_NAME = 'site_theme';
    const THEME_COOKIE_MAX_AGE = 365 * 24 * 60 * 60;

    const savedTheme = CookieManager.getCookie(THEME_COOKIE_NAME);
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeBtn.textContent = '☀️ Светлая тема';
    }

    themeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        
        if (body.classList.contains('dark-theme')) {
            themeBtn.textContent = '☀️ Светлая тема';
            CookieManager.setCookie(THEME_COOKIE_NAME, 'dark', {
                maxAge: THEME_COOKIE_MAX_AGE,
                path: '/',
                samesite: 'Lax'
            });
        } else {
            themeBtn.textContent = '🌙 Тёмная тема';
            CookieManager.setCookie(THEME_COOKIE_NAME, 'light', {
                maxAge: THEME_COOKIE_MAX_AGE,
                path: '/',
                samesite: 'Lax'
            });
        }
    });

    const REVIEWS_COOKIE_NAME = 'site_reviews';
    const REVIEWS_COOKIE_MAX_AGE = 30 * 24 * 60 * 60;
    
    const defaultReviews = [
        {
            name: "Полковник Пинковски",
            text: "Крапива наконец то теперь меня боится! Честно, ощущаю себя самураем.",
            date: "10.10.2025",
            image: "" 
        },
        {
            name: "Наташа Королёва",
            text: "Муж рубит крапиву 8 часов в день. Крапивы не меньше, но он счастлив! Настоящий Тарзан",
            date: "11.10.2025",
            image: ""
        },
        {
            name: "Тимур Родригес",
            text: "Использую как жезл дпсника. Никто не останавливается, но зато побывал в камере на 15 суток. Рекомендую",
            date: "12.10.2025",
            image: ""
        }
    ];

    const reviewsContainer = document.getElementById('reviews-container');
    const reviewForm = document.getElementById('review-form');
    const nameInput = document.getElementById('review-name');
    const textInput = document.getElementById('review-text');
    const imageInput = document.getElementById('review-image');
    const errorMsg = document.getElementById('form-error');

    function getReviews() {
        let reviews = CookieManager.getCookie(REVIEWS_COOKIE_NAME);
        
        if (!reviews || !Array.isArray(reviews) || reviews.length === 0) {
            reviews = defaultReviews;
            saveReviews(reviews);
        }
        
        return reviews;
    }

    function getStringSize(str) {
        return new Blob([str]).size;
    }

    function ensureCookieFits(cookieName, data, maxSize = 4000) {
        let serialized = JSON.stringify(data);
        
        if (getStringSize(serialized) < maxSize) {
            return data;
        }
        
        while (data.length > 0 && getStringSize(serialized) >= maxSize) {
            data.shift();
            serialized = JSON.stringify(data);
        }
        
        if (data.length === 0) {
            console.warn('Не удалось сохранить отзывы: данные превышают лимит cookie');
            return null;
        }
        
        console.warn(`Удалено старых отзывов. Осталось: ${data.length}`);
        return data;
    }

    function saveReviews(reviews) {
        const fittedReviews = ensureCookieFits(REVIEWS_COOKIE_NAME, reviews);
        if (!fittedReviews) {
            return false;
        }
        
        return CookieManager.setCookie(REVIEWS_COOKIE_NAME, fittedReviews, {
            maxAge: REVIEWS_COOKIE_MAX_AGE,
            path: '/',
            samesite: 'Lax'
        });
    }

    function getFormattedDate() {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        return `${day}.${month}.${year}`;
    }

    function renderReview(review) {
        const reviewDiv = document.createElement('div');
        reviewDiv.classList.add('review-card');
        
        let imageHtml = '';
        if (review.image) {
            imageHtml = `<img src="${review.image}" alt="Фото отзыва" onerror="this.style.display='none'">`;
        }

        reviewDiv.innerHTML = `
            <div>
                <span class="stars">⭐⭐⭐⭐⭐</span>
                <p>"${escapeHtml(review.text)}"</p>
                ${imageHtml}
            </div>
            <span class="author">— ${escapeHtml(review.name)}, ${review.date}</span>
        `;
        
        reviewsContainer.prepend(reviewDiv);
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    const reviews = getReviews();
    reviews.forEach(review => renderReview(review));

    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        errorMsg.style.display = 'none';
        errorMsg.textContent = '';

        const name = nameInput.value.trim();
        const text = textInput.value.trim();
        const image = imageInput.value.trim();

        if (name.length < 2) {
            showError("Имя должно быть не менее 2 символов!");
            return;
        }
        if (text.length < 5) {
            showError("Текст отзыва должен быть не менее 5 символов!");
            return;
        }
        if (image && !isValidUrl(image)) {
            showError("Пожалуйста, введите корректную ссылку на изображение!");
            return;
        }

        const newReview = {
            name: name,
            text: text,
            date: getFormattedDate(),
            image: image
        };

        const currentReviews = getReviews();
        currentReviews.push(newReview);
        
        if (saveReviews(currentReviews)) {
            renderReview(newReview);
            reviewForm.reset();
            alert("Спасибо за ваш отзыв! Он добавлен в ленту.");
        } else {
            showError("Ошибка при сохранении отзыва. Возможно, cookie переполнены.");
        }
    });

    function showError(message) {
        errorMsg.textContent = message;
        errorMsg.style.display = 'block';
        
        setTimeout(() => {
            errorMsg.style.display = 'none';
        }, 5000);
    }

    function isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;  
        }
    }
});