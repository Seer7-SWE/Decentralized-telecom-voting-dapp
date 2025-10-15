import React, { useEffect, useState } from "react";
import Login from "./components/Login";
import PollList from "./components/PollList";
import api from "./api";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [polls, setPolls] = useState([]);

  async function fetchPolls() {
    const res = await api.getPolls();
    setPolls(res.polls);
  }

  useEffect(() => {
    fetchPolls();
  }, []);

  return (
    <div style={{ padding: 24, fontFamily: 'Inter, sans-serif' }}>
      <h1>Decentralized Voting (No Wallets)</h1>
      {!token && <Login onLogin={(t) => { localStorage.setItem('token', t); setToken(t); }} />}
      {token && <div>
        <p>Logged in</p>
        <button onClick={() => { localStorage.removeItem('token'); setToken(null); }}>Logout</button>
      </div>}
      <hr />
      <PollList polls={polls} token={token} onVoted={fetchPolls} />
    </div>
  );
}
