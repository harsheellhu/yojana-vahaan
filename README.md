# Yojana Vahaan (योजना वाहन) 🚀

### *AI-Powered Federal Policy & Welfare Navigator for Bharat*

**Yojana Vahaan** is an enterprise-grade, citizen-centric platform designed to bridge the accessibility gap between 3,300+ government welfare schemes and the millions of eligible Indian citizens. Using a precision-mapped **Demographic Dossier** and a local-first **AI Correlation Engine**, it provides instantly personalized eligibility assessments in 13+ regional languages.

![Project Banner](https://img.shields.io/badge/Status-Beta-brightgreen) ![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20FastAPI%20%7C%20Ollama-blue)

---

## ✨ Key Features

- **🛡️ Federal Demographic Dossier**: A comprehensive profile (Caste, Gender, Income, Industry, Pincode) allows the AI to perform surgical eligibility matching against social quotas and state-specific restrictions.
- **📁 Secure Document Vault**: An encrypted on-device repository for core KYC documents (Aadhaar, PAN, Income Cert) to accelerate application drafting.
- **🧠 Hybrid AI Correlation (RAG)**: Integrates **Llama-3** via Ollama to analyze user data against a vector database of schemes, delivering percentage-based match scores.
- **🌐 Multilingual Accessibility**: Real-time interface translation into **13 Indian languages** (Hindi, Gujarati, Tamil, etc.) for inclusive last-mile delivery.
- **📝 AI-Drafted Applications**: Generates contextual application drafts and step-by-step guidance for complex schemes.
- **🎨 Premium UX**: A high-performance, glassmorphic dashboard built with React + Vite and specialized CSS Grid/Flexbox layouts for AI scannability.

---

## 🛠️ Tech Stack

**Frontend:**
- **Core**: React 18, Vite, TypeScript
- **Styling**: Vanilla CSS (Custom Design System with Glassmorphism)
- **i18n**: Integrated Google Translate SDK with React Event Emitters

**Backend:**
- **Server**: FastAPI (Python 3.10+)
- **ORMB**: SQLite (Local persistent storage)
- **Auth**: Google OAuth + JWT Session persistence

**AI Architecture:**
- **LLM**: Ollama (Llama-3)
- **Framework**: LangChain
- **Vector DB**: ChromaDB (for Policy RAG)
- **Embeddings**: HuggingFace (Sentence Transformers)

---

## 🚀 Getting Started

### Prerequisites
- [Ollama](https://ollama.ai/) installed and running (`ollama run llama3`)
- Python 3.10+ & Node.js 18+

### 1. Clone & Setup Backend
```bash
git clone https://github.com/your-repo/yojana-vahaan.git
cd yojana-vahaan
pip install -r requirements.txt
python -m uvicorn api_server:app --reload --port 8001
```

### 2. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) to launch the dashboard.

---

## 📸 visual Walkthrough
Detailed visual proof of the 360-degree UI/UX overhaul, including the horizontal recommendation grid and flexbox-based AI findings, can be found in our internal [walkthrough.md](./walkthrough.md).

---

## ⚖️ Privacy & Compliance
- **Local-First AI**: All sensitive PII (Personally Identifiable Information) processing is handled by local LLM instances.
- **On-Device Vault**: Documents uploaded to the vault are stored horizontally in the local browser context to prevent leakage.
- **IAR Hackathon 2026**: Developed for the Integrated Algorithmic Response Hackathon.

---
© 2026 Yojana Vahaan Team. Built for a Better Bharat.
