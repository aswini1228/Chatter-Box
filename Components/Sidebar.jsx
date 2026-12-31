
import ChatListItem from "./ChatListItem";

function Sidebar({ chats, selectedChatId, onSelect }) {
  return (
    <div className="sidebar">
      <h2>Chatter Box</h2>

      <input
        type="text"
        placeholder="Search conversations..."
        className="search-box"
      />

      <h3>Messages</h3>

      {chats.map((chat) => (
        <ChatListItem
          key={chat.id}
          name={chat.name}
          lastMessage={chat.lastMessage}
          time={chat.time}
          active={selectedChatId === chat.id}
          onClick={() => onSelect(chat.id)}
        />
      ))}
    </div>
  );
}

export default Sidebar;
