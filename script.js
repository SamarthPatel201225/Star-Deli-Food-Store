body {
  font-family: Arial, sans-serif;
  margin: 0;
  background: #fafafa;
  color: #222;
}

.hero {
  background: #c62828;
  color: white;
  text-align: center;
  padding: 40px 20px;
}

.hero h1 { margin: 0 0 8px; font-size: 2.4rem; }
.hero p { margin: 4px 0; font-size: 1.1rem; }

main { max-width: 900px; margin: auto; padding: 20px; }

.notice {
  background: #fff3cd;
  border: 1px solid #ffe08a;
  padding: 10px;
  border-radius: 6px;
  text-align: center;
}

.products {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}

.card {
  background: white;
  border-radius: 8px;
  padding: 16px;
  text-align: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.card .emoji { font-size: 3rem; }
.card h3 { margin: 8px 0; font-size: 1.05rem; }
.card .price { font-weight: bold; margin-bottom: 10px; }

button {
  background: #c62828;
  color: white;
  border: none;
  padding: 10px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.95rem;
}

button:hover { background: #a31f1f; }

.cart {
  margin-top: 30px;
  background: white;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.cart li {
  margin-bottom: 8px;
}

.cart li button {
  padding: 3px 8px;
  margin-left: 8px;
  font-size: 0.8rem;
}

.total { font-size: 1.2rem; font-weight: bold; }

footer {
  text-align: center;
  padding: 20px;
  color: #666;
}
