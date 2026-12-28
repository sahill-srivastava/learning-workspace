import { useEffect, useRef, useState } from "react";

const ChatWindow = ({
  socketRef,
  guest,
  registeredUser,
  messages,
  selectedConversationId,
}) => {
  const [text, setText] = useState("");
  const bottomRef = useRef(null);

  const currentMessages = messages.filter(
    (message) => message.conversationId === selectedConversationId,
  );

  const handleSendBtn = () => {
    const trimmed = text.trim();

    if (!trimmed) return;

    const msgBody = {
      id: crypto.randomUUID(),
      from: registeredUser,
      to: guest,
      message: trimmed,
    };

    socketRef.current.emit("send-private-message", msgBody);

    setText("");
  };

  //scroll
  useEffect(() => {
    bottomRef.current.scrollIntoView({
      behaviour: "smooth",
    });
  }, []);
  return (
    <div className="w-full max-h-[550px] h-[500px]  flex flex-col">
      {/* Chats */}
      <div className="chat-container flex-1 flex flex-col gap-4 p-6 overflow-y-scroll scrollbar-thumb-green-900">
        {currentMessages.length > 0 &&
          currentMessages.map((m) => {
            return (
              <div key={m.id} className="chat flex flex-col gap-2">
                <div
                  className={`w-full flex items-center ${m.from === registeredUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`w-[50%] ${m.from === registeredUser ? "bg-green-500/80" : "bg-green-500/20"} rounded-2xl p-2.5`}
                  >
                    {m.message}
                  </div>
                </div>
              </div>
            );
          })}

        <div ref={bottomRef}></div>
      </div>

      {/* Input box */}
      <div className="w-full flex gap-4 p-6  border-t-1 border-black/10">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 border border-black/10 rounded-2xl px-4 py-1 focus:outline-none"
          placeholder="Type message here..."
          type="text"
        />
        <button
          onClick={handleSendBtn}
          className="px-6 py-1 rounded bg-green-900 text-white active:scale-95"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
