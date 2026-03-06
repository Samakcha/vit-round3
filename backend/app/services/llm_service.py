from langchain_openai import ChatOpenAI
from dotenv import load_dotenv
import os

load_dotenv()

llm = ChatOpenAI(
    model="gpt-4o-mini",
    temperature=0
)


def invoke_llm(prompt: str):

    response = llm.invoke(prompt)

    return response.content