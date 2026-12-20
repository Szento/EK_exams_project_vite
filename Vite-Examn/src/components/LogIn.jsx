import { useState, useEffect } from "react";

function LogIn({ logIn }) {
  const init = { email: "", password: "" };
  const [loginCredentials, setLoginCredentials] = useState(init);

  const performLogin = (evt) => {
    evt.preventDefault();
    logIn(loginCredentials.email, loginCredentials.password);
  };

  const onChange = (evt) => {
    setLoginCredentials({
      ...loginCredentials,
      [evt.target.id]: evt.target.value,
    });
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={performLogin}>
        <input
          type="email"
          id="email"
          placeholder="Email"
          onChange={onChange}
          value={loginCredentials.email}
        />
        <input
          type="password"
          id="password"
          placeholder="Password"
          onChange={onChange}
          value={loginCredentials.password}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LogIn;
