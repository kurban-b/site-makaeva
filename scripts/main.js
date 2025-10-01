document.addEventListener('DOMContentLoaded', function() {
    const reviewsSlider = {
        container: document.querySelector('.reviews-slider'),
        track: document.querySelector('.reviews-track'),
        cards: document.querySelectorAll('.review-card'),
        prevButton: document.querySelector('.review-nav.prev'),
        nextButton: document.querySelector('.review-nav.next'),
        currentIndex: 0,
        cardWidth: 0,
        cardsPerView: 3,
        totalSlides: 0,

        init() {
            // Определяем количество карточек на экране в зависимости от ширины
            this.updateCardsPerView();
            this.calculateDimensions();
            this.updateButtonsState();
            this.bindEvents();
            this.activateVisibleCards();

            // Инициализация первоначального состояния
            this.updateTrackPosition();
        },

        updateCardsPerView() {
            if (window.innerWidth <= 768) {
                this.cardsPerView = 1;
            } else if (window.innerWidth <= 1024) {
                this.cardsPerView = 2;
            } else {
                this.cardsPerView = 3;
            }
            this.totalSlides = Math.max(0, this.cards.length - this.cardsPerView);
        },

        calculateDimensions() {
            if (this.cards.length === 0) return;
            const card = this.cards[0];
            const cardStyle = window.getComputedStyle(card);
            const marginLeft = parseInt(cardStyle.marginLeft);
            const marginRight = parseInt(cardStyle.marginRight);
            this.cardWidth = card.offsetWidth + marginLeft + marginRight;
        },

        updateTrackPosition() {
            const offset = -this.currentIndex * this.cardWidth;
            this.track.style.transform = `translateX(${offset}px)`;
        },

        updateButtonsState() {
            this.prevButton.disabled = this.currentIndex <= 0;
            this.nextButton.disabled = this.currentIndex >= this.totalSlides;
        },

        activateVisibleCards() {
            this.cards.forEach((card, index) => {
                const isVisible = index >= this.currentIndex &&
                                index < this.currentIndex + this.cardsPerView;
                card.classList.toggle('active', isVisible);
            });
        },

        moveSlide(direction) {
            const newIndex = this.currentIndex + direction;
            if (newIndex < 0 || newIndex > this.totalSlides) return;

            this.currentIndex = newIndex;
            this.updateTrackPosition();
            this.updateButtonsState();
            this.activateVisibleCards();
        },

        bindEvents() {
            // Обработчики для кнопок
            this.prevButton.addEventListener('click', () => this.moveSlide(-1));
            this.nextButton.addEventListener('click', () => this.moveSlide(1));

            // Обработчик изменения размера окна
            let resizeTimeout;
            window.addEventListener('resize', () => {
                clearTimeout(resizeTimeout);
                resizeTimeout = setTimeout(() => {
                    this.updateCardsPerView();
                    this.calculateDimensions();
                    this.currentIndex = Math.min(this.currentIndex, this.totalSlides);
                    this.updateTrackPosition();
                    this.updateButtonsState();
                    this.activateVisibleCards();
                }, 100);
            });
        }
    };

    // Инициализация слайдера
    reviewsSlider.init();
});
