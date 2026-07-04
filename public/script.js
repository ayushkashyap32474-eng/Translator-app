const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const fromLang = document.getElementById("fromLang");
const toLang = document.getElementById("toLang");

const translateBtn = document.getElementById("translateBtn");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const swapBtn = document.getElementById("swapBtn");

const loading = document.getElementById("loading");

// Translate
translateBtn.addEventListener("click", async () => {

    const text = inputText.value.trim();

    if (!text) {
        alert("Please enter some text.");
        return;
    }

    loading.style.display = "block";
    outputText.value = "";

    try {

        const response = await fetch("/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text,
                from: fromLang.value,
                to: toLang.value
            })
        });

        const data = await response.json();

        if (data.translatedText) {
            outputText.value = data.translatedText;
        } else {
            outputText.value = "Translation failed.";
        }

    } catch (err) {

        console.error(err);
        outputText.value = "Server Error.";

    }

    loading.style.display = "none";

});

// Swap Languages
swapBtn.addEventListener("click", () => {

    let temp = fromLang.value;
    fromLang.value = toLang.value;
    toLang.value = temp;

    temp = inputText.value;
    inputText.value = outputText.value;
    outputText.value = temp;

});

// Copy
copyBtn.addEventListener("click", () => {

    if (outputText.value === "") return;

    navigator.clipboard.writeText(outputText.value);

    copyBtn.innerHTML = "Copied ✓";

    setTimeout(() => {

        copyBtn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy`;

    },1500);

});

// Clear
clearBtn.addEventListener("click",()=>{

    inputText.value="";
    outputText.value="";

});