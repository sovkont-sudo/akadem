// ===== ПЛАВНАЯ ПРОКРУТКА =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== FAQ АККОРДЕОН =====
document.querySelectorAll('.faq__question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        const isActive = item.classList.contains('active');
        
        // Закрыть все остальные
        document.querySelectorAll('.faq__item').forEach(i => i.classList.remove('active'));
        
        // Открыть текущий (если был закрыт)
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// ===== МАСКА ТЕЛЕФОНА =====
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.startsWith('8')) {
            value = '7' + value.slice(1);
        }
        if (!value.startsWith('7') && value.length > 0) {
            value = '7' + value;
        }
        
        let formatted = '';
        if (value.length > 0) formatted = '+7';
        if (value.length > 1) formatted += ' (' + value.slice(1, 4);
        if (value.length >= 5) formatted += ') ' + value.slice(4, 7);
        if (value.length >= 8) formatted += '-' + value.slice(7, 9);
        if (value.length >= 10) formatted += '-' + value.slice(9, 11);
        
        e.target.value = formatted;
    });
}

// ===== ВЫБОР ТАРИФА ИЗ КАРТОЧЕК =====
function selectTariff(tariff) {
    // Прокрутить к форме
    document.getElementById('register').scrollIntoView({ behavior: 'smooth' });
    
    // Выбрать соответствующий радио-кнопку
    setTimeout(() => {
        const radio = document.querySelector(`input[name="tariff"][value="${tariff}"]`);
        if (radio) {
            radio.checked = true;
            // Подсветить выбранную радио-кнопку
            document.querySelectorAll('.form__radio').forEach(r => {
                r.style.borderColor = '#E5E7EB';
            });
            radio.parentElement.style.borderColor = '#FF8A00';
        }
    }, 600);
}

// ===== ОБРАБОТКА ФОРМЫ =====
const form = document.getElementById('registrationForm');
if (form) {
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Валидация
        if (!data.name || !data.email || !data.phone) {
            alert('Пожалуйста, заполните все обязательные поля');
            return;
        }
        
        if (!data.agreement) {
            alert('Необходимо согласие на обработку персональных данных');
            return;
        }
        
        // Блокируем кнопку
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Обработка...';
        
        try {
            // === ИНТЕГРАЦИЯ С ПЛАТЕЖНОЙ СИСТЕМОЙ ===
            // Здесь подключается ЮKassa / Robokassa / Tilda Payments
            // Пример для ЮKassa (нужен бэкенд):
            
            /*
            const response = await fetch('/api/create-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    phone: data.phone,
                    company: data.company,
                    tariff: data.tariff,
                    amount: getTariffPrice(data.tariff)
                })
            });
            const paymentData = await response.json();
            // Перенаправление на страницу оплаты
            window.location.href = paymentData.confirmation_url;
            */
            
            // === ДЕМО-РЕЖИМ (без реального платежа) ===
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            alert(`✅ Спасибо, ${data.name}!\n\nВаша заявка принята.\nТариф: ${getTariffName(data.tariff)}\n\nМы свяжемся с вами в течение 24 часов.\n\n(Это демо-режим. Для реальной оплаты подключите платежный шлюз)`);
            form.reset();
document.querySelector('input[name="tariff"][value="vip"]').checked = true;
        } catch (error) {
            console.error('Ошибка:', error);
            alert('Произошла ошибка. Пожалуйста, попробуйте позже или свяжитесь с нами по телефону.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}

// ===== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====
function getTariffPrice(tariff) {
    const prices = {
        'standard': 25000,
        'vip': 32000
    };
    return prices[tariff] || 0;
}     
function getTariffName(tariff) {
    const names = {
        'standard': 'Стандарт — 25 000 ₽',
        'vip': 'VIP — 32 000 ₽'
    };
    return names[tariff] || 'Не выбран';
}

// ===== АНИМАЦИЯ ПРИ СКРОЛЛЕ =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.benefits__card, .audience__card, .program__module, .tariff__card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
// Плавающее меню связи
function toggleFloatingMenu() {
    const menu = document.querySelector('.floating-contact__menu');
    menu.classList.toggle('active');
}

// Закрытие меню при клике вне него
document.addEventListener('click', function(event) {
    const contact = document.querySelector('.floating-contact');
    const menu = document.querySelector('.floating-contact__menu');
    if (contact && menu && !contact.contains(event.target)) {
        menu.classList.remove('active');
    }
});