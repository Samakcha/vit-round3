from fastapi import APIRouter, UploadFile
from app.services.pdf_service import extract_text_from_pdf
from app.rag.vector_store import add_documents, search_documents
from app.services.llm_service import invoke_llm
from app.graph.workflow import graph
from app.models.chat_model import ChatRequest
from app.config.constants import DISCLAIMER
from app.utils.safety_checker import should_add_disclaimer

router = APIRouter()


@router.post("/upload_pdf")
async def upload_pdf(file: UploadFile):

    chunks = extract_text_from_pdf(file.file)

    add_documents(chunks)

    return {"message": "PDF processed successfully"}


@router.post("/chat_with_patient_pdf")
def chat_with_patient_pdf(question: ChatRequest):

    query = question.question

    docs = search_documents(query)

    context = "\n".join(docs)

    prompt = f"""
     You are a clinical assistant helping a doctor analyze a patient report.

    Use ONLY the information from the patient report below.

    If the answer is not present in the report, say "Not mentioned in the report."

    Patient Report:
    {context}

    Doctor Question:
    {query}

    Answer concisely based only on the report.
    """

    response = invoke_llm(prompt)

    if should_add_disclaimer(response):
        response = f"{response}\n\n{DISCLAIMER}"

    return {"answer": response}


@router.post("/analyze_patient")
def analyze_patient(data: dict):

    result = graph.invoke(data)

    return result