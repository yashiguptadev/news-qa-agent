# 📰 Hi 👋, this is my Live News Q&A Agent

A small AI project that answers questions about **today's news**. It searches Google in real time and then lets Gemini summarize the results, so the answers aren't limited to what the model learned in training. 🚀

---

# 💻 Tech Stack:

![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E) ![Node.js](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white) ![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white) ![Google Gemini](https://img.shields.io/badge/Google%20Gemini-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white) ![SerpAPI](https://img.shields.io/badge/SerpAPI-3B82F6?style=for-the-badge&logo=google&logoColor=white) ![Git](https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white) ![GitHub](https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white)

---

# ⚙️ How It Works:

1. 🔎 **Search**: your question is sent to **SerpAPI**, which returns live Google results.
2. 🧠 **Answer**: the results are passed to **Gemini** with the instruction to answer *only* from them.
3. 🖥️ **Output**: the summary is printed in your terminal.

---

# ✨ Features:

- 🌍 Live, up-to-date news instead of old training data
- 📍 Region-aware search (set your own location in `agent.js`)
- ⌨️ Ask any question straight from the command line
- 🔐 API keys kept safe in a `.env` file

---

# 📁 Project Structure:

```
news-qa-agent/
├── agent.js          # the news Q&A agent
├── package.json      # dependencies and scripts
├── .env.example      # template for your API keys
├── .gitignore        # keeps .env and node_modules out of Git
└── README.md
```

---

# 🚀 Getting Started:

### 1️⃣ Clone the repo

```bash
git clone https://github.com/yashiguptadev/news-qa-agent.git
cd news-qa-agent
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Add your API keys

Copy `.env.example` to `.env` and fill in your keys:

```
GOOGLE_API_KEY=your_gemini_key_here
SERPAPI_API_KEY=your_serpapi_key_here
```

- 🔑 Gemini key: [Google AI Studio](https://aistudio.google.com)
- 🔑 SerpAPI key: [serpapi.com](https://serpapi.com)

### 4️⃣ Run it

```bash
node agent.js latest news in Jaipur
```

---

# 🧪 Example Usage:

```bash
node agent.js latest cricket news
node agent.js ISRO news
node agent.js what is happening in Jaipur today
```

---

# 📝 Notes:

- ⚠️ Answers are only as good as the search snippets, so double-check important news at the source.
- 💸 The SerpAPI free tier has a monthly search limit.
- 🔄 If the Gemini model name stops working, pick a current one in Google AI Studio and update `agent.js`.
- 🚫 Never commit your `.env` file.

---

# 🔮 Future Improvements:

- [ ] Show source links with every answer
- [ ] Use Google News results for richer headlines
- [ ] Turn it into a full tool-calling agent
- [ ] Add a simple web interface

---

# 🌐 Socials:

[![Instagram](https://img.shields.io/badge/Instagram-%23E4405F.svg?logo=Instagram&logoColor=white)](https://instagram.com/yaashii.1) [![LinkedIn](https://img.shields.io/badge/LinkedIn-%230077B5.svg?logo=linkedin&logoColor=white)](https://linkedin.com/in/yashi-gupta-44a7a7324) [![email](https://img.shields.io/badge/Email-D14836?logo=gmail&logoColor=white)](mailto:yashi2006gupta@gmail.com)

---

⭐ If you liked this project, give it a star!
