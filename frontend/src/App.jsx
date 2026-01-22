import { useEffect, useState } from "react";
import { io } from 'socket.io-client'
const socket = io(`http://${window.location.hostname}:5000`)
function App() {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([])

  useEffect(() => {
    socket.on('spit_back', (data) => {
      setChatHistory((previousChat) => [...previousChat, data])
    })
    return () => socket.off('spit_back')
  }, [])

  const sendMessage = (e) => {
    e.preventDefault();
    if (message !== "") {
      socket.emit('chat_message', message)
      setMessage("")
    }
  }
  return (
    <>
      <div >
        <div style={{ padding: '20px' }}className="screen">
          <h1>Local Network Chat</h1>

          {/* 3. DISPLAY: Showing the messages */}
          <div className="chat-window" >
            {chatHistory.map((msg, index) => (
              <p key={index} className="chat-bubble">{msg}</p>
            ))}
          </div>

          {/* 4. INPUT: Taking user text */}
          <form onSubmit={sendMessage} className="message-form">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
            />
            <button type="submit">Send</button>
          </form>
        </div>
      </div>
    </>
  )
}
export default App