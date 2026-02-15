// انتظار تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // إنشاء الجسيمات المتحركة
    createParticles();
    
    // تحديث الوقت الحالي
    updateCurrentTime();
    setInterval(updateCurrentTime, 60000);
    
    // إضافة تأثيرات التفاعل
    addInteractiveEffects();
});

// إنشاء جسيمات متحركة في الخلفية
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // موقع عشوائي
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // حجم عشوائي
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // تأخير عشوائي للحركة
        particle.style.animationDelay = Math.random() * 10 + 's';
        
        // مدة حركة عشوائية
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// تحديث الوقت الحالي
function updateCurrentTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const dayNames = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    // const currentDay = dayNames[now.getDay()];
    
    // إضافة مؤشر اليوم الحالي
    highlightCurrentDay(currentDay);
    
    // التحقق من موعد النوم أو الاستيقاظ
    checkSleepTime(hours, minutes);
}

// تمييز اليوم الحالي
function highlightCurrentDay(currentDay) {
    const dayCards = document.querySelectorAll('.day-card');
    
    dayCards.forEach(card => {
        const dayName = card.querySelector('.day-name')?.textContent;
        if (dayName === currentDay) {
            card.style.border = '2px solid #646cff';
            card.style.boxShadow = '0 0 30px rgba(100, 108, 255, 0.5)';
            card.style.transform = 'scale(1.02)';
            
            // إضافة نبض خفيف
            card.style.animation = 'badgePulse 2s infinite';
        }
    });
}

// التحقق من موعد النوم والاستيقاظ
function checkSleepTime(hours, minutes) {
    const sleepCard = document.querySelector('.sleep-card:first-child');
    const wakeCard = document.querySelector('.sleep-card:last-child');
    
    // وقت النوم (11:00 مساءً أو 11:30 مساءً)
    if ((hours === 23 && minutes >= 0) || (hours === 23 && minutes <= 30)) {
        sleepCard.style.animation = 'badgePulse 1s infinite';
        sleepCard.style.boxShadow = '0 0 30px #646cff';
        showNotification('🛌 حان وقت النوم! تصبح على خير');
    }
    
    // وقت الاستيقاظ (6:00 صباحاً أو 5:30 صباحاً)
    if ((hours === 5 && minutes >= 30) || (hours === 6 && minutes === 0)) {
        wakeCard.style.animation = 'badgePulse 1s infinite';
        wakeCard.style.boxShadow = '0 0 30px #ff6b6b';
        showNotification('☀️ صباح الخير! حان وقت الاستيقاظ');
    }
}

// عرض إشعار مؤقت
function showNotification(message) {
    // التحقق من وجود إشعار سابق
    const oldNotification = document.querySelector('.time-notification');
    if (oldNotification) {
        oldNotification.remove();
    }
    
    // إنشاء إشعار جديد
    const notification = document.createElement('div');
    notification.className = 'time-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #646cff, #2428b3);
        color: white;
        padding: 15px 30px;
        border-radius: 50px;
        font-size: 1.1em;
        z-index: 1000;
        box-shadow: 0 5px 25px rgba(100, 108, 255, 0.5);
        animation: slideDown 0.5s ease-out;
        direction: rtl;
    `;
    
    document.body.appendChild(notification);
    
    // إخفاء الإشعار بعد 5 ثواني
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    }, 5000);
}

// إضافة تأثيرات تفاعلية
function addInteractiveEffects() {
    // تأثير تحريك البطاقات مع مؤشر الفأرة
    document.querySelectorAll('.day-card, .sleep-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
    
    // تأثير النقر على البطاقات
    document.querySelectorAll('.day-card').forEach(card => {
        card.addEventListener('click', () => {
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
            }, 200);
        });
    });
}

// إضافة CSS للأنيميشنات الإضافية
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translate(-50%, -100%);
        }
        to {
            opacity: 1;
            transform: translate(-50%, 0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translate(-50%, 0);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -100%);
        }
    }
`;
document.head.appendChild(style);

// إضافة تأثير الكتابة لبعض النصوص
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// تشغيل تأثير الكتابة على الهيدر
const headerTitle = document.querySelector('.glow-text');
if (headerTitle) {
    const originalText = headerTitle.textContent;
    typeWriter(headerTitle, originalText, 50);
}

// إضافة مؤشرات للدروس المتغيرة
const variableLessons = document.querySelectorAll('.variable-time');
variableLessons.forEach(lesson => {
    setInterval(() => {
        const times = ['⏰ وقت متغير', '📅 يتم التحديث', '🔔 قريباً'];
        const currentText = lesson.textContent;
        let nextIndex = (times.indexOf(currentText) + 1) % times.length;
        if (nextIndex === -1) nextIndex = 0;
        lesson.textContent = times[nextIndex];
    }, 3000);
});

// إضافة تأثير للدروس المحتملة في المستقبل
const futureLessons = document.querySelectorAll('.future-possible');
futureLessons.forEach(lesson => {
    setInterval(() => {
        lesson.style.opacity = lesson.style.opacity === '0.3' ? '1' : '0.3';
    }, 1000);
});

// حفظ تفضيلات المستخدم في localStorage
function saveUserPreferences() {
    const preferences = {
        darkMode: true,
        lastVisit: new Date().toISOString()
    };
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
}

// تحميل تفضيلات المستخدم
function loadUserPreferences() {
    const saved = localStorage.getItem('userPreferences');
    if (saved) {
        const preferences = JSON.parse(saved);
        console.log('آخر زيارة:', new Date(preferences.lastVisit).toLocaleDateString('ar-EG'));
    }
}

// تشغيل عند بدء التشغيل
saveUserPreferences();
loadUserPreferences();

// إضافة رسالة ترحيب
window.addEventListener('load', () => {
    setTimeout(() => {
        showNotification('👋 مرحباً بك بالموقع الخاص بجدول مواعيد عادل الشوفي');
    }, 1000);
});