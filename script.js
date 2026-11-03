// ==========================================
// 1. نظام الترجمة واللغات السبع (i18n)
// ==========================================
const translations = {
    fa: {
        title: "راهکارهای فناوری",
        security: "امنیت پیشرفته",
        security_desc: "حفاظت کامل از داده‌ها و زیرساخت‌های شما",
        speed: "سرعت بالا",
        speed_desc: "اجرای سریع و دقیق پروژه‌ها",
        solutions: "راهکارهای کامل",
        solutions_desc: "از شبکه تا نرم‌افزار، همه در یک مجموعه",
        about: "درباره ما",
        about_desc: "ما یک تیم تخصصی در حوزه فناوری هستیم که با ارائه راهکارهای مدرن، به رشد و تحول دیجیتال کسب‌وکارها کمک می‌کنیم.",
        services: "خدمات ما",
        net: "شبکه و زیرساخت",
        server: "سرور و هاستینگ",
        support: "پشتیبانی فنی",
        web: "طراحی وب‌سایت",
        view_all: "مشاهده کامل خدمات",
        ready: "آماده شروع هستید؟",
        contact: "با ما در ارتباط باشید و پروژه خود را آغاز کنید",
        start: "شروع همکاری",
        cloudbell_desc: "بخش یا فرع کلودبيل برو ضمن منصتنا"
    },
    en: {
        title: "Technology Solutions",
        security: "Advanced Security",
        security_desc: "Complete protection for your data and infrastructure",
        speed: "High Speed",
        speed_desc: "Fast and precise project execution",
        solutions: "Complete Solutions",
        solutions_desc: "From network to software, all in one package",
        about: "About Us",
        about_desc: "We are a specialized technology team helping businesses grow through modern digital transformation.",
        services: "Our Services",
        net: "Network & Infrastructure",
        server: "Server & Hosting",
        support: "Technical Support",
        web: "Web Design",
        view_all: "View All Services",
        ready: "Ready to Start?",
        contact: "Get in touch with us and start your project",
        start: "Start Cooperation",
        cloudbell_desc: "Cloudbell Pro section/branch within our platform"
    },
    ar: {
        title: "الحلول التكنولوجية",
        security: "أمان متقدم",
        security_desc: "حماية كاملة لبياناتك وبنيتك التحتية",
        speed: "سرعة عالية",
        speed_desc: "تنفيذ سريع ودقيق للمشاريع",
        solutions: "حلول متكاملة",
        solutions_desc: "من الشبكات إلى البرمجيات، كل ذلك في مكان واحد",
        about: "من نحن",
        about_desc: "نحن فريق تقني متخصص نساعد الشركات على النمو والتحول الرقمي من خلال الحلول الحديثة.",
        services: "خدماتنا",
        net: "الشبكات والبنية التحتية",
        server: "السيرفرات والاستضافة",
        support: "الدعم الفني",
        web: "تصميم المواقع",
        view_all: "عرض جميع الخدمات",
        ready: "هل أنت مستعد للبدء؟",
        contact: "تواصل معنا وابدأ مشروعك الآن",
        start: "ابدأ التعاون",
        cloudbell_desc: "قسم / فرع كلودبيل برو ضمن منصتنا"
    },
    zh: {
        title: "技术解决方案",
        security: "高级安全",
        security_desc: "为您的数据和基础设施提供全面保护",
        speed: "高速",
        speed_desc: "快速且精准的项目执行",
        solutions: "完整方案",
        solutions_desc: "从网络到软件，一应俱全",
        about: "关于我们",
        about_desc: "我们是一支专业的科技团队，通过现代数字化转型助力企业成长。",
        services: "我们的服务",
        net: "网络与基础设施",
        server: "服务器与托管",
        support: "技术支持",
        web: "网页设计",
        view_all: "查看所有服务",
        ready: "准备好开始了吗？",
        contact: "与我们联系并开启您的项目",
        start: "开始合作",
        cloudbell_desc: "我们平台内的 Cloudbell Pro 分支/部门"
    },
    ku: {
        title: "چارەسەرە تەکنۆلۆژییەکان",
        security: "ئاسایشی پێشکەوتوو",
        security_desc: "پاراستنی تەواوی داتا و ژێرخانی ئێوە",
        speed: "خێرایی بەرز",
        speed_desc: "جێبەجێکردنی خێرا و وردی پڕۆژەکان",
        solutions: "چارەسەری تەواو",
        solutions_desc: "لە تۆڕەوە تا نەرمامێر، هەمووی لە یەک پاکەتدا",
        about: "دەربارەی ئێمە",
        about_desc: "ئێمە تیمی پسپۆڕی تەکنۆلۆژیین کە یارمەتی گەشەی کارەکان دەدەین بە گۆڕانکاری دیجیتاڵی.",
        services: "خزمەتگوزارییەکانمان",
        net: "تۆڕ و ژێرخان",
        server: "سێرڤەر و هۆستینگ",
        support: "پشتیوانی تەکنیکی",
        web: "دیزاینی وێب",
        view_all: "بینینی سەرجەم خزمەتگوزارییەکان",
        ready: "ئامادەن بۆ دەستپێکردن؟",
        contact: "پەیوەندیمان پێوە بکەن و پڕۆژەکەتان دەست پێبکەن",
        start: "دەستپێکردنی هاوکاری",
        cloudbell_desc: "بەشی کلۆدبێڵ پرۆ لە ناو پلاتفۆرمەکەماندا"
    },
    tr: {
        title: "Teknoloji Çözümleri",
        security: "Gelişmiş Güvenlik",
        security_desc: "Verileriniz ve altyapınız için tam koruma",
        speed: "Yüksek Hız",
        speed_desc: "Hızlı ve hassas proje yürütme",
        solutions: "Komple Çözümler",
        solutions_desc: "Ağdan yazılıma hepsi bir arada",
        about: "Hakkımızda",
        about_desc: "İşletmelerin dijital dönüşümle büyümesine yardımcı olan uzman bir teknoloji ekibiyiz.",
        services: "Hizmetlerimiz",
        net: "Ağ ve Altyapı",
        server: "Sunucu ve Barındırma",
        support: "Teknik Destek",
        web: "Web Tasarım",
        view_all: "Tüm Hizmetleri Gör",
        ready: "Başlamaya Hazır Mısınız?",
        contact: "Bizimle iletişime geçin ve projenizi başlatın",
        start: "İş Birliğine Başla",
        cloudbell_desc: "Platformumuz içindeki Cloudbell Pro bölümü"
    },
    ru: {
        title: "Технологические решения",
        security: "Продвинутая безопасность",
        security_desc: "Полная защита ваших данных и инфраструктуры",
        speed: "Высокая скорость",
        speed_desc: "Быстрое и точное выполнение проектов",
        solutions: "Комплексные решения",
        solutions_desc: "От сети до программного обеспечения — всё в одном",
        about: "О нас",
        about_desc: "Мы — специализированная технологическая команда, помогающая бизнесу расти через цифровую трансформацию.",
        services: "Наши услуги",
        net: "Сети и инфраструктура",
        server: "Серверы и хостинг",
        support: "Техническая поддержка",
        web: "Веб-дизайн",
        view_all: "Посмотреть все услуги",
        ready: "Готовы начать?",
        contact: "Свяжитесь с нами и начните свой проект",
        start: "Начать сотрудничество",
        cloudbell_desc: "Раздел Cloudbell Pro в нашей платформе"
    }
};

