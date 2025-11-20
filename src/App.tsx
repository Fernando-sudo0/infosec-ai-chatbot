import React from 'react';
import logo from './logo.svg';
import './App.css';
import Chat from './Chat';

function App() {
  return (
    <div className="App">
      <h1 className="text-center text-3xl font-bold my-4">OpenAI React Chat</h1>
      <Chat></Chat>
    </div>
  );
}

export default App;
