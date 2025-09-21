import React from "react";
import { HashRouter, Route, Routes } from "react-router-dom";

import RouterError from "./components/RouterError";
import Landing from "./page/Landing/Landing";
import SignUp from "./components/auth/SignUp";
import Login from "./components/auth/Login";
import UserDashBoard from "./page/Dashboard/UserDashBoard";
import Movies from "./page/Dashboard/Movies";
import Profile from "./page/Dashboard/Profile";
import MovieDetail from "./page/Dashboard/MovieDetail";

const App = () => {
  return (
    <HashRouter>
      <Routes>
        {/* Landing & Auth routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/login" element={<Login />} />

        {/* Dashboard routes */}
        <Route path="/E-Moive" element={<UserDashBoard />}>
          <Route index element={<Movies />} />
          <Route path="profile" element={<Profile />} />
          <Route path="movie/:section/:index" element={<MovieDetail />} />
        </Route>

        {/* Catch-all for undefined routes */}
        <Route path="*" element={<RouterError />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
