import { useState } from "react";

export default function AIHelper() {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState([
    { role: "ai", text: "Hi! I am your Python-powered GripMind assistant. What do you need help with?" }
  ]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    // 1. Add user message to the screen immediately
    const newChat = [...chat, { role: "user", text: input }];
    setChat(newChat);
    const userQuery = input;
    setInput(""); 

    try {
      // 2. TALK TO PYTHON: This is the magic bridge
      const response = await fetch("http://127.0.0.1:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userQuery })
      });
      
      const data = await response.json();
      
      // 3. Add Python's real answer to the screen
      setChat([...newChat, { role: "ai", text: data.reply }]);
    } catch (error) {
      // If Python isn't running, show an error
      setChat([...newChat, { role: "ai", text: "Error: Python backend is offline. Make sure backend.py is running!" }]);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">AI Assistant</h2>
      <div className="border p-4 h-64 overflow-y-auto mb-4 bg-gray-50 rounded">
        {chat.map((msg, i) => (
          <div key={i} className={`mb-2 ${msg.role === "user" ? "text-right" : "text-left"}`}>
            <span className={`inline-block p-2 rounded ${msg.role === "user" ? "bg-blue-500 text-white" : "bg-gray-200"}`}>
              {msg.text}
            </span>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          className="flex-1 border p-2 rounded" 
          placeholder="Ask about 3D printing or assembly..."
        />
        <button onClick={handleSend} className="bg-blue-600 text-white px-4 py-2 rounded">
          Send
        </button>
      </div>
    </div>
  );
}