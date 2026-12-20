import { Timeline, Typography } from "antd";
import type { ReactNode } from "react";
import "./BaseTimeline.css";

type TimelineItem = {
  content: ReactNode;
};

type BaseTimelineProps = {
  title: ReactNode;
  items: TimelineItem[];
};

function AntdBaseTimelineCard({ title, items }: BaseTimelineProps) {
  return (
    <div className="base-timeline">
      <Typography.Title level={3}>{title}</Typography.Title>

      <Timeline
        variant="filled"
        items={items.map((item) => ({
          content: item.content,
          dot: <div className="custom-dot" />,
        }))}
      />
    </div>
  );
}

export default AntdBaseTimelineCard;
