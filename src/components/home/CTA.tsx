import Container from "../common/Container";
import Section from "../common/Section";

import MotionScale from "../ui/MotionScale";
import Heading from "../ui/Heading";
import Paragraph from "../ui/Paragraph";
import Button from "../ui/Button";
import Card from "../ui/Card";

import { cta } from "../../config/home";

function CTA() {
  return (
    <Section>
      <Container>

        <MotionScale>

          <Card className="bg-gradient-to-r from-[#006B3F] to-[#123022] text-center">

            <Heading>
              {cta.title}
            </Heading>

            <div className="mx-auto max-w-2xl">

              <Paragraph>
                {cta.description}
              </Paragraph>

            </div>

            <div className="mt-10 flex justify-center">

              <Button to={cta.button.link}>
                {cta.button.text} →
              </Button>

            </div>

          </Card>

        </MotionScale>

      </Container>
    </Section>
  );
}

export default CTA;