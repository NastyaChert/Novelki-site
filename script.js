"use strict";

document.addEventListener("DOMContentLoaded", function () {
    // =========================================================
    // 1. Автоматическая подсветка активной страницы в меню
    // =========================================================
    const pathParts = window.location.pathname.split("/");
    const currentFile = pathParts[pathParts.length - 1] || "index.html";
    const navLinks = document.querySelectorAll(".nav-menu a");

    navLinks.forEach(function (link) {
        link.classList.remove("active");
        const href = link.getAttribute("href");
        if (!href) return;
        const linkFile = href.split("/").pop();
        if (linkFile === currentFile) {
            link.classList.add("active");
        }
    });

    // =========================================================
    // 2. Открытие и закрытие бокового меню настроек
    // =========================================================
    const settingsWrapper = document.getElementById("side-settings-wrapper");
    const settingsTabBtn = document.getElementById("settings-tab-btn");

    if (settingsWrapper && settingsTabBtn) {
        settingsTabBtn.addEventListener("click", function () {
            settingsWrapper.classList.toggle("open");
        });
    }

    // =========================================================
    // 3. Кастомизация: Тема, Акцент, Размер шрифта, Сердечки
    // =========================================================
    const themeToggleBtn = document.getElementById("theme-toggle");
    const accentSelect = document.getElementById("accent-select");
    const fontSizeToggleBtn = document.getElementById("font-size-toggle");
    const btnDrawTrail = document.getElementById("btn-draw-trail");
    const heartSymbolSelect = document.getElementById("heart-symbol-select");
    const resetSettingsBtn = document.getElementById("reset-settings-btn");

    let isDrawing = localStorage.getItem("vn-heart-trail") === "on";
    let heartSymbol = localStorage.getItem("vn-heart-symbol") || "🖤";

    // Применение сохранённой темы
    if (localStorage.getItem("vn-site-theme") === "dark") {
        document.body.classList.add("dark-theme");
        if (themeToggleBtn) themeToggleBtn.textContent = "☀️ Светлая тема";
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark-theme");
            const isDark = document.body.classList.contains("dark-theme");
            localStorage.setItem("vn-site-theme", isDark ? "dark" : "light");
            themeToggleBtn.textContent = isDark ? "☀️ Светлая тема" : "🌙 Тёмная тема";
        });
    }

    // Применение сохранённого цветового акцента
    const savedAccent = localStorage.getItem("vn-site-accent") || "indigo";
    document.body.setAttribute("data-accent", savedAccent);
    if (accentSelect) {
        accentSelect.value = savedAccent;
        accentSelect.addEventListener("change", function () {
            document.body.setAttribute("data-accent", accentSelect.value);
            localStorage.setItem("vn-site-accent", accentSelect.value);
        });
    }

    // Применение размера шрифта
    if (localStorage.getItem("vn-site-font") === "large") {
        document.body.classList.add("large-font");
        if (fontSizeToggleBtn) fontSizeToggleBtn.textContent = "🔠 Шрифт: Крупный";
    }

    if (fontSizeToggleBtn) {
        fontSizeToggleBtn.addEventListener("click", function () {
            document.body.classList.toggle("large-font");
            const isLarge = document.body.classList.contains("large-font");
            localStorage.setItem("vn-site-font", isLarge ? "large" : "normal");
            fontSizeToggleBtn.textContent = isLarge ? "🔠 Шрифт: Крупный" : "🔠 Шрифт: Обычный";
        });
    }

    // Настройка следа сердечек за курсором
    function updateTrailButtonUI() {
        if (!btnDrawTrail) return;
        if (isDrawing) {
            btnDrawTrail.textContent = heartSymbol + " Сердечки: ВКЛ";
            btnDrawTrail.classList.add("drawing-active");
        } else {
            btnDrawTrail.textContent = heartSymbol + " Сердечки: ВЫКЛ";
            btnDrawTrail.classList.remove("drawing-active");
        }
    }

    updateTrailButtonUI();

    if (heartSymbolSelect) {
        heartSymbolSelect.value = heartSymbol;
        heartSymbolSelect.addEventListener("change", function () {
            heartSymbol = heartSymbolSelect.value;
            localStorage.setItem("vn-heart-symbol", heartSymbol);
            updateTrailButtonUI();
        });
    }

    if (btnDrawTrail) {
        btnDrawTrail.addEventListener("click", function () {
            isDrawing = !isDrawing;
            localStorage.setItem("vn-heart-trail", isDrawing ? "on" : "off");
            updateTrailButtonUI();
        });
    }

    document.addEventListener("mousemove", function (event) {
        if (!isDrawing) return;

        const trail = document.createElement("span");
        trail.className = "cursor-trail-item";
        trail.textContent = heartSymbol;
        trail.style.left = event.clientX + "px";
        trail.style.top = event.clientY + "px";

        document.body.appendChild(trail);

        setTimeout(function () {
            if (trail.parentNode) trail.remove();
        }, 1200);
    });

    // Сброс всех настроек кастомизации
    if (resetSettingsBtn) {
        resetSettingsBtn.addEventListener("click", function () {
            localStorage.removeItem("vn-site-theme");
            localStorage.removeItem("vn-site-accent");
            localStorage.removeItem("vn-site-font");
            localStorage.removeItem("vn-heart-trail");
            localStorage.removeItem("vn-heart-symbol");
            window.location.reload();
        });
    }

    // =========================================================
    // 4. Интерактивный подборщик движка (index.html)
    // =========================================================
    const engineQuizForm = document.getElementById("engine-recommender-form");
    const engineQuizResult = document.getElementById("engine-recommender-result");

    if (engineQuizForm && engineQuizResult) {
        engineQuizForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const goal = document.getElementById("rec-goal").value;
            const coding = document.getElementById("rec-coding").value;
            const budget = document.getElementById("rec-budget").value;

            let recommendation = "";

            if (goal === "text") {
                recommendation = "Twine — идеален для нелинейных текстовых квестов, прототипирования графов и экспорта в один HTML-файл.";
            } else if (budget === "free" || coding === "yes") {
                recommendation = "Ren'Py — бесплатный движок с открытым исходным кодом и поддержкой Python для масштабных коммерческих и кастомных проектов.";
            } else if (goal === "live2d") {
                recommendation = "Visual Novel Maker — лучший выбор при наличии бюджета для работы с Live2D-анимацией и богатой встроенной базой ассетов без программирования.";
            } else {
                recommendation = "TyranoBuilder — лёгкий конструктор с интерфейсом Drag-and-Drop, отлично подходящий для быстрого старта, слабых ПК и гейм-джемов.";
            }

            engineQuizResult.textContent = "Рекомендуемый движок: " + recommendation;
            engineQuizResult.style.display = "block";
        });
    }

    // =========================================================
    // 5. Симулятор диалогового окна новеллы (engines.html)
    // =========================================================
    const btnTypewriter = document.getElementById("btn-anim-typewriter");
    const dialogueBox = document.getElementById("vn-dialogue-box");

    if (btnTypewriter && dialogueBox) {
        const samplePhrase = "«Специализированные движки берут на себя вывод текста, сохранения и ветвление сюжета, позволяя автору сосредоточиться на истории.»";
        let animId = null;

        btnTypewriter.addEventListener("click", function () {
            if (animId) cancelAnimationFrame(animId);
            const start = performance.now();
            const duration = 2200;

            function step(now) {
                let progress = (now - start) / duration;
                if (progress > 1) progress = 1;

                const charsCount = Math.floor(progress * samplePhrase.length);
                dialogueBox.textContent = samplePhrase.slice(0, charsCount);

                if (progress < 1) {
                    animId = requestAnimationFrame(step);
                }
            }

            animId = requestAnimationFrame(step);
        });
    }

    // =========================================================
    // 6. Галерея кадров из визуальных новелл (games.html)
    // =========================================================
    const thumbsList = document.getElementById("thumbs-list");
    const largeImg = document.getElementById("large-img");
    const largeImgCaption = document.getElementById("large-img-caption");

    if (thumbsList && largeImg) {
        thumbsList.addEventListener("click", function (event) {
            const thumbLink = event.target.closest("a");
            if (!thumbLink) return;

            event.preventDefault();
            largeImg.src = thumbLink.getAttribute("href");
            largeImg.alt = thumbLink.title || "";

            if (largeImgCaption) {
                largeImgCaption.textContent = thumbLink.title || "";
            }
        });
    }

    // =========================================================
    // 7. Живой поиск по глоссарию терминов (glossary.html)
    // =========================================================
    const glossarySearch = document.getElementById("glossary-search");
const glossaryTable = document.getElementById("glossary-table");
if (glossarySearch && glossaryTable) {
glossarySearch.addEventListener("input", function () {
const query = glossarySearch.value.toLowerCase().trim();
const rows = glossaryTable.querySelectorAll("tbody tr");
rows.forEach(function (row) {
const text = row.textContent.toLowerCase();
row.style.display = text.includes(query) ? "" : "none";
});
});
}
// =========================================================
// 8. Отправка формы обратной связи (glossary.html)
// =========================================================
const feedbackForm = document.getElementById("feedback-form");
const feedbackStatus = document.getElementById("feedback-status");
if (feedbackForm && feedbackStatus) {
feedbackForm.addEventListener("submit", function (event) {
event.preventDefault();
feedbackStatus.textContent = "✅ Сообщение отправлено! Спасибо за обращение.";
feedbackStatus.style.display = "block";
feedbackForm.reset();
});
}
});