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
    axios.get("/UserList.json", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    })
      .then((res) => res.json())
      .then((res) => console.log(res))
      .catch((err) => console.log(err));
    const newUser = {
    name: Name.current.value,
    age: Age.current.value,
    email: Email.current.value
    };

    setUser(prevUser => [...prevUser, newUser]);

    Name.current.value = "";
    Age.current.value = "";
    Email.current.value = "";
  };

  useEffect(() => {
    axios
      .get("/UserList.json")
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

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
          <p> {item.name} </p>
          <p> {item.age} </p>
          <p> {item.email} </p>
        </div>
      ))}
    </div>
  );
}
