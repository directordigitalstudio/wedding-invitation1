import "./WeddingInvitation.css";

export default function WeddingInvitation({
  grandparents = {},
  groomTitle = "चि.",
  groomName = "राहुल",
  brideTitle = "सौ.",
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
  return (
    <div className="invitation-inside">
      <div className="invitation-scroll-container">
        {/* =========================================
            PAGE 1: नवरी-नवरदेव फोटो (COUPLE HERO PAGE)
        ========================================= */}
        <section className="invitation-snap-page">
          <div className="invitation-border couple-hero-border">
            <span className="corner-curve top-left" />
            <span className="corner-curve top-right" />
            <span className="corner-curve bottom-left" />
            <span className="corner-curve bottom-right" />

            <p className="hero-mantra">॥ श्री गणेशाय नमः ॥</p>
            <p className="hero-tagline">शुभ विवाह निमंत्रण</p>

            {/* नवरी-नवरदेवाचा रॉयल आर्च फोटो */}
            <div className="couple-photo-arch">
              <img
                src={couplePhoto}
                alt={`${groomName} आणि ${brideName}`}
              />
            </div>

            <h1 className="hero-couple-names">
              {groomName} <span className="heart-symbol">♥</span> {brideName}
            </h1>

            <p className="hero-quote">{coupleQuote}</p>

            <div className="scroll-cue">
              <span>पुढे पाहण्यासाठी स्क्रोल करा</span>
              <span className="bounce-arrow">⌄</span>
            </div>
          </div>
        </section>

        {/* =========================================
            PAGE 2: मुख्य निमंत्रण (MAIN INVITATION)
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

            <p className="label-small">आदरणीय</p>
            <h2 className="elder-names">
              {grandparents.motherName || groomFamily.motherName} एवं{" "}
              {grandparents.fatherName || groomFamily.fatherName}
            </h2>
            <p className="label-small">
              {grandparents.relation || groomFamily.relation}
            </p>

            <h2 className="person-name">
              <span>{groomTitle}</span> {groomName}
            </h2>
            <p className="parents-subtext">
              (सुपुत्र : {groomFamily.motherName} एवं {groomFamily.fatherName})
            </p>

            <div className="sang-divider">
              <span />
              <b>संग</b>
              <span />
            </div>

            <h2 className="person-name">
              <span>{brideTitle}</span> {brideName}
            </h2>
            <p className="parents-subtext">
              (सुपुत्री : {brideFamily.motherName} एवं {brideFamily.fatherName})
            </p>

            <p className="invite-body-text">{invitationMessage}</p>

            <div className="scroll-cue">
              <span>स्क्रोल करा</span>
              <span className="bounce-arrow">⌄</span>
            </div>
          </div>
        </section>

        {/* =========================================
            PAGE 3: हळदी समारंभ (HALDI)
        ========================================= */}
        <section className="invitation-snap-page">
          <div className="invitation-border haldi-theme">
            <span className="corner-curve top-left" />
            <span className="corner-curve top-right" />
            <span className="corner-curve bottom-left" />
            <span className="corner-curve bottom-right" />

            <p className="section-kicker">✦ शुभ मंगल सोहळा ✦</p>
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
                <small>📅 तारीख</small>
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
              <span>स्क्रोल करा</span>
              <span className="bounce-arrow">⌄</span>
            </div>
          </div>
        </section>

        {/* =========================================
            PAGE 4: मेहंदी आणि संगीत (SANGEET)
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
                <small>📅 तारीख</small>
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
              <span>स्क्रोल करा</span>
              <span className="bounce-arrow">⌄</span>
            </div>
          </div>
        </section>

        {/* =========================================
            PAGE 5: मुख्य विवाह सोहळा (WEDDING CEREMONY)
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
                📍 Google Maps वर पत्ता पहा ↗
              </a>
            )}

            <div className="scroll-cue">
              <span>स्क्रोल करा</span>
              <span className="bounce-arrow">⌄</span>
            </div>
          </div>
        </section>

        {/* =========================================
            PAGE 6: शेवटचे आशीर्वाद पेज (ASHIRWAD)
        ========================================= */}
        <section className="invitation-snap-page">
          <div className="invitation-border ashirwad-theme">
            <span className="corner-curve top-left" />
            <span className="corner-curve top-right" />
            <span className="corner-curve bottom-left" />
            <span className="corner-curve bottom-right" />

            <div className="ashirwad-ornament">❧ ✦ ❧</div>

            <h2 className="section-heading">{ashirwad.title || "स्नेह आणि आशीर्वाद"}</h2>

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
                onClick={onClose}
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