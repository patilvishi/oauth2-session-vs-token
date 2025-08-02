import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [response, setResponse] = useState('');

  const login = async () => {
    try {
      const res = await axios.post('http://localhost:8081/auth/login', {
        username,
        password
      });
      setToken(res.data.token);
      alert('Login successful! Token stored.');
    } catch (err) {
      console.error(err);
      alert('Login failed!');
    }
  };

  const callProtectedApi = async () => {
    try {
      const res = await axios.get('http://localhost:8081/protected', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setResponse(res.data);
    } catch (err) {
      setResponse('Error: Unauthorized or invalid token');
    }
  };

  return (
    <div style={{ padding: 40, fontFamily: 'Arial' }}>
      <h2>🔐 JWT Auth Demo</h2>

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Username"
          onChange={e => setUsername(e.target.value)}
          style={{ marginRight: 10 }}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />
        <button onClick={login} style={{ marginLeft: 10 }}>Login</button>
      </div>

      <div style={{ marginBottom: 20 }}>
        <button onClick={callProtectedApi} disabled={!token}>Call Protected API</button>
      </div>

      <div>
        <strong>JWT:</strong>
        <p style={{ wordBreak: 'break-all' }}>{token || 'Not Logged In'}</p>
      </div>

      <div>
        <strong>API Response:</strong>
        <p>{response}</p>
      </div>
    </div>
  );
}

export default App;
