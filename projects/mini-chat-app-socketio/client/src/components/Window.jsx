import { useEffect, useRef, useState } from "react";
import ChatSidebar from "./ChatSidebar";
import ChatWindow from "./ChatWindow";
import Navbar from "./Navbar";
import { connectServer } from "../socket/socket";
import WelcomeChat from "./WelcomeChat";

const Window = ({ registeredUser }) => {
  const [messages, setMessages] = useState([]);
  const [selectedConversationId, setSelectedConversationId] = useState(null);
  const [activeUsers, setActiveUsers] = useState([]);
  const [guest, setGuest] = useState("");
  const [isUserClicked, setIsUserClicked] = useState(false);
  const socketRef = useRef(null);



  const chatWindowProps = {
    socketRef,
    guest,
    registeredUser,
    messages,
    selectedConversationId,
  };

  const chatSidebarProps = {
    activeUsers,
    setIsUserClicked,
    setGuest,
    socketRef,
    registeredUser,
  };

  useEffect(() => {
    console.log("messages: ", messages);
  }, [messages]);

  //connection & Listening
  useEffect(() => {
    socketRef.current = connectServer();

    socketRef.current.on("connect", () => {
      console.log("Connected", socketRef.current.id);
      socketRef.current.emit("join-user", registeredUser);
    });

    socketRef.current.on("active-users", (users) => {
      // console.log("active userss:", users)
      const updatedUser = users.filter(
        (user) => user.username !== registeredUser,
      );
      // console.log("updated users:", updatedUser)
      setActiveUsers(updatedUser);
    });

    socketRef.current.on("new-message", (messages) => {
      console.log("messages received: ", messages);
      setMessages((prev) => [...prev, messages]);
      // setIsUserClicked(true)
    });

    socketRef.current.on("conversation-loaded", (convos) => {
      console.log("convos:", convos);
      setSelectedConversationId(convos.id);
    });

    return () => {
      socketRef.current.off("connect");
      socketRef.current.off("active-users");
      socketRef.current.disconnect();
      socketRef.current = null;
    };
  }, []);

  return (
    <div className="bg-white min-w-[50%]">
      <Navbar registeredUser={registeredUser} />
      <div className="grid grid-cols-[30%_1fr]">
        <ChatSidebar {...chatSidebarProps} />
        {isUserClicked ? (
          <ChatWindow {...chatWindowProps} />
        ) : (
          <WelcomeChat registeredUser={registeredUser} />
        )}
      </div>
    </div>
  );
};

export default Window;
