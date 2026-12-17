import { useState, useRef, useEffect } from "react";
import "./WeddingInvitation.css";

export default function WeddingInvitation({
  bgMusic = "/music/wedding.mp3",
  grandparents = {},
  brideGrandparents = {},
  groomTitle = "चि.",
  groomName = "राहुल",
  brideTitle = "चि. सौ. का.",
  brideName = "प्रिया",
  couplePhoto = "/images/couplePhoto.jpg",
  coupleQuote = "दोन मनांचे सुंदर मिलन, आयुष्यभराची साथ...",
  groomFamily = {},
  brideFamily = {},
  invitationMessage = "",
  sakharpuda = {},
  countdown = {},
  haldi = {},
  sangeet = {},
  gallery = {},
  weddingCeremony = {},
  reception = {},
  rsvp = {},
  contactInfo = {},
  hostsAndKids = {},
  ashirwad = {},
  onClose,
}) {
  // म्युझिक कंट्रोल
  const [isMusicOn, setIsMusicOn] = useState(false);
  const audioRef = useRef(null);
  const userMutedRef = useRef(false);

  // लाईव्ह काउंटडाऊन
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // RSVP फॉर्म
  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState("2");
  const [selectedEvents, setSelectedEvents] = useState(() =>
    Array.isArray(rsvp.eventOptions) && rsvp.eventOptions.length > 0
      ? [rsvp.eventOptions[rsvp.eventOptions.length - 1]]
      : ["शुभविवाह व स्नेहभोजन"]
  );

  // फोटो उपलब्ध नसल्यास सुरक्षित फॉल बॅक (broken image दिसणार नाही)
  const handleImgFallback = (fallbackSrc) => (e) => {
    if (e.currentTarget.dataset.fallbackApplied) return;
    e.currentTarget.dataset.fallbackApplied = "true";
    e.currentTarget.src = fallbackSrc;
  };

  // पहिल्या टॅपवर म्युझिक आपोआप सुरू होईल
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
          window.removeEventListener("pointerdown", startAudioOnFirstTap);
        })
        .catch(() => {});
    };

    window.addEventListener("pointerdown", startAudioOnFirstTap);
    return () => {
      window.removeEventListener("pointerdown", startAudioOnFirstTap);
    };
  }, []);

  // काउंटडाऊन टायमर
  useEffect(() => {
    const targetTime = new Date(
      countdown.targetDateISO || "2027-02-13T11:30:00+05:30"
    ).getTime();

    const updateTimer = () => {
      if (Number.isNaN(targetTime)) return;
      const diff = targetTime - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateTimer();
    const timerId = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(timerId);
  }, [countdown.targetDateISO]);

  // स्पीकर बटण (बंद / सुरू)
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
        .then(() => setIsMusicOn(true))
        .catch(() => setIsMusicOn(false));
    }
  };

  // पत्रिका बंद करणे
  const handleCloseInvitation = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsMusicOn(false);
    userMutedRef.current = false;
    if (typeof onClose === "function") onClose();
  };

  // RSVP कार्यक्रम निवड
  const toggleEventOption = (eventName) => {
    setSelectedEvents((prev) =>
      prev.includes(eventName)
        ? prev.filter((item) => item !== eventName)
        : [...prev, eventName]
    );
  };

  // WhatsApp वर RSVP पाठवणे
  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    const nameText = guestName.trim() || "स्नेही पाहुणे";
    const eventsText =
      selectedEvents.length > 0
        ? selectedEvents.join(", ")
        : "शुभविवाह व स्नेहभोजन";

    const message = `नमस्कार! मी *${nameText}*.\nमी *${groomName} व ${brideName}* यांच्या लग्नासाठी *${guestCount} माणसांसह* उपस्थित राहणार आहे.\nकार्यक्रम: ${eventsText}`;
    const phone = String(rsvp.whatsappNumber || "919876543210").replace(
      /\D/g,
      ""
    );
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const galleryPhotos = Array.isArray(gallery.photos)
    ? gallery.photos.slice(0, 4)
    : [];
  const eventOptions = Array.isArray(rsvp.eventOptions)
    ? rsvp.eventOptions
    : [];
  const contacts = Array.isArray(contactInfo.contacts)
    ? contactInfo.contacts
    : [];
  const travelTips = Array.isArray(contactInfo.travelTips)
    ? contactInfo.travelTips
    : [];
  const hostFamilies = Array.isArray(hostsAndKids.families)
    ? hostsAndKids.families
    : [];

  return (
    <div className="invitation-inside">
      {/* बॅकग्राउंड म्युझिक */}
      <audio ref={audioRef} src={bgMusic} loop preload="auto" />

      {/* पत्रिकेच्या आत वरच्या उजव्या कोपऱ्यातील स्पीकर बटण */}
      <button
        type="button"
        onClick={handleToggleMusic}
        className={`music-inside-btn ${isMusicOn ? "is-playing" : ""}`}
        aria-label={isMusicOn ? "संगीत बंद करा" : "संगीत सुरू करा"}
        title={isMusicOn ? "संगीत बंद करा" : "संगीत सुरू करा"}
      >
        {isMusicOn ? "🔊" : "🔇"}
      </button>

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

            <div className="couple-photo-arch">
              <img
                src={couplePhoto}
                alt={`${groomName} व ${brideName}`}
                loading="eager"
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
            पृष्ठ २ : फक्त साखरपुडा सोहळा
        ========================================= */}
        {sakharpuda.title && (
          <section className="invitation-snap-page">
            <div className="invitation-border story-theme">
              <span className="corner-curve top-left" />
              <span className="corner-curve top-right" />
              <span className="corner-curve bottom-left" />
              <span className="corner-curve bottom-right" />

              <p className="section-kicker">✦ शुभ आरंभ ✦</p>
              <h2 className="section-heading">{sakharpuda.title}</h2>
              <p className="section-subheading">{sakharpuda.subtitle}</p>

              {sakharpuda.photo && (
                <div className="event-photo-frame sakharpuda-frame">
                  <img
                    src={sakharpuda.photo}
                    alt="साखरपुडा सोहळा"
                    onError={handleImgFallback(couplePhoto)}
                    loading="lazy"
                  />
                </div>
              )}

              {sakharpuda.description && (
                <p className="event-description">{sakharpuda.description}</p>
              )}

              <div className="info-cards-stack">
                <div className="wedding-info-card">
                  <small>📅 दिनांक</small>
                  <strong>{sakharpuda.date}</strong>
                </div>
                <div className="wedding-info-card">
                  <small>🕖 वेळ</small>
                  <strong>{sakharpuda.time}</strong>
                </div>
                <div className="wedding-info-card">
                  <small>📍 स्थळ</small>
                  <strong>{sakharpuda.venue}</strong>
                </div>
              </div>

              <div className="scroll-cue">
                <span>पुढील पृष्ठ पाहण्यासाठी खाली सरका</span>
                <span className="bounce-arrow">⌄</span>
              </div>
            </div>
          </section>
        )}

        {/* =========================================
            पृष्ठ ३ : मुख्य विवाह निमंत्रण
        ========================================= */}
        <section className="invitation-snap-page">
          <div className="invitation-border">
            <span className="corner-curve top-left" />
            <span className="corner-curve top-right" />
            <span className="corner-curve bottom-left" />
            <span className="corner-curve bottom-right" />

            <div className="ganesh-glow">
              <img src="/images/ganesh.jpg" alt="श्री गणेश" />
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

            <div className="sang-divider">
              <span />
              <b>सह</b>
              <span />
            </div>

            {(brideGrandparents.motherName || brideGrandparents.fatherName) && (
              <>
                <p className="label-small">आदरणीय</p>
                <h2 className="elder-names">
                  {brideGrandparents.motherName} व{" "}
                  {brideGrandparents.fatherName}
                </h2>
                <p className="label-small">
                  {brideGrandparents.relation || "यांची नात"}
                </p>
              </>
            )}

            <h2 className="person-name">
              <span>{brideTitle}</span> {brideName}
            </h2>
            <p className="parents-subtext">
              (सुकन्या : {brideFamily.motherName} व {brideFamily.fatherName})
            </p>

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
            पृष्ठ ४ : लाईव्ह काउंटडाऊन व Save the Date
        ========================================= */}
        <section className="invitation-snap-page">
          <div className="invitation-border countdown-theme">
            <span className="corner-curve top-left" />
            <span className="corner-curve top-right" />
            <span className="corner-curve bottom-left" />
            <span className="corner-curve bottom-right" />

            <p className="section-kicker">✦ Save The Date ✦</p>
            <h2 className="section-heading">
              {countdown.title || "मंगल क्षणाची प्रतीक्षा"}
            </h2>
            <p className="section-subheading">{countdown.subtitle}</p>

            <div className="gold-divider">
              <span />
              <i>♥</i>
              <span />
            </div>

            <div className="countdown-grid">
              <div className="countdown-box">
                <strong>{String(timeLeft.days).padStart(2, "0")}</strong>
                <span>दिवस</span>
              </div>
              <div className="countdown-box">
                <strong>{String(timeLeft.hours).padStart(2, "0")}</strong>
                <span>तास</span>
              </div>
              <div className="countdown-box">
                <strong>{String(timeLeft.minutes).padStart(2, "0")}</strong>
                <span>मिनिटे</span>
              </div>
              <div className="countdown-box">
                <strong>{String(timeLeft.seconds).padStart(2, "0")}</strong>
                <span>सेकंद</span>
              </div>
            </div>

            <div className="wedding-info-card full-w">
              <small>📅 शुभमुहूर्त</small>
              <strong>
                {countdown.displayDate ||
                  `${weddingCeremony.date || ""} • ${weddingCeremony.time || ""}`}
              </strong>
            </div>

            {countdown.calendarUrl && (
              <a
                href={countdown.calendarUrl}
                target="_blank"
                rel="noreferrer"
                className="map-action-btn"
              >
                🗓️ कॅलेंडरमध्ये सेव्ह करा ↗
              </a>
            )}

            <div className="scroll-cue">
              <span>पुढील पृष्ठ पाहण्यासाठी खाली सरका</span>
              <span className="bounce-arrow">⌄</span>
            </div>
          </div>
        </section>

        {/* =========================================
            पृष्ठ ५ : हळदी समारंभ (फोटोसह)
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
                <img
                  src={haldi.photo}
                  alt="हळदी समारंभ"
                  onError={handleImgFallback(couplePhoto)}
                  loading="lazy"
                />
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
            पृष्ठ ६ : मेहंदी आणि संगीत समारंभ (फोटोसह)
        ========================================= */}
        <section className="invitation-snap-page">
          <div className="invitation-border sangeet-theme">
            <span className="corner-curve top-left" />
            <span className="corner-curve top-right" />
            <span className="corner-curve bottom-left" />
            <span className="corner-curve bottom-right" />

            <p className="section-kicker">✦ सूर आणि ताल ✦</p>
            <h2 className="section-heading">{sangeet.title}</h2>
            <p className="section-subheading">{sangeet.subtitle}</p>

            {sangeet.photo && (
              <div className="event-photo-frame sangeet-frame">
                <img
                  src={sangeet.photo}
                  alt="मेहंदी आणि संगीत"
                  onError={handleImgFallback(couplePhoto)}
                  loading="lazy"
                />
              </div>
            )}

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
            पृष्ठ ७ : प्री-वेडिंग फोटो गॅलरी
        ========================================= */}
        {galleryPhotos.length > 0 && (
          <section className="invitation-snap-page">
            <div className="invitation-border">
              <span className="corner-curve top-left" />
              <span className="corner-curve top-right" />
              <span className="corner-curve bottom-left" />
              <span className="corner-curve bottom-right" />

              <p className="section-kicker">✦ प्री-वेडिंग गॅलरी ✦</p>
              <h2 className="section-heading">
                {gallery.title || "आठवणींचा अल्बम"}
              </h2>
              <p className="section-subheading">{gallery.subtitle}</p>

              <div className="gallery-grid">
                {galleryPhotos.map((item, idx) => (
                  <figure className="gallery-item" key={idx}>
                    <img
                      src={item.src}
                      alt={item.caption || "विवाह क्षण"}
                      onError={handleImgFallback(
                        idx % 2 === 0 ? couplePhoto : haldi.photo || couplePhoto
                      )}
                      loading="lazy"
                    />
                    {item.caption && <figcaption>{item.caption}</figcaption>}
                  </figure>
                ))}
              </div>

              <div className="scroll-cue">
                <span>पुढील पृष्ठ पाहण्यासाठी खाली सरका</span>
                <span className="bounce-arrow">⌄</span>
              </div>
            </div>
          </section>
        )}

        {/* =========================================
            पृष्ठ ८ : मुख्य विवाह सोहळा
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
            पृष्ठ ९ : स्नेहभोजन / रिसेप्शन (फोटोसह)
        ========================================= */}
        {reception.title && (
          <section className="invitation-snap-page">
            <div className="invitation-border reception-theme">
              <span className="corner-curve top-left" />
              <span className="corner-curve top-right" />
              <span className="corner-curve bottom-left" />
              <span className="corner-curve bottom-right" />

              <p className="section-kicker">✦ शाही स्वागत ✦</p>
              <h2 className="section-heading">{reception.title}</h2>
              <p className="section-subheading">{reception.subtitle}</p>

              {reception.photo && (
                <div className="event-photo-banner">
                  <img
                    src={reception.photo}
                    alt="स्नेहभोजन समारंभ"
                    onError={handleImgFallback(couplePhoto)}
                    loading="lazy"
                  />
                </div>
              )}

              <div className="info-cards-stack">
                <div className="wedding-info-card">
                  <small>📅 दिनांक</small>
                  <strong>{reception.date}</strong>
                </div>
                <div className="wedding-info-card">
                  <small>🕛 वेळ</small>
                  <strong>{reception.time}</strong>
                </div>
                <div className="wedding-info-card">
                  <small>📍 स्थळ</small>
                  <strong>{reception.venue}</strong>
                </div>
              </div>

              {reception.note && (
                <p className="event-description">{reception.note}</p>
              )}

              <div className="scroll-cue">
                <span>पुढील पृष्ठ पाहण्यासाठी खाली सरका</span>
                <span className="bounce-arrow">⌄</span>
              </div>
            </div>
          </section>
        )}

        {/* =========================================
            पृष्ठ १० : आगमन कळवा / WhatsApp RSVP
        ========================================= */}
        <section className="invitation-snap-page">
          <div className="invitation-border">
            <span className="corner-curve top-left" />
            <span className="corner-curve top-right" />
            <span className="corner-curve bottom-left" />
            <span className="corner-curve bottom-right" />

            <p className="section-kicker">✦ RSVP ✦</p>
            <h2 className="section-heading">{rsvp.title || "आगमन कळवा"}</h2>
            <p className="section-subheading">{rsvp.subtitle}</p>

            <form className="rsvp-form" onSubmit={handleRsvpSubmit}>
              <input
                type="text"
                className="rsvp-input"
                placeholder="तुमचे पूर्ण नाव लिहा"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                required
              />

              <select
                className="rsvp-input"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
              >
                <option value="1">१ माणूस</option>
                <option value="2">२ माणसे</option>
                <option value="3">३ माणसे</option>
                <option value="4">४ माणसे</option>
                <option value="5+">५ किंवा अधिक माणसे</option>
              </select>

              {eventOptions.length > 0 && (
                <div className="rsvp-events-list">
                  {eventOptions.map((ev, idx) => (
                    <label className="rsvp-checkbox-label" key={idx}>
                      <input
                        type="checkbox"
                        checked={selectedEvents.includes(ev)}
                        onChange={() => toggleEventOption(ev)}
                      />
                      <span>{ev}</span>
                    </label>
                  ))}
                </div>
              )}

              <button type="submit" className="whatsapp-submit-btn">
                💬 व्हॉट्सॲपवर उपस्थिती कळवा
              </button>
            </form>

            <div className="scroll-cue">
              <span>पुढील पृष्ठ पाहण्यासाठी खाली सरका</span>
              <span className="bounce-arrow">⌄</span>
            </div>
          </div>
        </section>

        {/* =========================================
            पृष्ठ ११ : संपर्क व प्रवास मार्गदर्शन
        ========================================= */}
        {(contacts.length > 0 || travelTips.length > 0) && (
          <section className="invitation-snap-page">
            <div className="invitation-border">
              <span className="corner-curve top-left" />
              <span className="corner-curve top-right" />
              <span className="corner-curve bottom-left" />
              <span className="corner-curve bottom-right" />

              <p className="section-kicker">✦ सहाय्य व मार्गदर्शन ✦</p>
              <h2 className="section-heading contact-heading">
                {contactInfo.title || "संपर्क आणि प्रवास"}
              </h2>
              <p className="section-subheading">{contactInfo.subtitle}</p>

              <div className="contact-cards-list">
                {contacts.map((person, idx) => (
                  <div className="contact-card" key={idx}>
                    <div>
                      <strong>{person.name}</strong>
                      <small>{person.role}</small>
                    </div>
                    <a
                      href={`tel:${person.phone}`}
                      className="call-number-link"
                    >
                      📞 {person.displayPhone || person.phone}
                    </a>
                  </div>
                ))}
              </div>

              {travelTips.length > 0 && (
                <div className="travel-info-box">
                  {travelTips.map((tip, idx) => (
                    <div className="travel-tip-row" key={idx}>
                      <span>{tip.icon}</span>
                      <p>
                        <strong>{tip.label}:</strong> {tip.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="scroll-cue">
                <span>पुढील पृष्ठ पाहण्यासाठी खाली सरका</span>
                <span className="bounce-arrow">⌄</span>
              </div>
            </div>
          </section>
        )}

        {/* =========================================
            पृष्ठ १२ : निमंत्रक व बालगोपाळ (फोटोसह)
        ========================================= */}
        {(hostFamilies.length > 0 || hostsAndKids.kidsCorner) && (
          <section className="invitation-snap-page">
            <div className="invitation-border hosts-theme">
              <span className="corner-curve top-left" />
              <span className="corner-curve top-right" />
              <span className="corner-curve bottom-left" />
              <span className="corner-curve bottom-right" />

              <p className="section-kicker">
                {hostsAndKids.subtitle || "आपले नम्र"}
              </p>
              <h2 className="section-heading">
                {hostsAndKids.title || "निमंत्रक परिवार"}
              </h2>

              {hostFamilies.length > 0 && (
                <div className="hosts-list-box">
                  {hostFamilies.map((fam, idx) => (
                    <p key={idx}>{fam}</p>
                  ))}
                </div>
              )}

              {hostsAndKids.kidsCorner && (
                <div className="kids-corner-card">
                  {hostsAndKids.kidsCorner.photo && (
                    <div className="kids-avatar">
                      <img
                        src={hostsAndKids.kidsCorner.photo}
                        alt="बालगोपाळ"
                        onError={handleImgFallback(couplePhoto)}
                        loading="lazy"
                      />
                    </div>
                  )}
                  <p className="kids-title">
                    🎈 {hostsAndKids.kidsCorner.title} 🎈
                  </p>
                  <p className="kids-msg">
                    "{hostsAndKids.kidsCorner.message}"
                  </p>
                  <strong className="kids-names">
                    - {hostsAndKids.kidsCorner.names}
                  </strong>
                </div>
              )}

              <div className="scroll-cue">
                <span>पुढील पृष्ठ पाहण्यासाठी खाली सरका</span>
                <span className="bounce-arrow">⌄</span>
              </div>
            </div>
          </section>
        )}

        {/* =========================================
            पृष्ठ १३ : शेवटचे आशीर्वाद पृष्ठ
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