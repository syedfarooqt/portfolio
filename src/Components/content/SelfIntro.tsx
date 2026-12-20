import TypeWriter from "../../Components/typeWriter/TypeWriter.tsx";
import "./SelfIntro.css";
//legacy porject we can use so removed check once
// import ScrollTrigger from "react-scroll-trigger";
// import CountUp from "react-countup";
// import { useState, useRef } from "react";
// import { useInView } from "react-intersection-observer";

function SelfIntro() {
  // const [counter, setCounter] = useState(false);
  // const myRef = useRef();
  // const { ref, inView } = useInView({
  //   threshold: 0.2, // Triggers when 20% of the section is visible
  //   triggerOnce: true, // Prevents re-triggering every time you scroll up/down
  // });
  // const observer= new InttersectionObserver(()=>{
  //   const entry = entries[0];

  // })
  return (
    <>
      <div className="selfIntro">
        <h3>Hey I'm Farooq</h3>
        <TypeWriter />
      </div>
      <div>
        <p className="intro1">
          Hi, my name is Syed Farooq and I am Full Stack Developer with Java
          Springboot and ReactJs as Tech Stack. I’ve have about four and half
          years total experience have UI developing, programming in production
          environment and helps debugging team issues.
        </p>
        {/* <CountUp end={100} /> */}
      </div>
      <div
        className="container"
        //  ref={ref}
      >
        {/* {inView ? <CountUp end={100} /> : <span>0</span>} */}
        <p>Years of Experience</p>
      </div>
    </>
  );
}
export default SelfIntro;
