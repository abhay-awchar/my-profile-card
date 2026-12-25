
import React from "react";
import profilePhoto from "./assets/Abhiphoto.jpg";
import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="profile-card">

        <div className="profile-image">
          <img src={profilePhoto} alt="Abhay Awchar" />
        </div>

        <h1>Abhay Awchar</h1>

        <h3>Python Full Stack Developer</h3>

        <p className="description">
          I am a BCA graduate passionate about
          Python Development, Web Development and
          Software Development. I enjoy creating
          responsive and useful web applications.
        </p>

        <div className="skills">
          <span>Python</span>
          <span>Django</span>
          <span>FastAPI</span>
          <span>React.js</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>MySQL</span>
        </div>

        <div className="buttons">

          <a
            href="https://github.com/abhay-awchar"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/abhay-awchar-1ba79b2a1"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="/Abhay-Awchar-Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View Resume
          </a>

        </div>

      </div>
    </div>
  );
}

export default App;
