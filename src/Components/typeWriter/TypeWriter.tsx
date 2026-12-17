import Typewriter from "typewriter-effect";
import "./TypeWriter.css";

function TypeWriter() {
  return (
    <div className="sample">
      <Typewriter
        options={{
          strings: ["Software Engineer", "Java Developer", "ReactJs Developer"],
          autoStart: true,
          loop: true,
          pauseFor: 2000,
        }}
      />
    </div>
  );
}

export default TypeWriter;
