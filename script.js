/**
 * Handles AI Text Analysis frontend logic
 * Compatible with Gemini-integrated n8n workflow
 */
document.addEventListener("DOMContentLoaded", () => {
    const N8N_WEBHOOK_URL =
        "https://nkvrk.app.n8n.cloud/webhook/f54e12cc-db8f-4806-84eb-70b8124653b9";

    const form = document.getElementById("analysis-form");
    const textInput = document.getElementById("text-input");
    const submitButton = document.getElementById("submit-button");
    const loaderContainer = document.getElementById("loader-container");
    const resultContainer = document.getElementById("results-container");
    const resultOutput = document.getElementById("result-output");
    const errorContainer = document.getElementById("error-container");
    const sentimentBtn = document.getElementById("sentiment-btn");
    const summaryBtn = document.getElementById("summary-btn");
    const themeToggle = document.getElementById("theme-toggle");

    let currentTask = "sentiment";

    /** 🌗 Theme toggle with persistence */
    function applyTheme(theme) {
        const html = document.documentElement;
        html.classList.toggle("dark", theme === "dark");
        themeToggle.innerHTML = `<i data-lucide="${theme === "dark" ? "sun" : "moon"}" class="w-5 h-5"></i>`;
        lucide.createIcons();
    }

    const savedTheme = localStorage.getItem("theme") || "light";
    applyTheme(savedTheme);

    themeToggle.addEventListener("click", () => {
        const newTheme =
            document.documentElement.classList.contains("dark")
                ? "light"
                : "dark";
        applyTheme(newTheme);
        localStorage.setItem("theme", newTheme);
    });

    /** 🔄 Switch between Sentiment & Summary */
    function switchTask(task) {
        currentTask = task;
        const active =
            "bg-primary text-white shadow font-semibold transform scale-105";
        const inactive =
            "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300";

        sentimentBtn.className = `task-btn px-4 py-2 rounded-lg font-medium transition ${task === "sentiment" ? active : inactive}`;
        summaryBtn.className = `task-btn px-4 py-2 rounded-lg font-medium transition ${task === "summary" ? active : inactive}`;
    }

    sentimentBtn.addEventListener("click", () => switchTask("sentiment"));
    summaryBtn.addEventListener("click", () => switchTask("summary"));

    /** Utility helpers */
    const show = (el) => el.classList.remove("hidden");
    const hide = (el) => el.classList.add("hidden");

    /** 🚀 Handle Form Submission */
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const text = textInput.value.trim();

        if (!text) {
            errorContainer.innerText = "⚠️ Please enter text to analyze.";
            show(errorContainer);
            return;
        }

        hide(errorContainer);
        hide(resultContainer);
        show(loaderContainer);

        submitButton.disabled = true;
        submitButton.innerText = "Analyzing...";

        try {
            const response = await fetch(N8N_WEBHOOK_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text, task: currentTask }),
            });

            if (!response.ok)
                throw new Error(`Server Error: HTTP ${response.status}`);

            const data = await response.json();
            if (data.error) throw new Error(data.message || "AI failed to process the request.");

            if (currentTask === "sentiment") {
                const icon =
                    data.result === "positive"
                        ? "smile"
                        : data.result === "negative"
                            ? "frown"
                            : "meh";
                resultOutput.innerHTML = `
                    <div class="flex items-center space-x-2 mb-2">
                      <i data-lucide="${icon}" class="w-5 h-5 text-primary"></i>
                      <span class="font-semibold capitalize">${data.result}</span>
                    </div>
                    <div class="text-sm text-gray-600 dark:text-gray-300">
                      Confidence: ${(data.score * 100).toFixed(1)}%
                    </div>
                `;
            } else {
                resultOutput.innerHTML = `
                    <i data-lucide="file-text" class="w-5 h-5 text-primary mb-2"></i>
                    <div class="text-sm">${data.result}</div>
                `;
            }

            lucide.createIcons();
            show(resultContainer);
        } catch (err) {
            errorContainer.innerText = `❌ ${err.message}`;
            show(errorContainer);
        } finally {
            hide(loaderContainer);
            submitButton.disabled = false;
            submitButton.innerText = "Analyze";
        }
    });
});
