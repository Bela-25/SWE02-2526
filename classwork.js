// Classwork 02 - Quotes API Integration

const button = document.getElementById("getQuote");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");

async function getQuote() {
  quoteText.textContent = "Loading...";
  quoteAuthor.textContent = "";

  // ✅ CORRECT URL AND HOST
  const url = "https://quotes-api12.p.rapidapi.com/quotes";

  const options = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "x-rapidapi-key": "ed238673d6msh7745ff863e777f9p10c125jsnfd4e208e44e4",
      "x-rapidapi-host": "quotes-api12.p.rapidapi.com"
    }
  };

  try {
    const response = await fetch(url, options);
    const data = await response.json();

    console.log("Full Response:", data); // Press F12 to see this

    // Handle if response is an array or object
    let quote, author;

    if (Array.isArray(data)) {
      // If response is a list, pick a random one
      const random = data[Math.floor(Math.random() * data.length)];
      quote = random.quote || random.text || random.content || random.body;
      author = random.author || random.name || random.by || "Unknown";
    } else {
      quote = data.quote || data.text || data.content || data.body;
      author = data.author || data.name || data.by || "Unknown";
    }

    quoteText.textContent = `"${quote}"`;
    quoteAuthor.textContent = `— ${author}`;

  } catch (error) {
    quoteText.textContent = "Error loading quote. Try again!";
    console.error("API Error:", error);
  }
}

getQuote();
button.addEventListener("click", getQuote);