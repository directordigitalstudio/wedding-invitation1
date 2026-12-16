
import { BrowserRouter, Routes, Route } from "react-router-dom";

import RoyalEnvelopeCard from "./components/RoyalEnvelopeCard";
import Haldi from "./pages/Haldi";

import { invitationData } from "./data/invitationData";

export default function App() {
  return (
    <BrowserRouter>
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

        {/* Haldi Page */}
        <Route path="/haldi" element={<Haldi />} />

      </Routes>
    </BrowserRouter>
  );
}
