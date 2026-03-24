import os
import pandas as pd
from langchain_community.document_loaders import PyPDFDirectoryLoader
from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma

# Base directories
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
PDF_DIR = os.path.join(DATA_DIR, "scheme_pdfs")
DB_DIR = os.path.join(BASE_DIR, "chroma_db")

# CSV lookup - inside data/ or one level up
CSV_PATH_INTERNAL = os.path.join(DATA_DIR, "Indian_Government_Schemes.csv")
CSV_PATH_EXTERNAL = os.path.join(os.path.dirname(BASE_DIR), "schemes.csv")

def load_csv_data():
    path_to_use = CSV_PATH_INTERNAL if os.path.exists(CSV_PATH_INTERNAL) else CSV_PATH_EXTERNAL
    if not os.path.exists(path_to_use):
        print(f"Warning: CSV file not found at {path_to_use}")
        return []

    print(f"Loading CSV data from {path_to_use}...")
    df = pd.read_csv(path_to_use)
    df = df.fillna("")

    documents = []
    for i, row in df.iterrows():
        content = (
            f"Scheme Name: {row.get('scheme_name', '')}\n"
            f"Level (Central/State): {row.get('level', '')}\n"
            f"Category: {row.get('schemeCategory', '')}\n"
            f"Details: {row.get('details', '')}\n"
            f"Benefits: {row.get('benefits', '')}\n"
            f"Eligibility: {row.get('eligibility', '')}\n"
            f"Application Process: {row.get('application', '')}\n"
            f"Documents Required: {row.get('documents', '')}\n"
            f"Tags: {row.get('tags', '')}"
        )
        metadata = {
            "source": path_to_use,
            "row": i + 1,
            "scheme_name": str(row.get('scheme_name', '')),
            "level": str(row.get('level', ''))
        }
        documents.append(Document(page_content=content, metadata=metadata))

    return documents

def load_pdf_data():
    if not os.path.exists(PDF_DIR):
        print(f"Warning: PDF directory {PDF_DIR} does not exist.")
        return []

    print(f"Loading PDFs from {PDF_DIR}...")
    loader = PyPDFDirectoryLoader(PDF_DIR)
    docs = loader.load()
    return docs

def build_vectorstore():
    csv_docs = load_csv_data()
    pdf_docs = load_pdf_data()

    all_docs = csv_docs + pdf_docs
    if not all_docs:
        print("No documents found to ingest!")
        return None

    print(f"Loaded {len(csv_docs)} CSV records and {len(pdf_docs)} PDF pages.")

    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200
    )

    splits = text_splitter.split_documents(all_docs)
    print(f"Split into {len(splits)} chunks.")

    print("Initializing embeddings model (all-MiniLM-L6-v2)...")
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")

    print(f"Building Chroma DB at {DB_DIR}...")
    vectorstore = Chroma.from_documents(
        documents=splits,
        embedding=embeddings,
        persist_directory=DB_DIR
    )

    print("Vectorstore built successfully!")
    return vectorstore

if __name__ == "__main__":
    build_vectorstore()
