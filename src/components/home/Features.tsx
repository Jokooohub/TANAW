import Container from "../common/Container";
import Section from "../common/Section";
import FeatureCard from "./FeatureCard";

import { features } from "../../config/home";

function Features() {
  return (
    <Section>
      <Container>
        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="rounded-full border border-green-700 bg-green-900/30 px-4 py-2 text-sm font-medium text-green-300">
            Platform Features
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white">
            Everything You Need
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Discover Caraga State University through an
            interactive campus map, comprehensive building
            directory, and immersive digital twin platform.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              link={feature.link}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default Features;