import userAvatar from "../../assets/user.png";

const Sidebar = () => {
  return (
    <div className="p-5 text-[#cfe1b9] border-e-1 border-white/10 flex flex-col gap-5">
      <div className="flex gap-2 items-center">
        <img className="w-8" src={userAvatar} alt="user" />
        <div className="text-base">Rahul</div>
      </div>
      <div className="flex gap-2 items-center">
        <img className="w-8" src={userAvatar} alt="user" />
        <div className="text-base">Gunjan</div>
      </div>
      <div className="flex gap-2 items-center">
        <img className="w-8" src={userAvatar} alt="user" />
        <div className="text-base">Sahil</div>
      </div>
      <div className="flex gap-2 items-center">
        <img className="w-8" src={userAvatar} alt="user" />
        <div className="text-base">Rahul</div>
      </div>
    </div>
  );
};

export default Sidebar;
