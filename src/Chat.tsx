import React, { useState, useEffect } from 'react';
import { sendMessageToAPI } from './api';
import { saveMessages, loadMessages } from './storage';

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<string[]>(loadMessages());
  const [input, setInput] = useState<string>('');

  useEffect(() => {
    saveMessages(messages);
  }, [messages]);

  const sendMessage = async () => {
    if (input.trim()) {
      const response = await sendMessageToAPI(input);
      setMessages([...messages, `You: ${input}`, `AI: ${response}`]);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-md p-6 bg-white rounded shadow-md">
        <div className="mb-4 h-64 overflow-y-auto">
          {messages.map((msg, index) => (
            <div key={index} className={`mb-2 p-2 rounded ${index % 2 === 0 ? 'bg-blue-100' : 'bg-green-100'}`}>
              {msg}
            </div>
          ))}
        </div>
        <input
          className="w-full p-2 mb-2 border rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button
          className="w-full p-2 text-white bg-blue-500 rounded"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;