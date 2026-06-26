/* ==========================================================================
   Sony WH-CH520 Landing Page Logic
   Vanilla JavaScript (No Frameworks, No Libraries)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Мобильное меню (Hamburger Menu)
    // ==========================================================================
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        const isOpen = burgerBtn.classList.toggle('is-open');
        navMenu.classList.toggle('is-open');
        burgerBtn.setAttribute('aria-expanded', isOpen);
        
        // Блокировка прокрутки страницы
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    burgerBtn.addEventListener('click', toggleMenu);

    // Закрытие меню при клике по ссылке
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('is-open')) {
                toggleMenu();
            }
        });
    });


    // ==========================================================================
    // 2. Переключатель цветов главного экрана (Hero Color Switcher)
    // ==========================================================================
    const heroImage = document.getElementById('heroImage');
    const currentColorText = document.getElementById('currentColorText');
    const colorDots = document.querySelectorAll('.color-dot');
    const heroGlow = document.querySelector('.hero-glow');

    // Настройки фонового свечения для разных цветов наушников
    const colorGlows = {
        beige: 'radial-gradient(circle, rgba(223, 213, 198, 0.18) 0%, rgba(223, 213, 198, 0) 70%)',
        black: 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 70%)',
        blue: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0) 70%)',
        white: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 70%)'
    };

    colorDots.forEach(dot => {
        dot.addEventListener('click', () => {
            // Удаляем активный класс у всех точек
            colorDots.forEach(d => d.classList.remove('active'));
            // Добавляем активный класс текущей точке
            dot.classList.add('active');

            const colorKey = dot.getAttribute('data-color');
            const imgSrc = dot.getAttribute('data-img');
            const colorName = dot.getAttribute('data-name');

            // Плавное переключение изображения
            heroImage.style.opacity = '0';
            heroImage.style.transform = 'translateY(10px) scale(0.95)';
            
            setTimeout(() => {
                heroImage.src = imgSrc;
                heroImage.alt = `Sony WH-CH520 ${colorName}`;
                currentColorText.textContent = colorName;
                
                // Настраиваем фоновое свечение
                if (heroGlow) {
                    heroGlow.style.background = colorGlows[colorKey];
                }

                heroImage.style.opacity = '1';
                heroImage.style.transform = '';
            }, 250);
        });
    });


    // ==========================================================================
    // 3. Слайдер цветов (Colour Collection Slider - Block 3)
    // ==========================================================================
    const sliderContainer = document.getElementById('sliderContainer');
    const colorCards = document.querySelectorAll('.color-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const sliderDots = document.querySelectorAll('.slider-dot');
    
    let activeIndex = 0;

    // Функция обновления состояния активного слайда
    const updateActiveSlide = (index) => {
        activeIndex = index;

        // Обновляем карточки
        colorCards.forEach((card, idx) => {
            if (idx === index) {
                card.classList.add('active');
                // Подсвечивание на десктопе
                if (window.innerWidth >= 768) {
                    card.style.transform = 'scale(1.05)';
                    card.style.boxShadow = '0 15px 35px rgba(0,0,0,0.6)';
                    card.style.borderColor = 'var(--accent-red)';
                    card.style.backgroundColor = '#2a2a2a';
                }
            } else {
                card.classList.remove('active');
                // Сброс стилей
                if (window.innerWidth >= 768) {
                    card.style.transform = '';
                    card.style.boxShadow = '';
                    card.style.borderColor = '';
                    card.style.backgroundColor = '';
                }
            }
        });

        // Обновляем точки-индикаторы
        sliderDots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === index);
        });

        // Скролл к нужному слайду на мобильных
        if (window.innerWidth < 768) {
            const card = colorCards[index];
            const offsetLeft = card.offsetLeft - sliderContainer.offsetLeft;
            sliderContainer.scrollTo({
                left: offsetLeft,
                behavior: 'smooth'
            });
        }
    };

    // Клики по точкам слайдера
    sliderDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-slide'));
            updateActiveSlide(index);
        });
    });

    // Навигация стрелками
    prevBtn.addEventListener('click', () => {
        let index = activeIndex - 1;
        if (index < 0) index = colorCards.length - 1;
        updateActiveSlide(index);
    });

    nextBtn.addEventListener('click', () => {
        let index = (activeIndex + 1) % colorCards.length;
        updateActiveSlide(index);
    });

    // Синхронизация скролла на мобильных (определение привязанного слайда)
    let isScrolling;
    sliderContainer.addEventListener('scroll', () => {
        window.clearTimeout(isScrolling);
        isScrolling = setTimeout(() => {
            if (window.innerWidth < 768) {
                const scrollLeft = sliderContainer.scrollLeft;
                const containerWidth = sliderContainer.clientWidth;
                
                let bestMatch = 0;
                let minDiff = Infinity;
                
                colorCards.forEach((card, idx) => {
                    const cardCenter = card.offsetLeft + card.clientWidth / 2;
                    const containerCenter = scrollLeft + containerWidth / 2;
                    const diff = Math.abs(cardCenter - containerCenter);
                    
                    if (diff < minDiff) {
                        minDiff = diff;
                        bestMatch = idx;
                    }
                });

                if (bestMatch !== activeIndex) {
                    activeIndex = bestMatch;
                    sliderDots.forEach((dot, idx) => {
                        dot.classList.toggle('active', idx === bestMatch);
                    });
                    colorCards.forEach((card, idx) => {
                        card.classList.toggle('active', idx === bestMatch);
                    });
                }
            }
        }, 100);
    });

    // Сброс стилей при ресайзе
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            colorCards.forEach((card) => {
                card.style.transform = '';
                card.style.boxShadow = '';
                card.style.borderColor = '';
                card.style.backgroundColor = '';
            });
        } else {
            updateActiveSlide(activeIndex);
        }
    });


    // ==========================================================================
    // 4. Подсветка активных пунктов меню при прокрутке (IntersectionObserver)
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));


    // ==========================================================================
    // 5. Форма подписки на рассылку новостей (Newsletter Form)
    // ==========================================================================
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterMsg = document.getElementById('newsletterMsg');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('.newsletter-input');
            const email = input.value.trim();

            if (email) {
                newsletterMsg.textContent = 'Подписка оформляется...';
                newsletterMsg.className = 'newsletter-msg';

                setTimeout(() => {
                    newsletterMsg.textContent = 'Успешно! Скидка 10% отправлена на ваш email.';
                    newsletterMsg.className = 'newsletter-msg success';
                    input.value = '';
                    
                    setTimeout(() => {
                        newsletterMsg.textContent = '';
                        newsletterMsg.className = 'newsletter-msg';
                    }, 5000);
                }, 1000);
            }
        });
    }

    // ==========================================================================
    // 6. Кнопки КУПИТЬ (Buy Now Action Alerts)
    // ==========================================================================
    const buyButtons = document.querySelectorAll('.buy-now-action');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const card = btn.closest('.product-card');
            const color = card ? card.querySelector('.prod-color-name').textContent : 'Выбранный цвет';
            alert(`Товар добавлен в корзину: Sony WH-CH520 (${color}). Цена: $59.99`);
        });
    });

});