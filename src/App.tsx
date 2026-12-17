import Navbar from "./Components/navigation/Navbar.tsx";

function App() {
  return (
    <>
      <Navbar />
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
