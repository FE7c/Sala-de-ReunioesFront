import { useState } from "react";
import Login from "./pages/Login";
import Salas from "./pages/Salas";

function App() {
  const [token, setToken] = useState(null);

  if (!token) {
    return <Login onLogin={setToken} />;
  }

  return <Salas token={token} />;
}

export default App;