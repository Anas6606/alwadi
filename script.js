
// ============================
// AL WADI - JAVASCRIPT
// ============================


// 1. قائمة الهاتف

// Mobile Navigation

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.setAttribute(
        "aria-label",
        isOpen ? "إغلاق القائمة" : "فتح القائمة"
    );

    menuBtn.textContent = isOpen ? "✕" : "☰";

});

// Close menu when clicking a link

navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.setAttribute("aria-label", "فتح القائمة");

        menuBtn.textContent = "☰";

    });

});

// إغلاق القائمة عند اختيار رابط

navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// 2. تغيير المظهر

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

});


// 3. رسالة الترحيب

console.log("Welcome to AL WADI!");


// 4. حركة ظهور العناصر

const sections = document.querySelectorAll("section");

sections.forEach(function (section) {

    section.classList.add("reveal");

});

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

sections.forEach(function (section) {

    observer.observe(section);

});

// =========================
// INTERACTIVE SKILLS
// =========================

const skillsData = {

    html: {
        title: "HTML",
        description:
            "لغة بناء صفحات الويب. أتعلم استخدامها لإنشاء الهياكل وتنظيم المحتوى والعناصر."
    },

    css: {
        title: "CSS",
        description:
            "لغة تنسيق صفحات الويب. أتعلم استخدامها لبناء التصاميم المتجاوبة والألوان والحركات."
    },

    javascript: {
        title: "JavaScript",
        description:
            "لغة برمجة الويب التفاعلية. أتعلم استخدامها لإضافة الوظائف والتفاعلات إلى المواقع."
    },

    python: {
        title: "Python",
        description:
            "لغة برمجة متعددة الاستخدامات. أتعلم استخدامها في التطبيقات والأتمتة وتطوير البرمجيات."
    },

    linux: {
        title: "Linux",
        description:
            "نظام تشغيل وبيئة عمل تقنية. أتعلم التعامل مع الطرفية وإدارة الأنظمة والأدوات."
    }

};


// اختيار عناصر الصفحة

const skillCards =
    document.querySelectorAll(".skill-card");

const skillTitle =
    document.getElementById("skill-title");

const skillDescription =
    document.getElementById("skill-description");


// عند الضغط على مهارة

skillCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const selectedSkill =
            card.dataset.skill;

        const skill =
            skillsData[selectedSkill];

        if (!skill) return;

        // تحديث المعلومات

        skillTitle.textContent = skill.title;

        skillDescription.textContent =
            skill.description;

        // تحديث البطاقة النشطة

        skillCards.forEach(function(item) {

            item.classList.remove("active");

            item.setAttribute(
                "aria-pressed",
                "false"
            );

        });

        card.classList.add("active");

        card.setAttribute(
            "aria-pressed",
            "true"
        );

    });

});

// =========================
// PROJECTS INTERACTION
// =========================

const projectData = {

    wadi: {
        title: "AL WADI",
        description:
            "موقع شخصي لعرض المعلومات والمهارات والمشاريع. تم بناؤه باستخدام HTML وCSS وJavaScript.",
        tech: "HTML • CSS • JavaScript"
    },

    blaze: {
        title: "Blaze Burger",
        description:
            "مشروع تطبيق ويب لإدارة المنتجات والطلبات باستخدام Python وFlask وSQLite.",
        tech: "Python • Flask • SQLite"
    },

    python: {
        title: "Python Projects",
        description:
            "مجموعة تجارب برمجية لتعلم Python وتطبيق المفاهيم البرمجية عملياً.",
        tech: "Python"
    }

};


// تصفية المشاريع

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(".project-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const filter = button.dataset.filter;

        filterButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        projectCards.forEach(function(card) {

            const category = card.dataset.category;

            const visible =
                filter === "all" || category === filter;

            card.classList.toggle("hidden", !visible);

        });

    });

});


// نافذة تفاصيل المشروع

const projectModal =
    document.getElementById("project-modal");

const modalTitle =
    document.getElementById("modal-title");

const modalDescription =
    document.getElementById("modal-description");

const modalTech =
    document.getElementById("modal-tech");

const closeModal =
    document.getElementById("close-modal");


document.querySelectorAll(".project-details")
.forEach(function(button) {

    button.addEventListener("click", function() {

        const project =
            projectData[button.dataset.project];

        if (!project) return;

        modalTitle.textContent = project.title;

        modalDescription.textContent =
            project.description;

        modalTech.textContent = project.tech;

        projectModal.classList.add("open");

        projectModal.setAttribute("aria-hidden", "false");

    });

});


// إغلاق النافذة

function hideProjectModal() {

    projectModal.classList.remove("open");

    projectModal.setAttribute("aria-hidden", "true");

}

closeModal.addEventListener("click", hideProjectModal);


// إغلاق عند الضغط خارج النافذة

projectModal.addEventListener("click", function(event) {

    if (event.target === projectModal) {
        hideProjectModal();
    }

});


// إغلاق باستخدام Escape

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        hideProjectModal();
    }

});

// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contact-form");
const contactFeedback = document.getElementById("contact-feedback");

if (contactForm && contactFeedback) {

    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const visitorName =
            document.getElementById("contact-name").value.trim();

        contactFeedback.textContent =
            `تم التحقق من بيانات الرسالة بنجاح، ${visitorName}.`;

        contactFeedback.style.color = "#20c997";
    });

}

