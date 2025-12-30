import Intro from "../components/Intro";
import FireworksCanvas from "../components/FireworksCanvas";
import Snowfall from "../components/Snowfall";
import Neon2026 from "../components/Neon2026";
import Countdown from "../components/Countdown";
import FortuneCards from "../components/FortuneCards";
import PuzzleGame from "../components/PuzzleGame";
import Share from "../components/Share";
import SoundEngine from "../components/SoundEngine";

export default function Home() {
  return (
    <main>
      <Intro />
      <SoundEngine />
      <FireworksCanvas />
      <Snowfall />
      <Neon2026 />
      <Countdown />
      <FortuneCards />
      <PuzzleGame />
      <Share />
    </main>
  );
}
