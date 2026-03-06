from app.rag.vector_store import search_documents


def retrieve_patient_context(query):

    docs = search_documents(query)

    return "\n".join(docs)