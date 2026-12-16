import { useState } from "react";
import "./RoyalEnvelopeCard.css";
import WeddingInvitation from "./WeddingInvitation";
import { burstPetals, gentlePetals, sparkles } from "../data/invitationData";

export default function RoyalEnvelopeCard(props) {
  const [opening, setOpening] = useState(false);
  const [opened, setOpened] = useState(false);

  const openInvitation = () => {
    if (opening || opened) return;
    setOpening(true);

    window.setTimeout(() => {
      setOpened(true);
      setOpening(false);
    }, 2500);
  };

  const closeInvitation = () => {
    setOpened(false);
    setOpening(false);
  };

  return (
    <section className="royal-stage">
      {/* GOLDEN CHAKRA */}
      <div className="golden-chakra" aria-hidden="true">
        <div className="chakra-outer-ring">
          <div className="chakra-inner-ring">
            <div className="chakra-center">✦</div>

            {Array.from({ length: 16 }).map((_, index) => (
              <span
                className="chakra-spoke"
                key={index}
                style={{ "--angle": `${index * 22.5}deg` }}
              />
            ))}

            {Array.from({ length: 16 }).map((_, index) => (
              <span
                className="chakra-dot"
                key={`dot-${index}`}
                style={{ "--angle": `${index * 22.5}deg` }}
              >
                ✧
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN INVITATION BOX */}
      <div
        className={`royal-box ${opening ? "is-opening" : ""} ${
          opened ? "is-opened" : ""
        }`}
      >
        {/* सर्व पेजेस असलेला मुख्य भाग */}
        <WeddingInvitation {...props} onClose={closeInvitation} />

        {/* MASSIVE FLOWER BLAST */}
        <div className="flower-burst" aria-hidden="true">
          {burstPetals.map((petal) => (
            <span
              key={petal.id}
              className="burst-petal"
              style={{
                "--burst-x": petal.x,
                "--burst-y": petal.y,
                "--delay": petal.delay,
                "--duration": petal.duration,
                "--size": petal.size,
                "--rotate": petal.rotate,
                "--petal-color": petal.color,
              }}
            />
          ))}
        </div>

        {/* CONTINUOUS FLOWER RAIN */}
        <div className="gentle-flower-rain" aria-hidden="true">
          {gentlePetals.map((petal) => (
            <span
              key={petal.id}
              className="gentle-petal"
              style={{
                "--left": petal.left,
                "--delay": petal.delay,
                "--duration": petal.duration,
                "--drift": petal.drift,
                "--size": petal.size,
                "--petal-color": petal.color,
              }}
            />
          ))}
        </div>

        {/* GOLDEN SPARKLES */}
        <div className="golden-sparkles" aria-hidden="true">
          {sparkles.map((sparkle) => (
            <span
              key={sparkle.id}
              style={{
                "--left": sparkle.left,
                "--top": sparkle.top,
                "--delay": sparkle.delay,
              }}
            >
              ✨
            </span>
          ))}
        </div>

        {/* FRONT COVER */}
        <button
          type="button"
          className="royal-cover"
          onClick={openInvitation}
          disabled={opening || opened}
          aria-label="लग्नपत्रिका उघडा"
          aria-expanded={opened}
        >
          <img
            src="/images/invitation-front.jpeg"
            alt="राजेशाही मराठी लग्नपत्रिका"
          />
          <span className="cover-shimmer" />
        </button>
      </div>

      {/* BOTTOM HINT */}
      <p className="card-hint">
        {opened
          ? "पुढील कार्यक्रम पाहण्यासाठी खाली स्क्रोल करा ⬇"
          : opening
          ? "आपली पत्रिका उघडत आहे... ✨"
          : "पत्रिका उघडण्यासाठी कार्डवर टॅप करा"}
      </p>
    </section>
  );
}