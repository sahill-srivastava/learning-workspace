const Login = ({ setIsLogin, inputName, setInputName }) => {
  const handleClick = () => {
    const trimmed = inputName.trim();
    if(!trimmed) return;
    setInputName(trimmed);
    setIsLogin(true);
  };
  return (
    <div className="bg-white rounded-2xl py-10 px-5">
      <h1 className="text-3xl font-medium text-center mb-5">Register Name</h1>
      <div className="flex  gap-2">
        <input
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          className="flex-1 border border-black/10 px-3 rounded outline-none"
          type="text"
          placeholder="Enter your name..."
        />
        <button
          onClick={handleClick}
          className="w-full bg-black/80 active:scale-95 text-white px-4 py-1 rounded"
        >
          Join
        </button>
      </div>
    </div>
  );
};

export default Login;
