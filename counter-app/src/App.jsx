import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  const increase = () => setCount((prev) => prev + 1);
  const decrease = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="app">
      <h1>Interactive Counter & Message App</h1>

      {/* Counter Section */}
      <section className="counter-section">
        <h2>Counter</h2>
        <p className="count-display">{count}</p>
        <div className="button-group">
          <button onClick={increase}>Increase</button>
          <button onClick={decrease}>Decrease</button>
          <button onClick={reset} className="reset-btn">Reset</button>
        </div>

        {/* Conditional Rendering */}
        {count >= 5 && (
          <p className="goal-message">🎉 Goal Reached!</p>
        )}
      </section>

      {/* Input Section */}
      <section className="input-section">
        <h2>Custom Message</h2>
        <input
          type="text"
          placeholder="Type your message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        {message && (
          <p className="live-message">Your message: <strong>{message}</strong></p>
        )}
      </section>
    </div>
  );
}

export default App;
