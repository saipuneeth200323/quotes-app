// App.js
import React, { useEffect, useState } from 'react';

function App() {
  const [quote, setQuote] = useState('Loading...');

  const fetchQuote = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/quote');
      const data = await res.json();
      setQuote(data.text);
    } catch (err) {
      setQuote('Failed to load quote.');
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2>Quote of the Day:</h2>
        <p style={styles.quote}>{quote}</p>
        <button style={styles.button} onClick={fetchQuote}>New Quote</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    width: '100vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(to right, #74ebd5, #acb6e5)',
    padding: '20px',
    boxSizing: 'border-box'
  },
  card: {
    background: '#ffffffdd',
    borderRadius: '20px',
    padding: '40px',
    maxWidth: '700px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
    textAlign: 'center'
  },
  quote: {
    fontSize: '2rem',
    marginBottom: '20px',
    color: '#003366',
    fontWeight: '600'
  },
  author: {
    fontSize: '1.2rem',
    fontStyle: 'italic',
    marginBottom: '30px',
    color: '#333'
  },
  button: {
    padding: '12px 24px',
    fontSize: '1rem',
    backgroundColor: '#0077cc',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  buttonHover: {
    backgroundColor: '#005fa3'
  }
};

export default App;

