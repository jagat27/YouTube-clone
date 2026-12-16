import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";

import Home from "./pages/Home";
import Upload from "./pages/Upload";
import VideoPlayer from "./pages/VideoPlayer";


function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Login */}
                <Route
                    path="/"
                    element={<Login />}
                />

                {/* Registration */}
                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* Home */}
                <Route
                    path="/home"
                    element={<Home />}
                />

                {/* Upload */}
                <Route
                    path="/upload"
                    element={<Upload />}
                />

                {/* Video Player */}
                <Route
                    path="/watch/:id"
                    element={<VideoPlayer />}
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;