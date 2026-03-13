// Hozirgi tilni olish (localStorage dan yoki default uz)
let currentLang = localStorage.getItem('language') || 'uz';

// Tilni o'zgartirish funksiyasi
function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    // Barcha data-i18n attribute ga ega elementlarni yangilash
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            // Input va placeholder lar uchun
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                if (element.placeholder) {
                    element.placeholder = translations[lang][key];
                }
            } 
            // Select optionlar alohida ishlanadi
            else if (element.tagName === 'SELECT') {
                // Select uchun maxsus ishlov beriladi
            }
            // Oddiy matnli elementlar
            else {
                element.innerHTML = translations[lang][key];
            }
        }
    });
    
    // Select optionlarni yangilash
    document.querySelectorAll('select').forEach(select => {
        // Agar select da data-i18n-options bo'lsa
        if (select.hasAttribute('data-i18n-options')) {
            const optionKeys = select.getAttribute('data-i18n-options').split(',');
            Array.from(select.options).forEach((option, index) => {
                if (index > 0 && optionKeys[index - 1]) {
                    option.text = translations[lang][optionKeys[index - 1]];
                } else if (index === 0 && option.hasAttribute('data-i18n')) {
                    option.text = translations[lang][option.getAttribute('data-i18n')];
                }
            });
        } else {
            // Agar select da data-i18n-options bo'lmasa, har bir optionni tekshirish
            Array.from(select.options).forEach(option => {
                if (option.hasAttribute('data-i18n')) {
                    option.text = translations[lang][option.getAttribute('data-i18n')];
                }
            });
        }
    });
    
    // Active til tugmasini belgilash
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Tilni o'rnatish
document.addEventListener('DOMContentLoaded', () => {
    changeLanguage(currentLang);
});