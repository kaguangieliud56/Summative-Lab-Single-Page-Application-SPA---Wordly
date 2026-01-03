const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const output = document.getElementById("output");

form.addEventListener("submit", (e) => {
    e.preventDefault();
  const word = input.value.trim();
  output.innerHTML = "";

  if (!word) {
    output.innerHTML = "<p class='error'>Please enter a word.</p>";
    return;
  }
fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then((response) => {
      if (!response.ok) throw new Error("Word not found");
      return response.json();
    })
    .then((data) => displayResult(data[0]))
    .catch(() => {
      output.innerHTML = "<p class='error'>Word not found. Try another word.</p>";
    });
});

function displayResult(data) {
    const word = data.word;
    const phonetic = data.phonetics?.[0]?.text || "";
     const audio = data.phonetics?.[0]?.audio || "";

  const meaning = data.meanings[0];
  const definition = meaning.definitions[0].definition;
  const synonyms = meaning.definitions[0].synonyms || [];

output.innerHTML = `
    <div class="word">${word}</div>
    <div class="phonetic">${phonetic}</div>
    ${audio ? `<audio controls src="${audio}"></audio>` : ""}
    <div class="definition"><strong>Definition:</strong> ${definition}</div>
     <div class="synonyms"><strong>Synonyms:</strong> ${
    synonyms.length ? synonyms.join(", ") : "None"
}</div>
`;
}
