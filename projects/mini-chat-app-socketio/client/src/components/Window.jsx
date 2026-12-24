import { useEffect, useState } from "react";
import ChatSidebar from "./ChatSidebar";
import ChatWindow from "./ChatWindow";
import Navbar from "./Navbar";
import { connectServer } from "../socket/socket";
import WelcomeChat from "./WelcomeChat";

const Window = ({ registeredUser }) => {
  const [activeUsers, setActiveUsers] = useState([]);
  const [isUserClicked, setIsUserClicked] = useState(false);

  //connection & Listening
  useEffect(() => {
    const socket = connectServer();

    socket.on("connect", () => {
      console.log("Connected", socket.id);
      socket.emit("join-user", registeredUser);
    });

    socket.on("active-users", (users) => {
      // console.log("active userss:", users)
      const updatedUser = users.filter(
        (user) => user.username !== registeredUser,
      );
      // console.log("updated users:", updatedUser)
      setActiveUsers(updatedUser);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div className="bg-white min-w-[50%]">
      <Navbar registeredUser={registeredUser} />
      <div className="grid grid-cols-[30%_1fr]">
        <ChatSidebar activeUsers={activeUsers} setIsUserClicked={setIsUserClicked} />
        {isUserClicked ? <ChatWindow  /> : <WelcomeChat registeredUser={registeredUser} />}
      </div>
    </div>
  );
};

export default Window;
