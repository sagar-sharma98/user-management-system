const MessageBox = ({ text, type = "info" }) => {
  if (!text) {
    return null;
  }

  return (
    <div className={`message-box ${type}`}>
      <span className="message-dot"></span>
      <span>{text}</span>
    </div>
  );
};

export default MessageBox;
