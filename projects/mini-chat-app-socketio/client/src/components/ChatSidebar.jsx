const ChatSidebar = () => {
  return (
    <div className="bg-green-900/80 text-white p-2">
      <ul className="my-6 flex flex-col gap-4">
        <li className="w-full p-2.5 text-lg hover:bg-green-900/20 rounded-lg">
          Tony
        </li>
        <li className="w-full p-2.5 text-lg hover:bg-green-900/20 rounded-lg">
          John
        </li>
        <li className="w-full p-2.5 text-lg hover:bg-green-900/20 rounded-lg">
          Online Group
        </li>
        <li className="w-full p-2.5 text-lg hover:bg-green-900/20 rounded-lg">
          Peggy
        </li>
        <li className="w-full p-2.5 text-lg hover:bg-green-900/20 rounded-lg">
          Vibhu
        </li>
      </ul>
    </div>
  );
};

export default ChatSidebar;
