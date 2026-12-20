import { useState } from "react";
import LogIn from "./LogIn";
import LoggedIn from "./LoggedIn";
import Register from "./Register";
import facade from "../apiFacade";
import "./ProfileMenu.css"
function ProfileMenu({
  loggedIn,
  logIn,
  register,
  logOut,
  loginError,
  clearError,
}) {
  const [open, setOpen] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const user = facade.getUser();
  const initial = loggedIn ? user?.username?.[0]?.toUpperCase() : "?";

  const toggleForm = () => {
    setShowRegister(!showRegister);
    clearError();
  };

  return (
    <div className="profile">
      <button className="profile-circle" onClick={() => setOpen(!open)}>
        {initial}
      </button>

      {open && (
        <div className="profile-panel">
          {loggedIn ? (
            <LoggedIn logOut={logOut} />
          ) : (
            <>
              {showRegister ? (
                <Register register={register} />
              ) : (
                <LogIn logIn={logIn} />
              )}
              <button className="link-button" onClick={toggleForm}>
                {showRegister
                  ? "Log ind"
                  : "Opret dig"}
              </button>
            </>
          )}
          {loginError && <p className="auth-error">{loginError}</p>}
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;
