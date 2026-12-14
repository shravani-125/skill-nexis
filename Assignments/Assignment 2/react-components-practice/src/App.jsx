
import { useState } from "react";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Card from "./components/Card.jsx";
import Button from "./components/Button.jsx";
import Form from "./components/Form.jsx";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  // Student Data
  const students = [
    {
      id: 1,
      name: "Shravani",
      course: "Information Technology",
      year: "Third Year"
    },
    {
      id: 2,
      name: "Priya",
      course: "Computer Engineering",
      year: "Second Year"
    },
    {
      id: 3,
      name: "Rahul",
      course: "Information Technology",
      year: "Third Year"
    },
    {
      id: 4,
      name: "Sneha",
      course: "Computer Engineering",
      year: "Third Year"
    },
    {
      id: 5,
      name: "Amit",
      course: "Information Technology",
      year: "Second Year"
    }
  ];

  return (
    <>
      {/* Header */}
      <Header />

      {/* Student Details */}
      <h1>Student Details</h1>

      <div className="student-container">
        {students.map((student) => (
          <Card
            key={student.id}
            name={student.name}
            course={student.course}
            year={student.year}
          />
        ))}
      </div>

      <hr />

      {/* Button Practice */}
      <section className="button-section">
        <h2>Button Practice</h2>

        <h3>Count: {count}</h3>

        <div className="button-container">
          <Button
            text="Click Me"
            onClick={() => setCount(count + 1)}
          />

          <Button
            text="Reset"
            onClick={() => setCount(0)}
          />
        </div>
      </section>

      <hr />

      {/* Contact Form */}
      <Form />

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
