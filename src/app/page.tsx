import { Box } from "@mui/material";
import Header from "./components/Header";
import Section from "./components/Section";
import TrustSlider from "./components/TrustSlider";

export default function HomePage() {
  return (
    <Box>
      <Header />

      <Section id="trust" title="Worked with">
        <TrustSlider />
      </Section>
    </Box>
  );
}
