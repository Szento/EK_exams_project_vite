import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import PostalCodes from "./pages/PostalCodes";
import Items from "./pages/Items";
import ProfileMenu from "./components/ProfileMenu";
import facade from "./apiFacade";

function App() {
  const [loggedIn, setLoggedIn] = useState(facade.loggedIn());
  const [loginError, setLoginError] = useState("");

  const handleError = (err) => {
    if (err.fullError) {
      err.fullError.then((e) => setLoginError(e.msg ?? "Noget gik galt")); 
    } else {
      setLoginError("Kan ikke få forbindelse til server");
    }
  };

  const logIn = (email, password) => {
    facade
      .logIn(email, password)
      .then(() => {
        setLoggedIn(true);
        setLoginError("");
      })
      .catch(handleError);
  };

  const register = (newUser) => {
    facade.register(newUser)
    .then(() => {
      setLoggedIn(true);
      setLoginError("");
    })
    .catch(handleError);
  };

  const logOut = () => {
    facade.logOut();
    setLoggedIn(false);
  };

  return (
    <BrowserRouter>
      <header className="top-bar">
        <Link to="/" className="logo">Madspild</Link>
        <ProfileMenu loggedIn={loggedIn} logIn={logIn} register={register} logOut={logOut} loginError={loginError} clearError={() => setLoginError("")} />
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/PostalCodes" element={<PostalCodes />} />
        <Route path="/Items" element={<Items />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
