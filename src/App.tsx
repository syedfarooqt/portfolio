import Navbar from "./Components/navigation/Navbar.tsx";
import dp from "./assets/Farooq_bg_removed.png";
import "./App.css";
import SelfIntro from "./Components/content/SelfIntro.tsx";
function App() {
  const imgSrc = "https://antux-react.vercel.app/assets/img/shape/5.png";
  return (
    <>
      <Navbar />
      <div className="profile-container">
        <section>
          <SelfIntro />
          <p className="intro1">
            Hi, my name is Syed Farooq and I am Full Stack Developer with Java
            Springboot and ReactJs as Tech Stack. I’ve have about four and half
            years total experience have UI developing, programming in production
            environment and helps debugging team issues.
          </p>
        </section>
        <img src={dp} className="dpImage" />
      </div>
      <section>
        <div className="button">
          <span className="button-content">
            <span>Hire me now</span>
            <span>↗</span>
          </span>
          <img src={imgSrc} className="clickButton" />
        </div>
      </section>
      <section style={{ height: "50vh", background: "#eee" }}>
        <h1>Home Section</h1>
      </section>

      <section style={{ height: "100vh", background: "#ddd" }}>
        <h1>About Section</h1>
      </section>

      <section style={{ height: "100vh", background: "#ccc" }}>
        <h1>Projects Section</h1>
      </section>
    </>
  );
}

export default App;
