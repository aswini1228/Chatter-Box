
function Layout({ sidebar, header, children }) {
  return (
    <div className="app-layout">
      {sidebar}

      <div className="chat-area">
        {header}
        <div className="messages-area">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Layout;
