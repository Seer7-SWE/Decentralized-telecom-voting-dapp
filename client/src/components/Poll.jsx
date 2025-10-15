import React, { useState } from "react";
import api from "../api";

export default function Poll({ poll, token, onVoted }) {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  async function handleVote() {
    setErr(null);
    if (!token) {
      setErr("Please login to vote (telecom)");
      return;
    }
    setLoading(true);
    try {
      await api.vote(token, poll.id);
      await onVoted();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ border: '1px solid #ddd', padding: 12, marginBottom: 8 }}>
      <h4>{poll.title}</h4>
      <div>Votes: {poll.voteCount}</div>
      <button onClick={handleVote} disabled={loading}>
        {loading ? "Voting..." : "Vote"}
      </button>
      {err && <div style={{ color: 'red' }}>{err}</div>}
    </div>
  );
}
