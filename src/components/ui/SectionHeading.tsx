import Badge from "./Badge";
import Heading from "./Heading";
import Paragraph from "./Paragraph";

interface SectionHeadingProps {
  badge: string;
  title: string;
  description: string;
}

function SectionHeading({
  badge,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <>
      <Badge>{badge}</Badge>

      <Heading>{title}</Heading>

      <Paragraph>{description}</Paragraph>
    </>
  );
}

export default SectionHeading;