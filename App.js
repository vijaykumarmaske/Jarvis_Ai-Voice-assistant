import React, { useState, useEffect } from "react";
import Particles from "react-tsparticles";
import axios from "axios";

const App = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // Text to Speech
  const speak = (text) => {
    const synth = window.speechSynthesis;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "hi-IN"; // auto handle hindi/marathi/english mix
    synth.speak(utter);
  };

  // Voice Recognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "hi-IN"; // multi-language supported (Hindi/Marathi/English mix)

    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript;
      handleSend(transcript);
    };

    recognition.start();
  }, []);

  // Send message to backend
  const handleSend = async (msg) => {
    if (!msg && !input) return;
    const message = msg || input;

    setMessages((prev) => [...prev, { sender: "user", text: message }]);
    setInput("");

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        message,
      });
      const reply = res.data.reply;

      setMessages((prev) => [...prev, { sender: "jarvis", text: reply }]);
      speak(reply);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "jarvis", text: "Error connecting to server." },
      ]);
    }
  };

  return (
    <div className="h-screen w-screen bg-black text-white flex flex-col items-center justify-center relative">
      {/* Particles Background */}
      <Particles
        options={{
          background: { color: "#000" },
          particles: {
            number: { value: 80 },
            color: { value: "#00ffff" },
            links: { enable: true, color: "#00ffff" },
            move: { enable: true, speed: 1 },
          },
        }}
        className="absolute top-0 left-0 w-full h-full"
      />

      {/* Jarvis Orb */}
      <div className="relative w-32 h-32 mb-6">
        <div className="absolute w-full h-full rounded-full bg-blue-600 animate-ping"></div>
        <div className="absolute w-full h-full rounded-full bg-blue-500 opacity-75"></div>
      </div>

      {/* Chat Box */}
      <div className="w-2/3 bg-white/10 backdrop-blur-md p-4 rounded-xl h-1/2 overflow-y-auto mb-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`my-2 ${
              msg.sender === "user" ? "text-right text-green-400" : "text-left text-blue-400"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input Box */}
      <div className="flex w-2/3">
        <input
          className="flex-grow p-2 rounded-l-lg text-black"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button
          className="bg-blue-600 px-4 rounded-r-lg"
          onClick={() => handleSend()}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default App;
