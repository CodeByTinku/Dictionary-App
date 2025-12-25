const url = "https://api.dictionaryapi.dev/api/v2/entries/en/";
const result = document.getElementById("result");
const sound = document.getElementById("sound");

const btn = document.getElementById("search-btn");
btn.addEventListener("click", () => {
  let inpWord = document.getElementById("inp-word").value;
  console.log(inpWord);

  fetch(`${url}${inpWord}`)
    .then((Response) => Response.json())
    .then((data) => {
      const word = data[0].word;
      const phonetics = data[0].phonetics[0]?.text || "";
      const meaning =
        data[0].meanings[0]?.definitions[0]?.definition || "No meaning found.";
      const example =
        data[0].meanings[0]?.definitions[0]?.example || "No example available.";
      console.log(data);

      result.innerHTML = `
        <div class="word">
          <h3>${word}</h3>
          <button onclick="playSound()">
            <img src="volume-up-fill.png" />
          </button>
        </div>
        <div class="details">
          <p>${phonetics}</p>
        </div>
        <p class="word-meaning">
          ${meaning}
        </p>
        <p class="word-example">
          ${example}
        </p>`;
      const audioSrc = data[0].phonetics[0]?.audio || "";
      if (audioSrc) {
        sound.setAttribute(
          "src",
          audioSrc.startsWith("https") ? audioSrc : `https:${audioSrc}`
        );
      } else {
        console.error("No audio available for this word.");
      }
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
      result.innerHTML = "<p>Word not found. Please try again!</p>";
    });
});

function playSound() {
  sound?.play();
  console.log("pressed");

  sound.play();
}
