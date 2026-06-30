import Container from "../common/Container";
import Section from "../common/Section";

import Button from "../ui/Button";
import Card from "../ui/Card";
import MotionFade from "../ui/MotionFade";
import SectionHeading from "../ui/SectionHeading";

function CampusPreview() {
  return (
    <Section>
      <Container>

        <div className="grid items-center gap-16 lg:grid-cols-2">

          <MotionFade>

            <SectionHeading
              badge="Interactive Experience"
              title="Explore the Campus Before You Even Arrive"
              description="Navigate university buildings, discover offices, explore facilities, and experience Caraga State University through an interactive digital campus."
            />

            <div className="mt-10">

              <Button to="/campus">
                Launch Campus Map →
              </Button>

            </div>

          </MotionFade>

          <MotionFade>

            <Card>

              <div className="flex h-[500px] items-center justify-center rounded-2xl border border-dashed border-green-700">

                <div className="text-center">

                  <h2 className="text-2xl font-bold text-white">
                    Interactive Campus Viewer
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

export default CampusPreview;