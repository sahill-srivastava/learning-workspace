const WelcomeChat = ({ registeredUser }) => {
  return (
    <div className="w-full max-h-[550px] h-[500px]  flex flex-col items-center justify-center gap-2">
      <div className="text-5xl text-zinc-400">Welcome {registeredUser},</div>
      <div className="text-sm text-zinc-400">Start a New Chat with Active Users</div>
    </div>
  );
};

export default WelcomeChat;
