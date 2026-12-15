document.addEventListener("DOMContentLoaded", () => {
    // --- ФИЛЬТРЫ МЕНЮ ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    if(filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                const category = button.getAttribute('data-category');
                menuItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    if (category === 'all' || category === itemCategory) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // --- ПОИСК ---
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    alert(`Вы ищете: "${query}". Переходим в меню...`);
                    window.location.href = 'menu.html';
                }
            }
        });
    }

    // --- ФОРМА ОБРАТНОЙ СВЯЗИ ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            if (name && phone) {
                alert(`Спасибо, ${name}! Ваша заявка принята. Мы свяжемся с вами по номеру ${phone} в ближайшее время.`);
                contactForm.reset();
            } else {
                alert("Пожалуйста, заполните имя и телефон.");
            }
        });
    }

    // --- ФОРМА БРОНИРОВАНИЯ ---
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const name = document.getElementById('bookName').value;
            const phone = document.getElementById('bookPhone').value;
            const date = document.getElementById('bookDate').value;
            const time = document.getElementById('bookTime').value;
            const guests = document.getElementById('bookGuests').value;
            alert(`Спасибо, ${name}! Столик забронирован на ${date} в ${time} на ${guests} гостей. Мы свяжемся с вами по номеру ${phone} для подтверждения.`);
            bookingForm.reset();
        });
    }

    // --- ФОРМА ДОСТАВКИ ---
    const deliveryForm = document.getElementById('deliveryForm');
    if (deliveryForm) {
        deliveryForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const name = document.getElementById('delName').value;
            const phone = document.getElementById('delPhone').value;
            const address = document.getElementById('delAddress').value;
            alert(`Спасибо, ${name}! Ваш заказ на доставку принят. Мы позвоним по номеру ${phone} для уточнения деталей. Адрес: ${address}`);
            deliveryForm.reset();
        });
    }

    // --- ЧАТ-БОТ С ОТВЕТАМИ ---
    const chatBtn = document.getElementById('chatBtn');
    const chatWindow = document.getElementById('chatWindow');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatBody = document.getElementById('chatBody');
    const closeChat = document.getElementById('closeChat');

    function addMessage(text, sender) {
        const msg = document.createElement('div');
        msg.className = sender === 'user' ? 'user-msg' : 'bot-msg';
        msg.textContent = text;
        chatBody.appendChild(msg);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function getBotAnswer(text) {
        const lower = text.toLowerCase();
        if (lower.includes('привет') || lower.includes('здравствуй')) {
            return 'Здравствуйте! Чем я могу вам помочь?';
        }
        if (lower.includes('меню') || lower.includes('кофе') || lower.includes('напиток')) {
            return 'Переходим в меню...';
        }
        if (lower.includes('бронь') || lower.includes('столик')) {
            return 'Переходим к бронированию...';
        }
        if (lower.includes('доставк') || lower.includes('заказ')) {
            return 'Переходим к доставке...';
        }
        if (lower.includes('адрес') || lower.includes('где') || lower.includes('найти')) {
            return 'Мы находимся по адресу: г. Уфа, ул. Свердлова 51. Режим работы: пн-сб с 09:00 до 21:00.';
        }
        if (lower.includes('цен') || lower.includes('сколько') || lower.includes('стоит')) {
            return 'Цены на напитки и десерты вы можете посмотреть в разделе "Меню".';
        }
        if (lower.includes('спасибо')) {
            return 'Пожалуйста! Приходите к нам ещё! ☕';
        }
        return 'Извините, я не понял. Спросите про меню, бронь, доставку или адрес.';
    }

    function sendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;
        addMessage(text, 'user');
        chatInput.value = '';
        setTimeout(() => {
            const answer = getBotAnswer(text);
            addMessage(answer, 'bot');
            if (text.toLowerCase().includes('меню')) setTimeout(() => window.location.href = 'menu.html', 1500);
            if (text.toLowerCase().includes('бронь')) setTimeout(() => window.location.href = 'booking.html', 1500);
            if (text.toLowerCase().includes('доставк')) setTimeout(() => window.location.href = 'delivery.html', 1500);
        }, 500);
    }

    if (chatBtn && chatWindow) {
        chatBtn.addEventListener('click', () => chatWindow.classList.toggle('open'));
    }
    if (chatSend) {
        chatSend.addEventListener('click', sendMessage);
    }
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
    if (closeChat) {
        closeChat.addEventListener('click', () => chatWindow.classList.remove('open'));
    }
});

    // --- ФОРМА ОТЗЫВОВ ---
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const name = document.getElementById('reviewName').value;
            const text = document.getElementById('reviewText').value;
            
            if (name && text) {
                // Создаем новую карточку отзыва
                const container = document.getElementById('reviewsContainer');
                const newCard = document.createElement('div');
                newCard.className = 'review-card';
                newCard.innerHTML = `<p>«${text}»</p><h4>— ${name}</h4>`;
                
                // Добавляем в начало списка
                container.prepend(newCard);
                
                alert(`Спасибо, ${name}! Ваш отзыв добавлен.`);
                reviewForm.reset();
            } else {
                alert("Пожалуйста, заполните имя и отзыв.");
            }
        });
    }

        // --- КНОПКА "НАВЕРХ" ---
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.id = 'scrollTopBtn';
    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

        // --- БЫСТРЫЙ ЗАКАЗ ---
    const quickOrderForm = document.getElementById('quickOrderForm');
    if (quickOrderForm) {
        quickOrderForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const drink = document.getElementById('quickDrink').value;
            const name = document.getElementById('quickName').value;
            const phone = document.getElementById('quickPhone').value;
            if (drink && name && phone) {
                alert(`Спасибо, ${name}! Ваш заказ: ${drink}. Мы позвоним по номеру ${phone} для подтверждения.`);
                quickOrderForm.reset();
            } else {
                alert("Пожалуйста, заполните все поля.");
            }
        });
    }

        // --- СЛАЙДЕР ХИТОВ ПРОДАЖ ---
    const sliderTrack = document.getElementById('sliderTrack');
    const slideLeft = document.getElementById('slideLeft');
    const slideRight = document.getElementById('slideRight');

    if (sliderTrack && slideLeft && slideRight) {
        slideLeft.addEventListener('click', () => {
            sliderTrack.scrollBy({ left: -sliderTrack.clientWidth / 1.5, behavior: 'smooth' });
        });
        slideRight.addEventListener('click', () => {
            sliderTrack.scrollBy({ left: sliderTrack.clientWidth / 1.5, behavior: 'smooth' });
        });
    }

    function sendQuickReply(text) {
    const input = document.getElementById('chatInput');
    const sendBtn = document.getElementById('chatSend');
    if (input && sendBtn) {
        input.value = text;
        sendBtn.click();
    }
}

    // --- БУРГЕР-МЕНЮ ДЛЯ ТЕЛЕФОНОВ ---
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.querySelector('.nav');

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            burgerBtn.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
        });
    }

