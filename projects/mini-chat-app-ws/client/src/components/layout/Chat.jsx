import { useEffect, useRef } from "react";

const Chat = () => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behaviour: "smooth" });
  }, []);

  return (
    <div className="p-5 ">
      <div className="flex flex-col gap-3 max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-[#3b6064]">
        <div className="chat flex flex-col gap-3 text-white">
          <div className="flex gap-5 justify-start">
            <div className="w-[50%] bg-[#3b6064] rounded-2xl p-4">
              Hii Sahil...
            </div>
          </div>
          <div className="flex gap-5 justify-end">
            <div className="w-[50%] bg-green-400/60 rounded-2xl p-4">
              Hello Rahul
            </div>
          </div>
        </div>
        <div className="chat flex flex-col gap-3 text-white">
          <div className="flex gap-5 justify-start">
            <div className="w-[50%] bg-[#3b6064] rounded-2xl p-4">
              Hii Sahil...
            </div>
          </div>
          <div className="flex gap-5 justify-end">
            <div className="w-[50%] bg-green-400/60 rounded-2xl p-4">
              Hello Rahul
            </div>
          </div>
        </div>
        <div className="chat flex flex-col gap-3 text-white">
          <div className="flex gap-5 justify-start">
            <div className="w-[50%] bg-[#3b6064] rounded-2xl p-4">
              Hii Sahil...
            </div>
          </div>
          <div className="flex gap-5 justify-end">
            <div className="w-[50%] bg-green-400/60 rounded-2xl p-4">
              Hello Rahul
            </div>
          </div>
        </div>
        <div className="chat flex flex-col gap-3 text-white">
          <div className="flex gap-5 justify-start">
            <div className="w-[50%] bg-[#3b6064] rounded-2xl p-4">
              Hii Sahil...
            </div>
          </div>
          <div className="flex gap-5 justify-end">
            <div className="w-[50%] bg-green-400/60 rounded-2xl p-4">
              Hello Rahul
            </div>
          </div>
        </div>
        <div className="chat flex flex-col gap-3 text-white">
          <div className="flex gap-5 justify-start">
            <div className="w-[50%] bg-[#3b6064] rounded-2xl p-4">
              Hii Sahil...
            </div>
          </div>
          <div className="flex gap-5 justify-end">
            <div className="w-[50%] bg-green-400/60 rounded-2xl p-4">
              Hello Rahul
            </div>
          </div>
        </div>
        <div ref={bottomRef}></div>
      </div>
      <div className="w-full p-2 bg-[#52796f] text-white rounded-2xl flex gap-2">
        <input
          className=" flex-1 px-4 outline-none"
          type="text"
          placeholder="Type a message..."
        />
        <button className="bg-[#2d6a4f] hover:bg-[#2d6a4f]/80 px-8 py-1 rounded-2xl active:scale-95">
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
