
function MessageBubble({ text, sender, time }) {
  return (
    <div className={`message-row ${sender === "me" ? "sent" : "received"}`}>
      <div className="message-bubble">
        <p>{text}</p>
        <span>{time}</span>
      </div>
    </div>
  );
}

export default MessageBubble;
