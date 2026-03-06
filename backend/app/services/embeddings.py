from langchain_openai import OpenAIEmbeddings

embeddings = OpenAIEmbeddings()


def create_embedding(text):

    return embeddings.embed_query(text)