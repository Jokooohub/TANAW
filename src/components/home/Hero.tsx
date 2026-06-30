import Container from "../common/Container";
import Section from "../common/Section";

import Card from "../ui/Card";
import Button from "../ui/Button";
import MotionFade from "../ui/MotionFade";
import MotionSlide from "../ui/MotionSlide";
import SectionHeading from "../ui/SectionHeading";

import { hero } from "../../config/home";

function Hero() {
  return (
    <Section className="min-h-[calc(100vh-80px)] flex items-center">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">

          <MotionSlide>
            <SectionHeading
              badge={hero.badge}
              title={`${hero.title} ${hero.highlight}`}
              description={hero.description}
            />

            <div className="mt-10 flex flex-wrap gap-4">
              <Button to={hero.primaryButton.link}>
                {hero.primaryButton.text} →
              </Button>

              <Button
                to={hero.secondaryButton.link}
                variant="secondary"
              >
                {hero.secondaryButton.text}
              </Button>
            </div>
          </MotionSlide>

          <MotionFade>
            <Card>
              <div className="flex h-[420px] items-center justify-center rounded-2xl border border-dashed border-green-700">

                <div className="text-center">

                  <h2 className="text-2xl font-bold text-white">
                    Future Interactive Campus
                  </h2>

                  <p className="mt-3 text-gray-400">
                    CesiumJS • Three.js • Blender
                  </p>

                </div>

              </div>
            </Card>
          </MotionFade>

        </div>
      </Container>
    </Section>
  );
}

export default Hero;