import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import PostalCodes from "./pages/PostalCodes";
import Items from "./pages/Items";
import ProfileMenu from "./components/ProfileMenu";
import facade from "./apiFacade";
import ShoppingLists from "./pages/ShoppingLists";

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
        <nav className="nav-left">
          <Link to="/" className="logo">TilbudShopping</Link>
          {loggedIn && <Link to="/lists"> Mine lister</Link>}
        </nav>
        <ProfileMenu loggedIn={loggedIn} logIn={logIn} register={register} logOut={logOut} loginError={loginError} clearError={() => setLoginError("")} />
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/PostalCodes" element={<PostalCodes />} />
        <Route path="/Items" element={<Items />} />
        <Route path="/lists" element={loggedIn ? <ShoppingLists /> : <p>Log ind for at tilføje lister</p>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
