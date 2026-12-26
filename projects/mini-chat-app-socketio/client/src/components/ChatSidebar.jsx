
const ChatSidebar = ({
  activeUsers,
  setIsUserClicked,
  setGuest,
  socketRef,
  registeredUser,
}) => {
  // const hasClicked = useRef(false);

  const handleClick = (u) => {
    setIsUserClicked(true);
    setGuest(u.username);
    // console.log(u);

    const convBody = {
      type: "private",
      participants: [registeredUser, u.username],
    };
    socketRef.current.emit("join-conversation", convBody);
  };
  // console.log("activeUser: ", activeUsers);
  return (
    <div className="bg-green-900/80 text-white p-2">
      <div className="text-center text-green-400">Active Users </div>
      <ul className="my-6 flex flex-col gap-4">
        {activeUsers?.length > 0 &&
          activeUsers.map((u) => {
            return (
              <li
                key={u.id}
                onClick={() => handleClick(u)}
                className="w-full p-2.5 text-lg hover:bg-green-900/20 rounded-lg"
              >
                {u.username}
              </li>
            );
          })}
      </ul>
    </div>
  );
};

export default ChatSidebar;
