import { useEffect, useState } from "react";
import { api } from "./api";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!sessionStorage.getItem("sos_token")) return;
    api
      .me()
      .then((result) => setUser(result.user))
      .catch(() => sessionStorage.removeItem("sos_token"));
  }, []);

  function handleSignOut() {
    sessionStorage.removeItem("sos_token");
    setUser(null);
  }

  if (!user) return <AuthPage onAuthenticated={setUser} />;

  return <DashboardPage user={user} onSignOut={handleSignOut} />;
}

export default App;
