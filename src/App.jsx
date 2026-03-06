import React, { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/Register";
import FaceVote from "./pages/FaceVote";

function App() {
  const [user, setUser] = useState(null); 

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route path="/faceVote" element={<FaceVote user={user} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
