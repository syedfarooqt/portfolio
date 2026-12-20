import Navbar from "./Components/navigation/Navbar.tsx";
import AntdBaseTimelineCard from "./Components/Timeline/AntdBaseTimelineCard.tsx";
import AntdExpTimelineCard from "./Components/Timeline/AntdExpTimelineCard.tsx";
import dp from "./assets/Farooq_bg_removed.png";
import "./App.css";
import { Row, Col } from "antd";
import SelfIntro from "./Components/content/SelfIntro.tsx";
function App() {
  const expertise = [
    {
      content: (
        <AntdExpTimelineCard
          designation="Java Developer"
          company="Tekion pvt limited"
          duration="June 2025 - Sep 2026"
          description="Developed scalable microservices using Java, Spring Boot, Kafka and Redis."
        />
      ),
    },
    {
      content: (
        <AntdExpTimelineCard
          designation="Java Full Stack Developer"
          company="Dashboard Account Agregations pvt limited"
          duration="2022 - 2025"
          description="Developed web applications using React JS and Spring Boot."
          reverse={true}
        />
      ),
    },
  ];

  const education = [
    {
      content: (
        <AntdExpTimelineCard
          designation="B.Tech Information technology"
          company="PSVPEC,under Anna university"
          duration="2016 - 2020"
          description="Btech course on Information Technology"
        />
      ),
    },
  ];
  const imgSrc = "https://antux-react.vercel.app/assets/img/shape/5.png";
  return (
    <>
      <Navbar />
      <div className="profile-container">
        <section>
          <SelfIntro />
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
      {/* <ExpTimeline /> */}
      {/* <AntdBaseTimelineCard title="My Expertise" items={expertise} /> */}
      <Row gutter={[32, 24]}>
        <Col xs={24} md={12}>
          <AntdBaseTimelineCard title="My Expertise" items={expertise} />
        </Col>

        <Col xs={24} md={12}>
          <AntdBaseTimelineCard
            title="Education Background"
            items={education}
          />
        </Col>
      </Row>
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
