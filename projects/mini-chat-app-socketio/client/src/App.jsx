import { useState } from "react";
import Window from "./components/Window";
import JoinChat from "./components/JoinChat";

const App = () => {
  const [registeredUser, setRegisteredUser] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const props = {setIsLoggedIn, setRegisteredUser}
  return (
    <div className="min-h-screen flex items-center justify-center">
      {isLoggedIn ? <Window registeredUser={registeredUser} /> : <JoinChat {...props} />}
    </div>
  );
};

export default App;
