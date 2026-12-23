import ChatSidebar from "./ChatSidebar"
import ChatWindow from "./ChatWindow"
import Navbar from "./Navbar"

const Window = () => {
  return (
    <div className="bg-white min-w-[50%]">
        <Navbar />
        <div className="grid grid-cols-[30%_1fr]">
            <ChatSidebar />
            <ChatWindow />
        </div>
    </div>
  )
}

export default Window