import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Store from "./pages/Store";
import Tournaments from "./pages/Tournaments";
import Chat from "./pages/Chat";
import Profile from "./pages/Profile";
import Support from "./pages/Support";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        <nav className="bg-gray-800 p-4 flex justify-between">
          <h1 className="font-bold text-xl">EZ Gaming</h1>
          <div className="space-x-4">
            <Link to="/">Home</Link>
            <Link to="/store">Store</Link>
            <Link to="/tournaments">Tournaments</Link>
            <Link to="/chat">Chat</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/support">Support</Link>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/store" element={<Store />} />
          <Route path="/tournaments" element={<Tournaments />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/support" element={<Support />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
