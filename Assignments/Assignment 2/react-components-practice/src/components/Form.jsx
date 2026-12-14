
import { useState } from "react";

function Form() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);
  }

  return (
    <div className="form-container">

      <h2>Contact Form</h2>

      <form onSubmit={handleSubmit}>

        <label>Name:</label>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email:</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">
          Submit
        </button>

      </form>

      {submitted && (
        <div>
          <h3>Form Submitted Successfully!</h3>
          <p>Name: {name}</p>
          <p>Email: {email}</p>
        </div>
      )}

    </div>
  );
}

export default Form;
