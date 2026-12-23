import { useEffect, useRef } from "react";
import { connectServer } from "../socket/socket";

const ChatWindow = () => {
  const bottomRef = useRef(null);

  //connection & Listening
  useEffect(() => {
    const socket = connectServer();

    socket.on("connect", () => {
        console.log("Connected", socket.id);
    })

    return () => {
        socket.disconnect();
    }
  }, [])

  //scroll
  useEffect(() => {
    bottomRef.current.scrollIntoView({
      behaviour: "smooth",
    });
  }, []);
  return (
    <div className="w-full max-h-[550px] h-[500px]  flex flex-col">
      {/* Chats */}
      <div className="chat-container flex-1 p-6 overflow-y-scroll scrollbar-thumb-green-900">
        <div className="chat flex flex-col gap-2">
          <div className="flex items-center justify-start">
            <div className="w-[50%] bg-green-500/20 rounded-2xl p-2.5">
              Hii adfdd
            </div>
          </div>
          <div className="w-full flex items-center justify-end">
            <div className="w-[50%]  bg-green-500/80 rounded-2xl p-2.5">
              Hii tinku
            </div>
          </div>
        </div>
        <div className="chat flex flex-col gap-2">
          <div className="flex items-center justify-start">
            <div className="w-[50%] bg-green-500/20 rounded-2xl p-2.5">
              Hii adfdd
            </div>
          </div>
          <div className="w-full flex items-center justify-end">
            <div className="w-[50%]  bg-green-500/80 rounded-2xl p-2.5">
              Hii tinku
            </div>
          </div>
        </div>
        <div className="chat flex flex-col gap-2">
          <div className="flex items-center justify-start">
            <div className="w-[50%] bg-green-500/20 rounded-2xl p-2.5">
              Hii adfdd
            </div>
          </div>
          <div className="w-full flex items-center justify-end">
            <div className="w-[50%]  bg-green-500/80 rounded-2xl p-2.5">
              Hii tinku
            </div>
          </div>
        </div>
        <div className="chat flex flex-col gap-2">
          <div className="flex items-center justify-start">
            <div className="w-[50%] bg-green-500/20 rounded-2xl p-2.5">
              Hii adfdd
            </div>
          </div>
          <div className="w-full flex items-center justify-end">
            <div className="w-[50%]  bg-green-500/80 rounded-2xl p-2.5">
              Hii tinku
            </div>
          </div>
        </div>
        <div className="chat flex flex-col gap-2">
          <div className="flex items-center justify-start">
            <div className="w-[50%] bg-green-500/20 rounded-2xl p-2.5">
              Hii adfdd
            </div>
          </div>
          <div className="w-full flex items-center justify-end">
            <div className="w-[50%]  bg-green-500/80 rounded-2xl p-2.5">
              Hii tinku
            </div>
          </div>
        </div>
        <div className="chat flex flex-col gap-2">
          <div className="flex items-center justify-start">
            <div className="w-[50%] bg-green-500/20 rounded-2xl p-2.5">
              Hii adfdd
            </div>
          </div>
          <div className="w-full flex items-center justify-end">
            <div className="w-[50%]  bg-green-500/80 rounded-2xl p-2.5">
              Hii tinku
            </div>
          </div>
        </div>
        <div className="chat flex flex-col gap-2">
          <div className="flex items-center justify-start">
            <div className="w-[50%] bg-green-500/20 rounded-2xl p-2.5">
              Hii adfdd
            </div>
          </div>
          <div className="w-full flex items-center justify-end">
            <div className="w-[50%]  bg-green-500/80 rounded-2xl p-2.5">
              Hii tinku
            </div>
          </div>
        </div>
        <div ref={bottomRef}></div>
      </div>

      {/* Input box */}
      <div className="w-full flex gap-4 p-6  border-t-1 border-black/10">
        <input
          className="flex-1 border border-black/10 rounded-2xl px-4 py-1 focus:outline-none"
          placeholder="Type message here..."
          type="text"
        />
        <button className="px-6 py-1 rounded bg-green-900 text-white active:scale-95">
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
