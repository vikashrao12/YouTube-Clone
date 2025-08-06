import { Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import Home from "./pages/Home";
import Upload from "./Pages/Upload";
import WatchVideo from "./Pages/WatchVideo";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";
import Profile from "./Pages/Profile";

function App() {
  return (
    <Routes>

      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="upload" element={<Upload />} />
        <Route path="profile" element={<Profile />} />

      </Route>


      <Route
        path="video/:id"
        element={
          <>
            <Navbar />
            <WatchVideo />
          </>
        }
      />


      <Route
        path="login"
        element={
          <>
            <Navbar />
            <Login />
          </>
        }
      />
      <Route
        path="signup"
        element={
          <>
            <Navbar />
            <Signup />
          </>
        }
      />

    </Routes>
  );
}

export default App;
