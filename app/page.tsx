import { Hero } from "./components/Hero";
import { WhiteboardPreview } from "./components/WhiteboardPreview";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Hero></Hero>
      {/* <WhiteboardPreview></WhiteboardPreview> */}
    </div>
  );
}
