import Container from "../common/Container";
import Section from "../common/Section";

import { statistics } from "../../config/home";

function Statistics() {
  return (
    <Section>
      <Container>

        <div className="rounded-3xl border border-white/10 bg-[#123022] p-10">

          <div className="grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">

            {statistics.map((item) => (

              <div key={item.label}>

                <h2 className="text-5xl font-bold text-[#FFC72C]">

                  {item.value}

                </h2>

                <p className="mt-3 text-gray-400">

                  {item.label}

                </p>

              </div>

            ))}

          </div>

        </div>

      </Container>
    </Section>
  );
}

export default Statistics;