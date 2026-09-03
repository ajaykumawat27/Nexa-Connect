// import './App.css';
import LandingPage from "./pages/landing.jsx";
import Authentication from "./pages/authentication.jsx";
import {BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/authContext.jsx";
import VideoMeetComponent from "../src/pages/videoMeet.jsx";
import HomeComponent from "../src/pages/home.jsx"
import History from "../src/pages/history.jsx"

function App() {
  return (
    <>
      <Router>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<LandingPage/>} />
            <Route path="/auth" element={<Authentication/>} />
            <Route path="/home" element={<HomeComponent/>} />
            <Route path="/get_all_activity" element={<History/>} />
            <Route path="/:url" element={<VideoMeetComponent/>} />
          </Routes>
        </AuthProvider>

      </Router>
    </>
  );
}

export default App;
