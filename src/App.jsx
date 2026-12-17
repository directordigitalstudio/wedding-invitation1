import { BrowserRouter, Routes, Route } from "react-router-dom";

import RoyalEnvelopeCard from "./components/RoyalEnvelopeCard";
import SplashCursor from "./components/SplashCursor";

import { invitationData } from "./data/invitationData";

export default function App() {
  return (
    <BrowserRouter>
<SplashCursor
  rainbow={false}
  size={2}
  force={0.6}
  swirl={0.5}
  trail={2.5}
  clickSplash
  colorSpeed={1}
  intensity={1}
  momentum={2.5}
  shading={1}
  glow={0}
  quality="high"
  intro
  contained={false}
/>

      <Routes>
        {/* Royal Opening Page */}
        <Route
          path="/"
          element={
            <main className="wedding-page">
              <RoyalEnvelopeCard {...invitationData} />
            </main>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}