# 🧠 AI Text Analyzer — Sentiment & Summary

A sleek, modern web app that analyzes text **sentiment** or **summarizes content** using an **n8n + Gemini AI workflow**.  
Built with **Tailwind CSS**, **Lucide Icons**, and **vanilla JavaScript**, this app provides an elegant interface with **dark mode support**, **task switching**, and **live API integration**.

---

## 🌍 Live Demo

Check out the live app here: [AI Text Analyzer Frontend]([https://your-frontend-url.com](https://plivo-assignment-green.vercel.app/))


---
## 🚀 Features

✅ **Two AI Tasks**
- **Sentiment Analysis** — Detects whether text is *positive*, *negative*, or *neutral*.
- **Text Summarization** — Generates concise summaries of longer input text.

✅ **Dynamic UI**
- Real-time feedback with loading indicators.
- Error handling and response validation.
- Smooth transitions and animations.

✅ **Dark Mode**
- Toggleable via a floating button.
- Automatically remembers your last theme using `localStorage`.

✅ **n8n Integration**
- Connects seamlessly to a live **n8n workflow** for AI processing.
- Supports custom endpoints for different AI models (e.g., Gemini, OpenAI, etc.).

---

## 🧩 Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | HTML5, CSS3 (Tailwind), Vanilla JavaScript |
| **Icons** | [Lucide Icons](https://lucide.dev) |
| **Backend** | [n8n Cloud Workflow](https://n8n.io) |
| **AI Model** | Gemini API (via n8n integration) |
| **Storage** | LocalStorage (for theme persistence) |

---

## 📁 Project Structure

```
ai-text-analyzer/
│
├── index.html          # Main UI
├── script.js           # Core JavaScript logic
├── README.md           # Documentation (this file)
└── assets/             # (Optional) Add icons, images, or custom fonts
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone or Download
```bash
git clone https://github.com/yourusername/ai-text-analyzer.git
cd ai-text-analyzer
```

### 2️⃣ Update the Webhook URL
Open `script.js` and replace the constant `N8N_WEBHOOK_URL` with your **own webhook endpoint**:
```js
const N8N_WEBHOOK_URL = "https://your-workspace.app.n8n.cloud/webhook/your-webhook-id";
```

> 💡 You can find this in your n8n workflow’s **Webhook node**.

---

## 🧠 How It Works

### 🔹 Frontend Flow
1. User enters text and selects a task (**Sentiment** or **Summary**).
2. The app sends a POST request to your n8n webhook:
   ```json
   {
     "text": "I love this product!",
     "task": "sentiment"
   }
   ```
3. The n8n workflow processes it using **Gemini AI (or another model)**.
4. The result is sent back to the app and displayed beautifully.

---

### 🔹 Example Workflow in n8n

**Nodes Example:**
1. **Webhook Node** → Receives `text` and `task`.
2. **IF Node** → Checks whether `task` == `"sentiment"` or `"summary"`.
3. **Gemini / OpenAI Node** → Runs respective AI operation.
4. **HTTP Response Node** → Sends a structured JSON back:
   ```json
   {
     "result": "positive",
     "score": 0.92
   }
   ```
   or
   ```json
   {
     "result": "This paragraph explains that...",
     "status": "success"
   }
   ```

---

## 🖥️ Running the App

1. Simply open `index.html` in your browser.
2. Type or paste text in the textarea.
3. Choose between:
   - 🟢 **Sentiment** — detect emotion.
   - 📄 **Summary** — get condensed content.
4. Click **Analyze** and see the magic happen!

---

## 🌓 Dark Mode

The app supports **automatic and manual theme toggling**:
- Toggle using the 🌙 / ☀️ icon at the bottom-right corner.
- Preference is saved in `localStorage` for next visit.

---

## 🔧 Customization

You can easily customize:
- 🎨 **Primary Color** — in `tailwind.config` inside the `<script>` tag in HTML.
- 🪶 **Icons** — via [Lucide icon names](https://lucide.dev/icons/).
- 🧠 **Tasks** — extend functionality by adding more buttons (e.g., “Translate”, “Keyword Extraction”).

Example:
```js
function switchTask(task) {
  // Add another option like "translate"
}
```

---

## 🧪 Example API Requests

### Sentiment
```bash
curl -X POST "https://nkvrk.app.n8n.cloud/webhook/f54e12cc-db8f-4806-84eb-70b8124653b9" \
     -H "Content-Type: application/json" \
     -d '{"text":"I love this product!","task":"sentiment"}'
```

### Summary
```bash
curl -X POST "https://nkvrk.app.n8n.cloud/webhook/f54e12cc-db8f-4806-84eb-70b8124653b9" \
     -H "Content-Type: application/json" \
     -d '{"text":"Artificial Intelligence is revolutionizing...","task":"summary"}'
```

---

## 🧰 Error Handling

- If user submits empty text → “⚠️ Please enter text to analyze.”
- If API fails or returns an error → displays “❌ [Error Message]”
- If webhook returns HTTP error → shows response status.

---

## 📸 Screenshots

| Light Mode | Dark Mode |
|-------------|------------|
| ![Light Mode Screenshot](https://via.placeholder.com/400x250?text=Light+Mode) | ![Dark Mode Screenshot](https://via.placeholder.com/400x250?text=Dark+Mode) |

---

## 🪄 Future Enhancements

- 🔍 Add AI-powered **Keyword Extraction**
- 🌐 Add **Language Translation**
- 🗣️ Integrate **Text-to-Speech** for reading summaries aloud
- 📊 Display confidence charts for sentiment scores

---

## 💬 Credits

- **Frontend**: [TailwindCSS](https://tailwindcss.com), [Lucide Icons](https://lucide.dev)
- **Backend AI**: [Google Gemini API](https://ai.google.dev/)
- **Automation Layer**: [n8n Cloud](https://n8n.io)
- **Developed by**: [Nakka Ramakrishna](mailto:perumallavenkat3@gmail.com)

---

## 🪪 License

MIT License © 2025  
You are free to use, modify, and distribute this project with attribution.
