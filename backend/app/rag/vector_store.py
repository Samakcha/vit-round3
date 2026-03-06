from langchain_community.vectorstores import FAISS
from langchain_openai import OpenAIEmbeddings
from dotenv import load_dotenv

load_dotenv()

embeddings = OpenAIEmbeddings()

vector_db = FAISS.from_texts(["initial"], embeddings)


def add_documents(text_chunks):

    global vector_db

    vector_db.add_texts(text_chunks)


def search_documents(query):

    results = vector_db.similarity_search(query, k=3)

    return [doc.page_content for doc in results]