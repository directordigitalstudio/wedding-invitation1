// =====================================
// WEDDING INVITATION & EVENTS DETAILS
// =====================================

export const invitationData = {

// बॅकग्राउंड म्युझिक फाइल (public/music/wedding.mp3)
  bgMusic: "/music/wedding.mp3",

  // नवरदेवाचे आजी-आजोबा
  grandparents: {
    motherName: "श्रीमती शांताबाई तुकाराम देशमुख",
    fatherName: "श्री. तुकाराम रामराव देशमुख",
relation: "यांचे नातू",
  },

  // नवरीचे आजी-आजोबा (नवीन जोडलेले)
  brideGrandparents: {
    motherName: "श्रीमती पार्वतीबाई बाळासाहेब पाटील",
    fatherName: "श्री. बाळासाहेब गोविंदराव पाटील",
relation: "यांची नात",
  },

  groomTitle: "चि.",
  groomName: "राहुल",

  brideTitle: "चि. सौ. का.",
  brideName: "प्रिया",

  // नवरी-नवरदेवाचा मुख्य फोटो (Box उघडल्यावर पहिले दिसेल)
  couplePhoto: "/images/couplePhoto.png",
  coupleQuote: "दोन मनांचे सुंदर मिलन, आयुष्यभराची साथ...",

  groomFamily: {
    fatherName: "श्री. संतोष तुकाराम देशमुख",
    motherName: "सौ. सुनीता संतोष देशमुख",
    relation: "सुपुत्र",
  },

  brideFamily: {
    fatherName: "श्री. राजेंद्र बालासाहेब पाटील",
    motherName: "सौ. संगीता राजेंद्र पाटील",
    relation: "सुपुत्री",
  },

  invitationMessage:
    "आमच्या शुभविवाहाच्या मंगलमय प्रसंगी आपण सहकुटुंब उपस्थित राहून वधू-वरांना शुभाशीर्वाद द्यावेत, ही नम्र विनंती.",

  haldi: {
    title: "हळदी समारंभ",
    subtitle: "पिवळ्या रंगाची उधळण आणि आनंदाचा सोहळा",
    date: "१२ फेब्रुवारी २०२७",
    time: "सकाळी १०:०० वाजता",
    venue: "वसमत रोड, परभणी",
    description:
      "प्रेम, हास्य आणि मंगलमय आशीर्वादांनी नटलेल्या या हळदी समारंभात आपले सहर्ष स्वागत आहे.",

photo: "/images/haldi.png",  },

  sangeet: {
    title: "मेहंदी आणि संगीत",
    subtitle: "सूर, ताल आणि आनंदाची मैफल",
    date: "१२ फेब्रुवारी २०२७",
    time: "सायंकाळी ०७:०० वाजता",
    venue: "जिंतूर रोड, परभणी",
    description:
      "मेंदीच्या रंगात आणि संगीताच्या सुरांत न्हाऊन निघालेल्या या खास संध्याकाळी नक्की या.",
  },

  weddingCeremony: {
    title: "शुभविवाह सोहळा",
    subtitle: "गोरज मुहूर्तावर मंगल परिणय",
    date: "१३ फेब्रुवारी २०२७",
    time: "सकाळी ११:३० वाजता",
    venue: "वसमत रोड",
    address: "परभणी, महाराष्ट्र - ४३१४०१",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Parbhani+Maharashtra",
  },

  // शेवटचे आशीर्वाद पेज
  ashirwad: {
    title: "स्नेह आणि आशीर्वाद",
    message:
      "तुमच्या उपस्थितीने आणि शुभाशीर्वादाने आमच्या नवीन आयुष्याची सुरुवात अधिक मंगलमय होईल. आपल्या आगमनाची आतुरतेने वाट पाहत आहोत.",
    hosts: "समस्त देशमुख व पाटील परिवार आणि आप्तेष्ट",
    footerMessage: "आपली उपस्थिती हीच आमच्यासाठी अनमोल भेट!",
  },
};

export const flowerColors = [
  "#D4AF37",
  "#E5C158",
  "#C59B27",
  "#F3D999",
  "#E9B95E",
];

export const burstPetals = Array.from({ length: 100 }, (_, index) => {
  const angle = (index * 137.5 * Math.PI) / 180;
  const distance = 110 + (index % 7) * 35;

  return {
    id: index,
    x: `${Math.cos(angle) * distance}px`,
    y: `${Math.sin(angle) * distance}px`,
    delay: `${(index % 10) * 0.012}s`,
    duration: `${1.5 + (index % 5) * 0.18}s`,
    size: `${10 + (index % 5) * 4}px`,
    rotate: `${index * 47}deg`,
    color: flowerColors[index % flowerColors.length],
  };
});

export const gentlePetals = Array.from({ length: 45 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 100}%`,
  delay: `${(index % 15) * 0.42}s`,
  duration: `${6 + (index % 6) * 0.8}s`,
  drift: `${(index % 2 === 0 ? 1 : -1) * (20 + (index % 5) * 12)}px`,
  size: `${8 + (index % 4) * 3}px`,
  color: flowerColors[index % flowerColors.length],
}));

export const sparkles = Array.from({ length: 50 }, (_, index) => ({
  id: index,
  left: `${(index * 29 + 13) % 100}%`,
  top: `${(index * 41 + 9) % 100}%`,
  delay: `${(index % 12) * 0.07}s`,
}));