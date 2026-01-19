import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import AddData from "./AddData"; // ✅ MUST BE HERE
import Login from "./Login";
import AddUser from "./AddUser";
import PublicRoute from "./components/PublicRoute";

import "./All.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/addData" element={<AddData />} />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        {/* Block signup page if already logged in
        <Route
          path="/AddUser"
          element={
            <PublicRoute>
              <AddUser />
            </PublicRoute>
          }
        /> */}

         {/* <Route path="/login" element={<Login />} /> */}
        <Route path="/AddUser" element={<AddUser />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;
