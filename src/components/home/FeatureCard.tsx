import type { IconType } from "react-icons";

import Card from "../ui/Card";
import Button from "../ui/Button";
import MotionHover from "../ui/MotionHover";

interface FeatureCardProps {
  icon: IconType;
  title: string;
  description: string;
  link: string;
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  link,
}: FeatureCardProps) {
  return (
    <MotionHover>
      <Card
        padding="md"
        className="h-full"
      >
        <div className="mb-6 inline-flex rounded-xl bg-[#006B3F]/20 p-4">
          <Icon className="text-3xl text-[#FFC72C]" />
        </div>

        <h3 className="text-2xl font-bold text-white">
          {title}
        </h3>

        <p className="mt-4 leading-7 text-gray-400">
          {description}
        </p>

        <div className="mt-8">
          <Button
            to={link}
            variant="secondary"
          >
            Learn More →
          </Button>
        </div>
      </Card>
    </MotionHover>
  );
}

export default FeatureCard;