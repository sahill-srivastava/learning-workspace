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
  const [isUserPresent, setIsUserPresent] = useState(false);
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

  //connection & Listening
  useEffect(() => {
    socketRef.current = connectServer();

    socketRef.current.on("connect", () => {
      socketRef.current.emit("join-user", registeredUser);
    });

    socketRef.current.on("active-users", (users) => {
      const userPresent = users.find((u) => u.username === registeredUser);

      if (!userPresent) return;
      setIsUserPresent(true);

      const updatedUser = users.filter(
        (user) => user.username !== registeredUser,
      );
      setActiveUsers(updatedUser);
    });

    socketRef.current.on("new-message", (messages) => {
      setMessages((prev) => [...prev, messages]);
    });

    socketRef.current.on("conversation-loaded", (convos) => {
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
        {isUserClicked && isUserPresent ? (
          <ChatWindow {...chatWindowProps} />
        ) : (
          <WelcomeChat registeredUser={registeredUser} />
        )}
      </div>
    </div>
  );
};

export default Window;
