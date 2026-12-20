import { Flex, Typography } from "antd";
import "./TimelineCard.css";

type TimelineCardProps = {
  designation: string;
  company: string;
  duration: string;
  description: string;
  reverse?: boolean;
};

function AntdExpTimelineCard({
  designation,
  company,
  duration,
  description,
  reverse = false,
}: TimelineCardProps) {
  return (
    <div className="timeline-card">
      <Flex
        className="timeline-header"
        justify="space-between"
        align="center"
        style={{
          flexDirection: reverse ? "row-reverse" : "row",
        }}
      >
        <div>
          <Typography.Title level={5} style={{ margin: 0 }}>
            {designation}
          </Typography.Title>

          <Typography.Text type="secondary">{company}</Typography.Text>
        </div>

        <span className="duration-badge">{duration}</span>
      </Flex>

      <div className="timeline-description">
        <Typography.Paragraph style={{ margin: 0 }}>
          {description}
        </Typography.Paragraph>
      </div>
    </div>
  );
}

export default AntdExpTimelineCard;
