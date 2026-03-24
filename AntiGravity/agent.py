import os
from langchain_chroma import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_ollama import OllamaLLM
from langchain_core.prompts import PromptTemplate

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_DIR = os.path.join(BASE_DIR, "chroma_db")

OLLAMA_MODEL = "llama3:latest"

def get_vectorstore():
    if not os.path.exists(DB_DIR):
        return None
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    return Chroma(persist_directory=DB_DIR, embedding_function=embeddings)

def get_llm():
    return OllamaLLM(
        model=OLLAMA_MODEL,
        temperature=0.0,   # Fully deterministic for factual accuracy
        num_ctx=4096,       # More context window
    )

# Refined, strict, structured prompt with chain-of-thought guidance
PROMPT_TEMPLATE = """You are Yojana Vahaan, an elite government policy advisor AI.
You help citizens find schemes they are eligible for based on ONLY the official data provided to you below.

=== CITIZEN PROFILE ===
State: {state}
Category of Need: {category}
Language Preference: {language}
Situation: {query}
Demographic Dossier: {user_context}


=== OFFICIAL SCHEME DATA (USE ONLY THIS — NO HALLUCINATION ALLOWED) ===
{context}

=== YOUR TASK ===
Step 1 — Read the citizen's profile and situation carefully.
Step 2 — From the OFFICIAL SCHEME DATA above, identify ALL schemes where the citizen LIKELY qualifies. 
Step 3 — For each qualifying scheme, generate significantly MORE TEXT (at least 2-3 paragraphs of detailed explanation).
Step 4 — Format the response using EXACTLY the bolded keys below so the UI can render them into premium flexboxes.

RESPOND USING EXACTLY THIS FORMAT:

=== SCHEMES ===
For each qualifying scheme:
• **[Scheme Name]** (Source: [filename], Row [X] / Page [Y])
  - **Eligibility Match**: [Detailed explanation of why this citizen qualifies based on their dossier]
  - **Key Benefits**: [Comprehensive list of all detailed benefits from the data]
  - **Authority Level**: [Central / State]
  - **Extended Context**: [1-2 paragraphs of additional helpful info about this scheme's impact]

=== CHECKLIST ===
List step-by-step what the citizen must do to apply:
1. [Step with document name, office name, etc.]

=== FORM ===
Draft application details:
- Name: [if mentioned]
- State: {state}
- Category: {category}
- Scheme Applying For: [Name from above]
- Documents to Attach: [from scheme data]

=== CONFLICT FLAG ===
[If any Central vs State overlap, write a WARNING here. 
Format: ⚠️ CONFLICT: [Scheme A] vs [Scheme B] — [Explanation]
If NO conflicts, write: ✅ No conflicts detected.]

=== SUMMARY ===
[Write a clear, simple 8–10 sentence summary in {language}. 
Explain the top schemes, key benefits, and next steps clearly for a rural citizen.]
"""

def process_query(query: str, state: str, category: str, language: str, user_context: str = ""):
    vs = get_vectorstore()

    context = ""
    if vs:
        # Use MMR (Maximum Marginal Relevance) to fetch diverse, relevant chunks
        retriever = vs.as_retriever(
            search_type="mmr",
            search_kwargs={"k": 10, "fetch_k": 30, "lambda_mult": 0.6}
        )
        # Build a rich query combining all profile details
        rich_query = (
            f"{query}. "
            f"State: {state}. "
            f"Category: {category}. "
            f"User Context: {user_context}. "
            f"Looking for government schemes, eligibility, benefits, documents required."
        )
        docs = retriever.invoke(rich_query)

        for d in docs:
            src = os.path.basename(d.metadata.get("source", "Unknown"))
            row = d.metadata.get("row", "N/A")
            page = d.metadata.get("page", "N/A")
            scheme = d.metadata.get("scheme_name", "")
            level = d.metadata.get("level", "")
            context += (
                f"\n[Source: {src} | Row: {row} | Page: {page} | "
                f"Scheme: {scheme} | Level: {level}]\n"
            )
            context += d.page_content + "\n"
    else:
        context = "⚠️ Vectorstore not found. Please run rag_pipeline.py first to build the database."

    prompt = PromptTemplate(
        template=PROMPT_TEMPLATE,
        input_variables=["state", "category", "language", "query", "user_context", "context"]
    )

    llm = get_llm()
    formatted_prompt = prompt.format(
        state=state,
        category=category,
        language=language,
        query=query,
        user_context=user_context,
        context=context
    )

    response = llm.invoke(formatted_prompt)
    return response

if __name__ == "__main__":
    result = process_query(
        "I am a small farmer with 2 acres land who needs financial help",
        "Maharashtra", "Agriculture", "English"
    )
    print(result)