function changeLanguage(lang) {
    const t = translations[lang];
    if (!t) return;

    if (lang === 'ar' || lang === 'fa' || lang === 'ku') {
        document.documentElement.setAttribute('dir', 'rtl');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
    }
    
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('selected_lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            el.textContent = t[key];
        }
    });
}

window.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('selected_lang') || 'fa';
    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
        langSelect.value = savedLang;
    }
    changeLanguage(savedLang);
});


// ==========================================
// 2. دالة إرسال الطلبات الأصلية الخاصة بك (بدون أي تغيير)
// ==========================================
async function submitRequest(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const status = document.getElementById("formStatus");
    const button = form.querySelector("button[type=submit]");
    
    const body = {
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        service: document.getElementById("service").value,
        message: document.getElementById("message").value.trim()
    };
    
    status.className = "form-status";
    status.textContent = "در حال ثبت درخواست…";
    button.disabled = true;
    
    try {
        const r = await fetch("/api/request", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || "ثبت درخواست ناموفق بود");
        
        form.reset();
        status.className = "form-status success";
        status.textContent = "درخواست با موفقیت ثبت شد. تیم مدیریت آن را دریافت کرد.";
    } catch (err) {
        status.className = "form-status error";
        status.textContent = err.message;
    } finally {
        button.disabled = false;
    }
}
