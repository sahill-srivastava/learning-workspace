import { useEffect, useRef, useState } from "react";
import { connectServer } from "../../hooks/useWebsocket";

const Window = ({ inputName }) => {
  const bottomRef = useRef(null);
  const [text, setText] = useState("");
  const [inputText, setInputText] = useState("");
  const socketRef = useRef(null);
  const [guest, setGuest] = useState("");
  const [messages, setMessages] = useState([]);

  //Listening server
  useEffect(() => {
    socketRef.current = connectServer();

    //connecting server
    socketRef.current.addEventListener("open", () => {
      console.log("Connected to server!");

      socketRef.current.send(
        JSON.stringify({
          type: "register",
          username: inputName,
        }),
      );
    });

    //Receive messages
    socketRef.current.addEventListener("message", (event) => {
      const data = JSON.parse(event.data);
      // console.log("data: ", data);

      if (data.type === "notification") {
        setGuest(data.message);
        setTimeout(() => setGuest(""), 2000);
      }

      if (data.type === "chat") {
        setMessages((prev) => [...prev, data]);
      }
    });

    //error
    socketRef.current.addEventListener("error", (error) => {
      console.log("WebSocket error:", error);
    });

    //connection close
    socketRef.current.addEventListener("close", (event) => {
      console.log("Connection closed:", event.code, event.reason);
    });

    return () => {
      socketRef.current.close();
      socketRef.current = null;
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behaviour: "smooth" });
  }, []);

  const handleSendBtn = () => {
    const trimmed = text.trim();

    if (!trimmed) return;

    if (socketRef.current.readyState === WebSocket.OPEN) {
      const messageData = {
        id: Date.now(),
        type: "chat",
        from: inputName,
        text: trimmed,
      };

      socketRef.current.send(JSON.stringify(messageData));

      setMessages((prev) => [...prev, messageData]);

      setText("");
    }
  };

  return (
    <div className="bg-white rounded-2xl mx-auto">
      {/* Navbar */}
      <div className="p-5 shadow-lg">
        <h1 className="text-center text-2xl capitalize">
          Welcome, {inputName}
        </h1>
        {guest && (
          <div className="text-sm text-zinc-400 text-center capitalize">
            {guest}
          </div>
        )}
      </div>
      {/* Chats*/}
      <div className="flex flex-col gap-3 p-5 max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-[#3b6064]">
        <div className="chat flex flex-col gap-3 text-white">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-5 ${
                msg.from === inputName ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`${msg.from === inputName ? "bg-green-800/70" : "bg-black/40"} w-[50%]  rounded-2xl p-4`}
              >
                <div className="text-sm text-amber-300">{msg.from}</div>

                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div ref={bottomRef}></div>
      </div>
      {/* InputBox */}
      <div className="w-full p-5 border-t-1 border-zinc-300 text-white  flex gap-2">
        <input
          onChange={(e) => setText(e.target.value)}
          value={text}
          className=" flex-1 px-4 outline-none border border-black/20 rounded-2xl placeholder:text-zinc-300 text-zinc-800 caret-green-700"
          type="text"
          placeholder="Type a message..."
        />
        <button
          onClick={handleSendBtn}
          className="bg-green-600/70 hover:bg-green-400/70 px-8 py-1 rounded-2xl active:scale-95"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Window;
