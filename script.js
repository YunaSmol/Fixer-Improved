const input = document.getElementById("input");
const output = document.getElementById("output");
const pasteBtn = document.getElementById("paste");
const addChapterBtn = document.getElementById("addChapter");
const chapterCountDown = document.getElementById("chapter_decrease");
const chapterCountDiv = document.getElementById("chapter_count");
const chapterCountUp = document.getElementById("chapter_increase");
const full = document.getElementById("full");
const copy = document.getElementById("copy");
var chapterCount = 1;

function convertText() {
    let inputText = input.value;

    let convertedText = inputText;

    // Trim leading spaces from each line
    convertedText = convertedText
        .split("\n")
        .map((line) => line.trimStart())
        .join("\n");

    // Remove extra blank lines
    convertedText = convertedText.replace(/\n\s*\n/g, "\n");

    // Replace 「」 with []
    convertedText = convertedText.replace(/「/g, "[").replace(/」/g, "]");

    // Replace sequences of 4 or more dots with exactly 3 dots
    convertedText = convertedText.replace(/\.{4,}/g, "...");

    let text = convertedText.trim();

    return text;
}

function updateConvertedText() {
    let convertedText = convertText();
    output.value = convertedText;
}

async function pasteFromClipboard() {
    try {
        const text = await navigator.clipboard.readText();
        input.value = text;
        updateConvertedText();
    } catch (err) {
        console.error("Failed to read clipboard contents: ", err);
    }
}

function decreaseChapterCount() {
    chapterCount = chapterCount - 1;
    chapterCountDiv.textContent = chapterCount;
}
function increaseChapterCount() {
    chapterCount = chapterCount + 1;
    chapterCountDiv.textContent = chapterCount;
}

function clearText() {
    input.value = "";
    updateConvertedText();
}

function setChapterVar() {
    let newChapter = prompt("Set Chapter: ");

    chapterCount = parseInt(newChapter);
    chapterCountDiv.textContent = chapterCount;
}

input.addEventListener("input", updateConvertedText);
pasteBtn.addEventListener("click", pasteFromClipboard);
chapterCountDown.addEventListener("click", decreaseChapterCount);
chapterCountUp.addEventListener("click", increaseChapterCount);
chapterCountDiv.addEventListener("click", setChapterVar);

function addChapter() {
    let content = output.value;
    let chapter = chapterCount;

    // Split content into paragraphs by double line breaks or single line breaks
    let paragraphs = content.split(/\n+/).filter((p) => p.trim() !== "");

    // Wrap each paragraph in a styled <p> tag
    let formattedContent = paragraphs
        .map(
            (p) => `
    <p style="
      padding-top: 0pt;
      padding-bottom: 12pt;
      line-height: 1.15;
      font-size: 15pt;
      font-family: 'Times New Roman';
      color: #222222;
      font-weight: 400;
      text-align: left;
      text-decoration: none;
      vertical-align: baseline;
      font-style: normal;
      margin-bottom: 12pt;
    ">${p}</p>
  `
        )
        .join("");

    let html = `
    <h2 id="h.bi26j1oyti14" style="
      border-right-style: solid;
      padding-top: 0pt;
      border-top-width: 0pt;
      border-right-width: 0pt;
      padding-left: 0pt;
      padding-bottom: 24pt;
      line-height: 1.35;
      border-left-width: 0pt;
      border-top-style: solid;
      border-left-style: solid;
      border-bottom-width: 0pt;
      border-bottom-style: solid;
      orphans: 2;
      widows: 2;
      text-align: center;
      padding-right: 0pt;
    ">
      <span style="
        color: #222222;
        font-weight: 700;
        font-size: 20pt;
        font-family: 'Roboto';
        text-decoration: none;
        vertical-align: baseline;
        font-style: normal;
      ">Chapter ${chapter}</span>
    </h2>
    ${formattedContent}
  `;
    input.value = "";
    output.value = "";
    full.insertAdjacentHTML("beforeend", html);
}

async function copyFullContent() {
    try {
        await navigator.clipboard.write([
            new ClipboardItem({
                "text/html": new Blob([full.innerHTML], {
                    type: "text/html",
                }),
            }),
        ]);
    } catch (err) {
        console.error("Copy failed:", err);
        alert("Copy failed. Try using Chrome or Edge for best results.");
    }
}

addChapterBtn.addEventListener("click", addChapter);
copy.addEventListener("click", copyFullContent);
