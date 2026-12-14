import Chat from "./Chat"
import Navbar from "./Navbar"
import Sidebar from "./Sidebar"

const Window = () => {
  return (
    <div className="bg-[#144552] rounded-2xl  w-[60%] mx-auto ">
        <Navbar />
        <div className="grid grid-cols-[30%_1fr]">
            <Sidebar />
            <Chat />
        </div>
    </div>
  )
}

export default Window