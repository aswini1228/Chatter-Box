
function ChatHeader({ name, status }) {
  return (
    <div className="chat-header">
      <div className="avatar">
        {name.charAt(0)}
      </div>

      <div>
        <h3>{name}</h3>
        <p>{status}</p>
      </div>
    </div>
  );
}

export default ChatHeader;
