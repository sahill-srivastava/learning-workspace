import { useState } from "react";
import Window from "./components/layout/Window";
import Login from "./components/layout/Login";

function App() {
  const [isLogin, setIsLogin] = useState(false);
  const [inputName, setInputName] = useState("");

  const loginProps = { setIsLogin, inputName, setInputName}

  return isLogin ? <Window inputName={inputName} /> : <Login {...loginProps} />;
}

export default App;
