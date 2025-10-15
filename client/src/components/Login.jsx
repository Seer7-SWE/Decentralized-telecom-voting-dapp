import React, { useState } from "react";
import api from "../api";

export default function Login({ onLogin }) {
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");

  async function handleLogin() {
    try {
      const res = await api.login(phone);
      onLogin(res.token);
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div>
      <h3>Mock Telecom Login</h3>
      <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Enter phone number" />
      <button onClick={handleLogin}>Login</button>
      {err && <div style={{ color: 'red' }}>{err}</div>}
    </div>
  );
}
