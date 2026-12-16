import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import "./WeddingInvitation.css";

export default function WeddingInvitation({
  bgMusic = "/music/wedding.mp3",
  grandparents = {},
  brideGrandparents = {},
  groomTitle = "चि.",
  groomName = "राहुल",
  brideTitle = "चि. सौ. का.",
  brideName = "प्रिया",
  couplePhoto,
  coupleQuote,
  groomFamily = {},
  brideFamily = {},
  invitationMessage,
  haldi = {},
  sangeet = {},
  weddingCeremony = {},
  ashirwad = {},
  onClose,
}) {
  const [isMusicOn, setIsMusicOn] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const audioRef = useRef(null);
  const userMutedRef = useRef(false);

  // युजरने पहिल्यांदा कार्डवर टॅप करताच म्युझिक सुरू होईल
  useEffect(() => {
    const startAudioOnFirstTap = () => {
      if (userMutedRef.current) return;
      const audio = audioRef.current;
      if (!audio) return;

      audio.muted = false;
      audio.volume = 0.75;
      audio
        .play()
        .then(() => {
          setIsMusicOn(true);
          setHasStarted(true);
          window.removeEventListener("pointerdown", startAudioOnFirstTap);
        })
        .catch(() => {});
    };

    window.addEventListener("pointerdown", startAudioOnFirstTap);
    return () => {
      window.removeEventListener("pointerdown", startAudioOnFirstTap);
    };
  }, []);

  // स्पीकर आयकॉनवर क्लिक केल्यावर म्युझिक बंद/सुरू करण्यासाठी
  const handleToggleMusic = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      audio.muted = true;
      userMutedRef.current = true;
      setIsMusicOn(false);
    } else {
      audio.muted = false;
      userMutedRef.current = false;
      audio
        .play()
        .then(() => {
          setIsMusicOn(true);
          setHasStarted(true);
        })
        .catch(() => setIsMusicOn(false));
    }
  };

  // पत्रिका बंद केल्यावर म्युझिक पूर्ण थांबवण्यासाठी
  const handleCloseInvitation = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsMusicOn(false);
    setHasStarted(false);
    userMutedRef.current = false;

    if (onClose) onClose();
  };

  return (
    <div className="invitation-inside">
      {/* बॅकग्राउंड म्युझिक प्लेयर */}
      <audio ref={audioRef} src={bgMusic} loop preload="auto" />

      {/* सर्व पेजेसच्या वर दिसणारे स्पीकर आयकॉन बटण */}
      {hasStarted &&
        createPortal(
          <button
            type="button"
            onClick={handleToggleMusic}
            aria-label={isMusicOn ? "संगीत बंद करा" : "संगीत सुरू करा"}
            title={isMusicOn ? "संगीत बंद करा" : "संगीत सुरू करा"}
            style={{
              position: "fixed",
              top: "16px",
              right: "16px",
              zIndex: 999999,
              width: "46px",
              height: "46px",
              borderRadius: "50%",
              border: "2px solid #d4af37",
              background: "rgba(74, 14, 23, 0.95)",
              color: "#f3d999",
              fontSize: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              boxShadow: "0 4px 16px rgba(0, 0, 0, 0.5)",
              pointerEvents: "auto",
            }}
          >
            {isMusicOn ? "🔊" : "🔇"}
          </button>,
          document.body
        )}

      <div className="invitation-scroll-container">

        {/* =========================================
            पृष्ठ १ : वधू-वरांचे मुख्य छायाचित्र
        ========================================= */}
        <section className="invitation-snap-page">
          <div className="invitation-border couple-hero-border">
            <span className="corner-curve top-left" />
            <span className="corner-curve top-right" />
            <span className="corner-curve bottom-left" />
            <span className="corner-curve bottom-right" />

            <p className="hero-mantra">॥ श्री गणेशाय नमः ॥</p>
            <p className="hero-tagline">शुभ विवाह निमंत्रण</p>

            {/* वधू-वरांचे आकर्षक छायाचित्र */}
            <div className="couple-photo-arch">
              <img
                src={couplePhoto}
                alt={`${groomName} व ${brideName}`}
              />
            </div>

            <h1 className="hero-couple-names">
              {groomName} <span className="heart-symbol">♥</span> {brideName}
            </h1>

            <p className="hero-quote">{coupleQuote}</p>

            <div className="scroll-cue">
              <span>पुढील पृष्ठ पाहण्यासाठी खाली सरका</span>
              <span className="bounce-arrow">⌄</span>
            </div>
          </div>
        </section>

        {/* =========================================
            पृष्ठ २ : मुख्य विवाह निमंत्रण
        ========================================= */}
        <section className="invitation-snap-page">
          <div className="invitation-border">
            <span className="corner-curve top-left" />
            <span className="corner-curve top-right" />
            <span className="corner-curve bottom-left" />
            <span className="corner-curve bottom-right" />

            <div className="ganesh-glow">
              <img src="/images/ganesh.png" alt="श्री गणेश" />
            </div>

            <p className="sanskrit-shlok">
              वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।
              <br />
              निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
            </p>

            <div className="gold-divider">
              <span />
              <i>✦</i>
              <span />
            </div>

            {/* नवरदेवाची बाजू */}
            <p className="label-small">आदरणीय</p>

            <h2 className="elder-names">
              {grandparents.motherName || groomFamily.motherName} व{" "}
              {grandparents.fatherName || groomFamily.fatherName}
            </h2>

            <p className="label-small">
              {grandparents.relation || groomFamily.relation}
            </p>

            <h2 className="person-name">
              <span>{groomTitle}</span> {groomName}
            </h2>

            <p className="parents-subtext">
              (सुपुत्र : {groomFamily.motherName} व {groomFamily.fatherName})
            </p>

            {/* मध्य विभाजक */}
            <div className="sang-divider">
              <span />
              <b>सह</b>
              <span />
            </div>

            {/* नवरीची बाजू (आजी-आजोबांसह) */}
            {(brideGrandparents.motherName || brideGrandparents.fatherName) && (
              <>
                <p className="label-small">आदरणीय</p>

                <h2 className="elder-names">
                  {brideGrandparents.motherName} व{" "}
                  {brideGrandparents.fatherName}
                </h2>

                <p className="label-small">
                  {brideGrandparents.relation || "आपली नात"}
                </p>
              </>
            )}

            <h2 className="person-name">
              <span>{brideTitle}</span> {brideName}
            </h2>

            <p className="parents-subtext">
              (सुकन्या : {brideFamily.motherName} व {brideFamily.fatherName})
            </p>

            {/* नवरीची माहिती संपल्यानंतर स्टार आणि अंडरलाईन */}
            <div className="gold-divider">
              <span />
              <i>✦</i>
              <span />
            </div>

            <p className="invite-body-text">{invitationMessage}</p>

            <div className="scroll-cue">
              <span>पुढील पृष्ठ पाहण्यासाठी खाली सरका</span>
              <span className="bounce-arrow">⌄</span>
            </div>
          </div>
        </section>

        {/* =========================================
            पृष्ठ ३ : हळदी समारंभ
        ========================================= */}
        <section className="invitation-snap-page">
          <div className="invitation-border haldi-theme">
            <span className="corner-curve top-left" />
            <span className="corner-curve top-right" />
            <span className="corner-curve bottom-left" />
            <span className="corner-curve bottom-right" />

            <p className="section-kicker">✦ शुभमंगल सोहळा ✦</p>
            <h2 className="section-heading haldi-heading">{haldi.title}</h2>
            <p className="section-subheading">{haldi.subtitle}</p>

            {haldi.photo && (
              <div className="event-photo-frame">
                <img src={haldi.photo} alt="हळदी समारंभ" />
              </div>
            )}

            <p className="event-description">{haldi.description}</p>

            <div className="info-cards-stack">
              <div className="wedding-info-card">
                <small>📅 दिनांक</small>
                <strong>{haldi.date}</strong>
              </div>

              <div className="wedding-info-card">
                <small>🕙 वेळ</small>
                <strong>{haldi.time}</strong>
              </div>

              <div className="wedding-info-card">
                <small>📍 स्थळ</small>
                <strong>{haldi.venue}</strong>
              </div>
            </div>

            <div className="scroll-cue">
              <span>पुढील पृष्ठ पाहण्यासाठी खाली सरका</span>
              <span className="bounce-arrow">⌄</span>
            </div>
          </div>
        </section>

        {/* =========================================
            पृष्ठ ४ : मेहंदी आणि संगीत समारंभ
        ========================================= */}
        <section className="invitation-snap-page">
          <div className="invitation-border sangeet-theme">
            <span className="corner-curve top-left" />
            <span className="corner-curve top-right" />
            <span className="corner-curve bottom-left" />
            <span className="corner-curve bottom-right" />

            <span className="event-icon">🎶</span>
            <h2 className="section-heading">{sangeet.title}</h2>
            <p className="section-subheading">{sangeet.subtitle}</p>

            <div className="gold-divider">
              <span />
              <i>✿</i>
              <span />
            </div>

            <p className="event-description">{sangeet.description}</p>

            <div className="info-cards-stack">
              <div className="wedding-info-card">
                <small>📅 दिनांक</small>
                <strong>{sangeet.date}</strong>
              </div>

              <div className="wedding-info-card">
                <small>🕖 वेळ</small>
                <strong>{sangeet.time}</strong>
              </div>

              <div className="wedding-info-card">
                <small>📍 स्थळ</small>
                <strong>{sangeet.venue}</strong>
              </div>
            </div>

            <div className="scroll-cue">
              <span>पुढील पृष्ठ पाहण्यासाठी खाली सरका</span>
              <span className="bounce-arrow">⌄</span>
            </div>
          </div>
        </section>

        {/* =========================================
            पृष्ठ ५ : मुख्य विवाह सोहळा
        ========================================= */}
        <section className="invitation-snap-page">
          <div className="invitation-border">
            <span className="corner-curve top-left" />
            <span className="corner-curve top-right" />
            <span className="corner-curve bottom-left" />
            <span className="corner-curve bottom-right" />

            <p className="section-kicker">॥ शुभमंगल सावधान ॥</p>
            <h2 className="section-heading">{weddingCeremony.title}</h2>
            <p className="section-subheading">{weddingCeremony.subtitle}</p>

            <div className="info-cards-stack">
              <div className="wedding-info-card">
                <small>📅 शुभदिनांक</small>
                <strong>{weddingCeremony.date}</strong>
              </div>

              <div className="wedding-info-card">
                <small>⏰ शुभमुहूर्त</small>
                <strong>{weddingCeremony.time}</strong>
              </div>

              <div className="wedding-info-card">
                <small>🏛️ विवाहस्थळ</small>
                <strong>{weddingCeremony.venue}</strong>
                <span className="address-sub">{weddingCeremony.address}</span>
              </div>
            </div>

            {weddingCeremony.mapLink && (
              <a
                href={weddingCeremony.mapLink}
                target="_blank"
                rel="noreferrer"
                className="map-action-btn"
              >
                📍 नकाशावर विवाहस्थळ पहा ↗
              </a>
            )}

            <div className="scroll-cue">
              <span>पुढील पृष्ठ पाहण्यासाठी खाली सरका</span>
              <span className="bounce-arrow">⌄</span>
            </div>
          </div>
        </section>

        {/* =========================================
            पृष्ठ ६ : शेवटचे आशीर्वाद पृष्ठ
        ========================================= */}
        <section className="invitation-snap-page">
          <div className="invitation-border ashirwad-theme">
            <span className="corner-curve top-left" />
            <span className="corner-curve top-right" />
            <span className="corner-curve bottom-left" />
            <span className="corner-curve bottom-right" />

            <div className="ashirwad-ornament">❧ ✦ ❧</div>

            <h2 className="section-heading">
              {ashirwad.title || "स्नेह आणि आशीर्वाद"}
            </h2>

            <div className="gold-divider">
              <span />
              <i>✦</i>
              <span />
            </div>

            <p className="ashirwad-message">{ashirwad.message}</p>

            <div className="ashirwad-couple-badge">
              <span>{groomName}</span>
              <i>♥</i>
              <span>{brideName}</span>
            </div>

            <p className="ashirwad-hosts">{ashirwad.hosts}</p>
            <p className="ashirwad-footer">{ashirwad.footerMessage}</p>

            {onClose && (
              <button
                type="button"
                onClick={handleCloseInvitation}
                className="close-card-btn"
              >
                पत्रिका बंद करा ✕
              </button>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}