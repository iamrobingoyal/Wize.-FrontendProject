export const productLoop = [
  {
    id: "check",
    to: "/shield",
    icon: "shield",
    step: "01",
    title: "Check a message",
    text: "Paste something suspicious. Wize highlights urgency, secret-code requests and unsafe links in plain language.",
    cta: "Check now",
    free: true,
  },
  {
    id: "learn",
    to: "/learn",
    icon: "learn",
    step: "02",
    title: "Learn why it works",
    text: "Short lessons on UPI, wallets, OTPs and QR codes, so the next request does not feel brand new.",
    cta: "Open lessons",
    free: true,
  },
  {
    id: "practice",
    to: "/practice",
    icon: "practice",
    step: "03",
    title: "Practise the pause",
    text: "Six realistic missions. Wrong tap costs nothing. Right reflex is what you take into real life.",
    cta: "Start missions",
    free: false,
  },
  {
    id: "progress",
    to: "/dashboard",
    icon: "progress",
    step: "04",
    title: "Watch your reflex grow",
    text: "Accuracy, completed missions and a private activity trail, kept on this device.",
    cta: "See progress",
    free: false,
  },
];

export const gateMeta = {
  "/practice": {
    title: "Practice missions live in your training profile",
    lede: "Rehearse the decision before a real message tries to rush you. Your score stays on this device.",
  },
  "/dashboard": {
    title: "Progress is personal",
    lede: "Log in to keep missions, accuracy and milestones attached to a local profile on this browser.",
  },
  "/safety": {
    title: "Habits need a profile to stick",
    lede: "Tick the five safety habits and Wize will remember them next time you open this browser.",
  },
};

export const unlocks = [
  "Six practice missions with feedback",
  "A private progress board and XP",
  "Safety habits that save on this device",
];
