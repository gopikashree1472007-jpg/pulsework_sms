import React, { useState } from "react";

function AIChatbot() {
    const [message, setMessage] = useState("");
    const [chats, setChats] = useState([]);

    const sendMessage = () => {
        if (message.trim() === "") return;

        setChats([...chats, {
            user: message,
            bot: "Hello! I received your message."
        }]);

        setMessage("");
    };

    return (
        <div style={{ padding: "30px", maxWidth: "500px", margin: "auto" }}>

            <h2>AI Chatbot</h2>

            <div style={{
                height: "300px",
                border: "1px solid gray",
                padding: "15px",
                overflowY: "auto"
            }}>

                {chats.map((chat, index) => (
                    <div key={index}>
                        <p><b>You:</b> {chat.user}</p>
                        <p><b>AI:</b> {chat.bot}</p>
                        <hr/>
                    </div>
                ))}

            </div>

            <input
                type="text"
                placeholder="Enter your message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
            />

            <button onClick={sendMessage}>
                Send
            </button>

        </div>
    );
}

export default AIChatbot;
