import "./App.css";

function App() {
  return (
    <div className="container">
      <section className="hero">
        <div className="avatar">RR</div>

        <h1>KOTLA RITHIKA REDDY</h1>

        <h3>
          Full Stack Developer | React.js | Node.js | Express.js | PostgreSQL
        </h3>

        <div className="links">
          <a
            href="https://github.com/rithkigith"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/rithika-reddy-kotla-a4876a2b7/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:rithikakotla8@gmail.com">
            Email
          </a>
        </div>
      </section>

      <section className="section">
        <h2>About Me</h2>

        <div className="glass">
          <p>
            I am a B.Tech student at BVRIT Hyderabad College of Engineering for
            Women with a CGPA of 9.05. I am passionate about web development and
            currently learning full-stack development using React.js, Node.js,
            Express.js, and PostgreSQL.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Skills</h2>

        <div className="skills">
          <div>Java</div>
          <div>JavaScript</div>
          <div>HTML</div>
          <div>CSS</div>
          <div>React.js</div>
          <div>Node.js</div>
          <div>Express.js</div>
          <div>PostgreSQL</div>
          <div>Git</div>
          <div>GitHub</div>
        </div>
      </section>

      <section className="section">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Digital Habit Mirror</h3>
          <p>
            React.js based habit tracking application featuring streak
            monitoring, LocalStorage persistence and responsive UI.
          </p>

          <span className="tech">
            React.js • JavaScript • CSS • LocalStorage
          </span>
        </div>

        <div className="project-card">
          <h3>Library Reservation System</h3>
          <p>
            Java and MySQL based library reservation system supporting search,
            reservation and availability tracking.
          </p>

          <span className="tech">
            Java • MySQL
          </span>
        </div>

        <div className="project-card">
          <h3>Tetris Game</h3>
          <p>
            Developed using Python and Pygame with collision detection,
            line-clearing logic and score tracking.
          </p>

          <span className="tech">
            Python • Pygame
          </span>
        </div>
      </section>

      <section className="section">
        <h2>Education</h2>

        <div className="glass">
          <h3>BVRIT Hyderabad College of Engineering for Women</h3>

          <p>B.Tech - Electronics and Communication Engineering</p>

          <p>CGPA: 9.05</p>

          <p>2023 - Present</p>
        </div>
      </section>

      <section className="section">
        <h2>Contact</h2>

        <div className="glass">
          <p>Email: rithikakotla8@gmail.com</p>
          <p>Phone: +91 9381687911</p>
        </div>
      </section>

      <footer>
        © 2026 KOTLA RITHIKA REDDY
      </footer>
    </div>
  );
}

export default App;