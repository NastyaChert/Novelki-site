"use strict";

document.addEventListener("DOMContentLoaded", function () {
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

    const settingsWrapper = document.getElementById("side-settings-wrapper");
    const settingsTabBtn = document.getElementById("settings-tab-btn");

    if (settingsWrapper && settingsTabBtn) {
        settingsTabBtn.addEventListener("click", function () {
            settingsWrapper.classList.toggle("open");
        });
    }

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

    const savedAccent = localStorage.getItem("vn-site-accent") || "indigo";
    document.body.setAttribute("data-accent", savedAccent);
    if (accentSelect) {
        accentSelect.value = savedAccent;
        accentSelect.addEventListener("change", function () {
            document.body.setAttribute("data-accent", accentSelect.value);
            localStorage.setItem("vn-site-accent", accentSelect.value);
        });
    }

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

    const recommenderForm = document.getElementById("engine-recommender-form");
    const recommenderResult = document.getElementById("engine-recommender-result");

    if (recommenderForm && recommenderResult) {
        recommenderForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const goal = document.getElementById("rec-goal").value;
            const coding = document.getElementById("rec-coding").value;
            const budget = document.getElementById("rec-budget").value;

            const scores = {
                "Ren'Py": 0,
                "Visual Novel Maker": 0,
                "TyranoBuilder": 0,
                "Twine": 0
            };

            if (goal === "text") {
                scores["Twine"] += 5;
                scores["Ren'Py"] += 2;
            } else if (goal === "classic") {
                scores["TyranoBuilder"] += 4;
                scores["Ren'Py"] += 4;
                scores["Visual Novel Maker"] += 3;
            } else if (goal === "complex") {
                scores["Ren'Py"] += 5;
                scores["Visual Novel Maker"] += 5;
                scores["TyranoBuilder"] += 2;
            }

            if (coding === "no") {
                scores["TyranoBuilder"] += 4;
                scores["Visual Novel Maker"] += 4;
                scores["Twine"] += 2;
            } else if (coding === "basic") {
                scores["Ren'Py"] += 4;
                scores["TyranoBuilder"] += 3;
                scores["Twine"] += 3;
            } else if (coding === "yes") {
                scores["Ren'Py"] += 5;
                scores["Twine"] += 4;
                scores["Visual Novel Maker"] += 3;
            }

            if (budget === "free") {
                scores["Ren'Py"] += 5;
                scores["Twine"] += 5;
            } else if (budget === "low") {
                scores["TyranoBuilder"] += 4;
                scores["Ren'Py"] += 3;
                scores["Twine"] += 3;
            } else if (budget === "any") {
                scores["Visual Novel Maker"] += 4;
                scores["TyranoBuilder"] += 3;
                scores["Ren'Py"] += 3;
            }

            const sortedEngines = Object.entries(scores).sort((a, b) => b[1] - a[1]);
            const bestEngine = sortedEngines[0][0];
            const secondEngine = sortedEngines[1][0];

            let conflictNote = "";

            if (budget === "free" && coding === "no" && goal !== "text") {
                conflictNote = " Выбранные критерии частично противоречат друг другу: среди бесплатных графических движков нет полностью визуального конструктора без кода. Компромиссный выбор: Ren'Py (бесплатный, но требует базовых скриптов) либо TyranoBuilder (без кода, но платный).";
            } else if (goal === "text" && budget === "any" && coding === "no") {
                conflictNote = " Для текстового квеста оптимален бесплатный Twine, однако если вам нужен полностью визуальный редактор с готовыми шаблонами, рассмотрите TyranoBuilder.";
            } else if (goal === "complex" && budget === "low") {
                conflictNote = " Для сложных проектов с ограниченным бюджетом оптимален бесплатный Ren'Py; платный Visual Novel Maker потребует более высоких затрат на лицензию.";
            }

            const descriptions = {
                "Ren'Py": "Ren'Py — бесплатный Open Source движок с гибкой настройкой интерфейса и поддержкой сложных игровых механик.",
                "Visual Novel Maker": "Visual Novel Maker — коммерческий инструмент с визуальным редактором сцен и поддержкой Live2D «из коробки».",
                "TyranoBuilder": "TyranoBuilder — доступный визуальный конструктор Drag-and-Drop для быстрого старта без программирования.",
                "Twine": "Twine — бесплатный инструмент с графом узлов для нелинейных текстовых квестов и интерактивных книг."
            };

            recommenderResult.innerHTML =
                "<strong>Рекомендуемый движок: " + descriptions[bestEngine] + "</strong>" +
                (conflictNote ? "<br><br><em>Примечание по критериям:</em>" + conflictNote : "") +
                "<br><small>Альтернативный вариант: " + secondEngine + ".</small>";

            recommenderResult.style.display = "block";
        });
    }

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

    const feedbackForm = document.getElementById("feedback-form");
    const feedbackStatus = document.getElementById("feedback-status");

    if (feedbackForm && feedbackStatus) {
        feedbackForm.addEventListener("submit", function (event) {
            event.preventDefault();

            feedbackStatus.textContent = "Демонстрационный режим: сообщение успешно прошло проверку и обработано (отправка на сервер не выполняется).";
            feedbackStatus.style.display = "block";

            feedbackForm.reset();
        });
    }
});
