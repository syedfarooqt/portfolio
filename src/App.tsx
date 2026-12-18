import Navbar from "./Components/navigation/Navbar.tsx";
import TypeWriter from "./Components/typeWriter/TypeWriter.tsx";
import dp from "./assets/Farooq_bg_removed.png";
import "./App.css";
function App() {
  return (
    <>
      <Navbar />
      <TypeWriter />
      <div className="profile-container">
        <img src={dp} className="dpImage" />
      </div>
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
