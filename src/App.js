/** @format */

// import User from "./Components/UserList";
import axios from "axios";
import { useState, useEffect, useRef } from "react";

export default function App() {
  const [user, setUser] = useState([]);

  const Name = useRef();
  const Age = useRef();
  const Email = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = {
      name: Name.current.value,
      age: Age.current.value,
      email: Email.current.value,
    };

    setUser((prevUser) => [...prevUser, newUser]);

    Name.current.value = "";
    Age.current.value = "";
    Email.current.value = "";
  };

  useEffect(() => {
    const savedUsers = localStorage.getItem("users");

    if (savedUsers) {
      setUser(JSON.parse(savedUsers));
      return;
    }

    axios
      .get("/UserList.json")
      .then((response) => {
        setUser(response.data);
        localStorage.setItem("users", JSON.stringify(response.data));
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    if (user.length > 0) {
      localStorage.setItem("users", JSON.stringify(user));
    }
  }, [user]);

  return (
    <div>
      <div>
        <form onSubmit={handleSubmit}>
          <label>
            Name:
            <input type="text" name="name" ref={Name} />
          </label>
          <label>
            Age:
            <input type="text" name="age" ref={Age} />
          </label>
          <label>
            Email:
            <input type="text" name="email" ref={Email} />
          </label>
          <button type="submit">Add</button>
        </form>
      </div>

      <h1 className="h1">User's JSON Data</h1>
      {user.map((item) => (
        <div key={item.id} className="main">
          <p>{JSON.stringify(item.name)}</p>
          <p>{JSON.stringify(item.age)}</p>
          <p>{JSON.stringify(item.email)}</p>
        </div>
      ))}
    </div>
  );
}
