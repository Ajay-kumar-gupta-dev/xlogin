import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const username = e.target.username.value;
    const password = e.target.password.value;

    if (username === "user" && password === "password") {
      setMessage("Welcome, user!");
    } else {
      setMessage("Invalid username or password");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Login Page</h1>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <label>Username:</label>{" "}
        <input id="username" name="username" required />
        <br />

        <label>Password:</label>{" "}
        <input id="password" name="password" type="password" required />
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;

