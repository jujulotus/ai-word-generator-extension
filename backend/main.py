import ollama
import json

from flask import Flask, Response, request, stream_with_context
from flask_cors import CORS
from config import generate_prompt

app = Flask(__name__)
CORS(app)


@app.route("/generate", methods=["POST"])
def stream_ollama():

    user_lang = request.headers.get("Accept-Language")
    prompt, word = generate_prompt("en" if user_lang is None else user_lang)

    def generate():
        stream = ollama.chat(
            model="llama3.2:1b",
            messages=[
                {
                    "role": "user",
                    "content": prompt,
                }
            ],
            stream=True,
        )
        for chunk in stream:
            data = {
                "word": word,
                "content": chunk["message"]["content"],
                "done": chunk.get("done", False),
            }
            yield json.dumps(data) + "\n"

    return Response(
        stream_with_context(generate()),
        mimetype="application/x-ndjson"
    )


if __name__ == "__main__":
    app.run(port=5000)
