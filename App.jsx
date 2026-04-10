import { useEffect, useState } from "react";

const quotes = [
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Don’t let yesterday take up too much of today.", author: "Will Rogers" },
  { text: "It’s not whether you get knocked down, it’s whether you get up.", author: "Vince Lombardi" },
  { text: "If you are working on something exciting, it will keep you motivated.", author: "Steve Jobs" }
];

export default function App() {
  const [quote, setQuote] = useState({ text: "", author: "" });

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  useEffect(() => {
    getRandomQuote(); // initial load
  }, []);

  return (
    <div id="quote-box" style={styles.wrapper}>
      <div id="text" style={styles.text}>
        "{quote.text}"
      </div>

      <div id="author" style={styles.author}>
        - {quote.author}
      </div>

      <button id="new-quote" onClick={getRandomQuote} style={styles.button}>
        New Quote
      </button>

      <a
        id="tweet-quote"
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
          `"${quote.text}" - ${quote.author}`
        )}`}
        target="_blank"
        rel="noreferrer"
        style={styles.tweet}
      >
        Tweet Quote
      </a>
    </div>
  );
}

const styles = {
  wrapper: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center"
  },
  text: {
    fontSize: "24px",
    marginBottom: "10px"
  },
  author: {
    fontSize: "18px",
    marginBottom: "20px"
  },
  button: {
    padding: "10px 20px",
    marginBottom: "10px",
    cursor: "pointer"
  },
  tweet: {
    color: "blue",
    textDecoration: "none"
  }
};
