const reloadIcon = document.querySelector(".reload-icon");
const wordTag = document.querySelector(".word");
const description = document.querySelector(".description");

reloadIcon.addEventListener("click", async () => {
  const user_language = document.querySelector(
    "#language-select option:checked",
  ).value;

  console.log(user_language, "user language");
  wordTag.innerHTML = "Generating word...";
  description.innerHTML = "";
  const res = await GetDataResponseFromAIAgent("hello", { user_language });
  if (res.status != "ok") {
    wordTag.innerHTML = `${res.data}`;
  }
});

async function GetDataResponseFromAIAgent(
  input,
  { user_language = "en-US" } = {},
) {
  try {
    const res = await fetch("http://localhost:5000/generate", {
      method: "POST",
      headers: {
        "Accept-Language": user_language,
      },
    });

    for await (const chunk of res.body) {
      const text = new TextDecoder().decode(chunk);
      const toJson = JSON.parse(text);

      wordTag.innerHTML = toJson.word;
      description.innerHTML += toJson.content;
    }
    // const res = await fetch("http://localhost:5000/generate", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json; charset=UTF-8",
    //   },
    // })
    //   .then((response) => response.json())
    //   .then((json) => {
    //     console.log(json, "json answer");
    //     return {
    //       status: "ok",
    //       data: json,
    //     };
    //   });

    // return res;
  } catch (err) {
    return {
      status: "error",
      data: "Error fetching data from source.",
    };
  }
}
