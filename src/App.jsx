import React, { useState } from "react";
import "./App.css";

function App() {
  const [dob, setDob] = useState("");
  const [message, setMessage] = useState("");

  const calculateAge = (dateString) => {
    const [day, month, year] = dateString.split("/").map(Number);
    if (
      !day ||
      !month ||
      !year ||
      day < 1 ||
      day > 31 ||
      month < 1 ||
      month > 12 ||
      year < 1900 ||
      year > new Date().getFullYear()
    ) {
      return null;
    }
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!dob) {
      setMessage("Please enter your date of birth.");
      return;
    }

    const age = calculateAge(dob);

    if (age === null) {
      setMessage("Please enter a valid date in dd/mm/yyyy format.");
      return;
    }

    if (age >= 18) {
      setMessage("✅ You are eligible to use our service!");
    } else {
      setMessage("❌ Sorry, you must be at least 18 years old.");
    }
  };

  return (
    <div className="container">
      <h1 className="title">Age Validator</h1>
      <p className="subtitle">
        Find out if you are eligible to use our service!
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your date of birth (dd/mm/yyyy)"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      {message && <p className="result">{message}</p>}
    </div>
  );
}

export default App;