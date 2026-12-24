const Navbar = ({ registeredUser }) => {
  return (
    <div className="bg-green-900/85 p-4 grid grid-cols-[1fr_80%_1fr] text-white">
      <div className="opacity-0">hii</div>
      <div className="flex-1">
        <h1 className="text-2xl text-center ">Mini Chat App</h1>
      </div>
      <div className="text-end">Hii, {registeredUser}</div>
    </div>
  );
};

export default Navbar;
