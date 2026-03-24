You are a world-class full-stack AI engineer specializing in hackathon-winning projects.

Build the **COMPLETE** project called **AntiGravity** for IAR Udaan Hackathon 2026 (Day 2 – PolicyPilot).

PROJECT MUST COVER 100% OF THE OFFICIAL REQUIREMENTS:
- Citizen describes situation in plain language OR voice
- Uploads identity documents (Aadhaar, income certificate, caste certificate)
- State of residence + need category (agriculture, education, health, housing, employment)
- Outputs:
  • Full list of qualifying schemes with eligibility reasoning + EXACT citation (PDF page/clause OR CSV row)
  • Step-by-step application checklist (documents, offices, deadlines)
  • Auto-filled draft application form using uploaded documents
  • Big red CONFLICT FLAG when central and state schemes contradict each other
  • Plain-language summary in English + Hindi (or Gujarati if user chooses)
- RAG over real official PDFs + Kaggle dataset[](https://www.kaggle.com/datasets/jainamgada45/indian-government-schemes)
- Every recommendation MUST cite exact source – no hallucination allowed
- Conflict detection is mandatory and must be clearly flagged
- Use only data from uploaded files / Kaggle CSV / PDFs

EXTRA FEATURES YOU MUST ADD:
- Full multilingual support (English, Hindi, Gujarati + auto-detect input language)
- Account System (simple local SQLite auth: signup/login with email + password, save multiple citizen profiles, view past applications)
- Professional, beautiful, modern UI with dark theme + red accents (exactly like hackathon branding)
- Voice input support (microphone button)
- Responsive design, clean cards, tables, red warning boxes
- Download checklist as PDF + copy form buttons

TECH STACK (100% local on RTX 5070):
- Ollama (use qwen2.5:32b or llama3.2:11b – choose the best)
- LangChain + ChromaDB for RAG
- Streamlit for frontend (best UI)
- SQLite for accounts and profiles
- PyPDF2 + pdfplumber for PDFs
- All dependencies must be in requirements.txt

PROJECT STRUCTURE YOU MUST CREATE:
AntiGravity/
├── data/
│   ├── Indian_Government_Schemes.csv          # user will place Kaggle file here
│   └── scheme_pdfs/                           # folder for official PDFs
├── chroma_db/                                 # auto-created
├── app.py                                     # main Streamlit app
├── rag_pipeline.py
├── agent.py
├── auth.py                                    # account system
├── requirements.txt
├── README.md
└── .streamlit/config.toml                     # dark theme

INSTRUCTIONS FOR CODE:
- Make the UI stunning: dark background, red buttons, clean cards, emojis, professional look
- Account system: login/signup page, dashboard with saved profiles, history of queries
- After login, user can save current profile and reuse it
- RAG must load both Kaggle CSV + all PDFs in scheme_pdfs/
- Agent must strictly follow the exact output format with sections: SCHEMES, CHECKLIST, FORM, CONFLICT FLAG, SUMMARY
- Add language selector (English/Hindi/Gujarati) and translate summary automatically
- Voice input using streamlit_mic_recorder or similar (include in requirements)
- Every file must be fully working and commented

OUTPUT FORMAT:
Output ONLY the complete project files. Use this exact structure with clear separators:

=== START OF requirements.txt ===
[paste full content]
=== END OF requirements.txt ===

=== START OF app.py ===
[paste full code]
=== END OF app.py ===

Do the same for rag_pipeline.py, agent.py, auth.py, README.md, .streamlit/config.toml

After all files, add one final section:
=== HOW TO RUN ===
Exact terminal commands the user needs to run (including building RAG and running streamlit).

Never add any extra explanation outside these sections. Make the code production-ready, clean, and hackathon-judge-perfect. Use best practices for security (even though local) and performance on RTX 5070.

Start generating the files now.