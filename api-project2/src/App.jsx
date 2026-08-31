import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [quotes, setQuotes] = useState([]);

  const getQuotes = async () => {
    try {
      const response = await fetch("https://dummyjson.com/quotes");
      const data = await response.json();

      setQuotes(data.quotes);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  console.log(quotes);

  useEffect(() => {
    getQuotes();
  }, []);

  return (
    <div className="container">
      <h1>My Quotes</h1>

      <div className="quote-container">
        {quotes.map((quote) => (
          <div className="card" key={quote.id}>
            <div className="card-content">
              <h2>"{quote.quote}"</h2>

              <p>— {quote.author}</p>

              {/* <button>View Quote</button> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;