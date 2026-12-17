import Typewriter from "typewriter-effect";
import "./TestSample.css";
/* created component is for testing phase before implementing*/
function TestSample() {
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

export default TestSample;
