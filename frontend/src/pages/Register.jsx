import { useState } from "react";
import axios from "axios";

function Register() {

  const [user, setUser] = useState({
    fullName: "",
    email: "",
    password: "",
    age: "",
    monthlyIncome: "",
  });


  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Sending Data:", user);

    try {

      const response = await axios.post(
        "http://localhost:8080/api/auth/register",
        user,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );


      console.log("Success:", response);

      alert(response.data);

      // clear form after successful registration
      setUser({
        fullName: "",
        email: "",
        password: "",
        age: "",
        monthlyIncome: "",
      });


    } catch (error) {

      console.log("Full Error:", error);


      if (error.response) {

        console.log("Status:", error.response.status);
        console.log("Data:", error.response.data);

        alert(
          `Status: ${error.response.status}\n\n${JSON.stringify(
            error.response.data,
            null,
            2
          )}`
        );


      } else if (error.request) {

        alert("No response received from backend.");
        console.log(error.request);


      } else {

        alert("Error: " + error.message);

      }
    }
  };


  return (
    <div style={{ width: "400px", margin: "50px auto" }}>

      <h2>Smart Investment Register</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={user.fullName}
          onChange={handleChange}
          required
        />

        <br /><br />


        <input
          type="email"
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
          required
        />

        <br /><br />


        <input
          type="password"
          name="password"
          placeholder="Password"
          value={user.password}
          onChange={handleChange}
          required
        />

        <br /><br />


        <input
          type="number"
          name="age"
          placeholder="Age"
          value={user.age}
          onChange={handleChange}
          required
        />

        <br /><br />


        <input
          type="number"
          name="monthlyIncome"
          placeholder="Monthly Income"
          value={user.monthlyIncome}
          onChange={handleChange}
          required
        />

        <br /><br />


        <button type="submit">
          Register
        </button>


      </form>

    </div>
  );
}


export default Register;