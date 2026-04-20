// 1. Инициализация анимации появления элементов при скролле
const sr = ScrollReveal({
    origin: 'bottom',
    distance: '60px',
    duration: 1200,
    delay: 200,
    reset: false // Анимация проиграется только один раз
});

// Указываем, какие элементы анимировать
sr.reveal('.reveal');
sr.reveal('.stat-card', { interval: 200 });
sr.reveal('.instructor-card', { interval: 150 });
sr.reveal('.sched-item', { interval: 100 });

// 2. Эффект изменения Navbar при прокрутке
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 80) {
        nav.style.padding = '12px 5%';
        nav.style.background = 'rgba(10, 10, 10, 0.98)';
        nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
    } else {
        nav.style.padding = '20px 5%';
        nav.style.background = 'rgba(10, 10, 10, 0.8)';
        nav.style.boxShadow = 'none';
    }
});

// 3. Обработка отправки формы (имитация)
const form = document.querySelector('.booking-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = 'SENDING...';
        btn.style.opacity = '0.7';
        
        setTimeout(() => {
            alert('OSS! We will contact you shortly to book your 2 free classes.');
            btn.innerText = originalText;
            btn.style.opacity = '1';
            form.reset();
        }, 1500);
    });
}