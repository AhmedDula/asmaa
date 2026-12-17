import Hero from "./_components/Hero";
import Statement from "./_components/Statement";
import Figures from "./_components/Figures";
import Featured from "./_components/Featured";
import TonightTeaser from "./_components/TonightTeaser";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Figures />
      <Featured />
      <TonightTeaser />
    </>
  );
}
