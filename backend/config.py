import random

from words import words_pt, words_en


def generate_random_word(lang: str) -> str:
    random_word = random.choice(
        words_pt if lang.lower() == "pt-br" else words_en)
    return random_word


def define_language_prompt(word: str, lang: str | None) -> str:
    if lang and lang.lower() == "pt-br":
        return f"Por favor, faça uma descrição muito breve da palavra '{word}'."

    return f"Please, make a very brief description of the word {word}."


def generate_prompt(lang: str):
    word = generate_random_word(lang)

    prompt = define_language_prompt(word, lang)
    return prompt, word
