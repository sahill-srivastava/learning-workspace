import { useState } from "react";

const JoinChat = ({ setIsLoggedIn, setRegisteredUser }) => {
    const [inputName, setInputName] = useState("")

    const handleRegisteredUser = () => {
        if(!inputName) return;
        setRegisteredUser(inputName.trim());
        setIsLoggedIn(true)
    }

  return (
    <div className="min-w-[300px] bg-white px-4 py-6 rounded-2xl flex flex-col gap-4">
        <h1 className="text-center text-3xl font-medium mb-2.5">Register Name</h1>
        <input 
        value={inputName}
        onChange={(e) => setInputName(e.target.value)}
        className="focus:outline-none px-4 py-1 border border-black/10 rounded-lg w-full" type="text" placeholder="Enter you name..." />
        <button onClick={handleRegisteredUser} className="w-full bg-black/80 text-white py-1 rounded active:scale-95">Enter</button>
    </div>
  );
};

export default JoinChat;
