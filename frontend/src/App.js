import "./App.css";
import { useState } from "react";

function App() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const submitForm = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:5000/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    alert(data.message);

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div>

      <nav>
        <h2>Navya Portfolio</h2>

        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </nav>

      <section className="hero">
        <h1>Hello I'm Navya</h1>
        <h3>Frontend + Backend Developer</h3>

        <p>
          Fresher full stack developer skilled in
          React.js, Flask and MySQL.
        </p>
      </section>

      <section className="skills">

        <h2>Skills</h2>

        <div className="skill-box">
          <div>HTML</div>
          <div>CSS</div>
          <div>JavaScript</div>
          <div>React.js</div>
          <div>Flask</div>
          <div>MySQL</div>
        </div>

      </section>

      <section className="projects">

        <h2>Projects</h2>

        <div className="project-card">
          <h3>Portfolio Website</h3>

          <p>
            Developed personal portfolio using
            React.js, Flask and MySQL.
          </p>
        </div>

      </section>

      <section className="contact">

        <h2>Contact Me</h2>

        <form onSubmit={submitForm}>

          <input
            type="text"
            placeholder="Enter Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            placeholder="Enter Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <textarea
            placeholder="Enter Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
          ></textarea>

          <button type="submit">Send</button>

        </form>

      </section>

    </div>
  );
}

export default App;
