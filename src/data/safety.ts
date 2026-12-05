/**
 * Safety at home when the power, heating or water is off: the content of
 * /safety, and the same words in the offline guide. Copy follows
 * docs/tone-of-voice.md: plain, short, second person, no scare words.
 * Sources are listed on the page. `verified` stays false until a person has
 * opened every source and checked the page against it, as with guides.
 */

export type SafetyRule = {
  title: string;
  /** One or two sentences: the rule and the reason. */
  body: string;
  /** Short, concrete things to do or not do. */
  points: string[];
};

export const safetyRules: SafetyRule[] = [
  {
    title: "never use a stove, barbecue, charcoal or fire pit indoors",
    body: "They give off carbon monoxide, which you cannot see, smell or taste. It kills. This includes a garage, a tent, a caravan, a porch and an enclosed balcony.",
    points: [
      "Cook outside, on flat ground, well away from doors, windows and vents so fumes cannot drift in.",
      "Never bring a barbecue or charcoal indoors to warm a room, even when it looks out. It keeps giving off fumes after the flame has gone.",
      "Never heat a room with a gas oven or hob.",
      "Never leave a stove alone, and keep children and pets away from it.",
    ],
  },
  {
    title: "store gas canisters cool, dry and ventilated",
    body: "Keep them out of direct sun and away from heat, flames and the boiler. Keep only a few indoors, and the rest in a ventilated shed or outbuilding.",
    points: [
      "Store them upright, in a cool, dry, aired place. Not in a hot loft, a car boot or below ground.",
      "Check each canister for dents, rust and leaks before you use it. Never heat or puncture one.",
      "Fit and remove them outdoors. Screw-thread canisters can be taken off and put back safely.",
      "Check your home insurance and tenancy agreement for rules on storing gas.",
    ],
  },
  {
    title: "never run a petrol generator indoors or plug it into a socket",
    body: "Petrol and diesel generators give off carbon monoxide, and they must run outside. Plugging one into a wall socket sends power back into the network and into your wiring.",
    points: [
      "Run it outdoors, well away from doors, windows and vents. Never in a garage, even with the door open.",
      "Plug appliances into the generator with a heavy-duty outdoor extension lead. Do not back-feed through a wall socket.",
      "A generator can only be connected to a home's wiring through a changeover switch fitted by a qualified electrician.",
      "Switch it off and let it cool before you refuel. Store fuel outside, in approved containers.",
    ],
  },
  {
    title: "fit alarms, and keep a fire blanket in the kitchen",
    body: "A carbon monoxide alarm is the highest priority on the 30 day list. More candles, stoves and heaters also mean more fire risk.",
    points: [
      "Fit a battery carbon monoxide alarm in each room with a gas, oil or solid fuel appliance, and one near where you sleep. Choose alarms marked EN 50291.",
      "Test every smoke and carbon monoxide alarm today, then monthly.",
      "Use battery lanterns and torches, not candles. If you do use a candle, never leave it.",
      "Keep a fire blanket in the kitchen and a small extinguisher. If a fire is not small, get out, stay out and call 999.",
    ],
  },
];

/** NHS list of symptoms. They are easily mistaken for flu or food poisoning. */
export const coSymptoms = [
  "A headache",
  "Dizziness",
  "Feeling or being sick",
  "Tiredness and confusion",
  "Stomach pain",
  "Shortness of breath",
];

export const ifUnwell = {
  title: "if an alarm sounds, or you feel unwell near a stove or heater",
  steps: [
    "Stop using the stove, heater or generator, if you can do it safely.",
    "Get into fresh air. Open doors and windows on your way out.",
    "Call 999 if anyone is seriously unwell, has collapsed or has passed out. Call 111 if you are unsure.",
    "Do not go back in. Have it checked by a Gas Safe registered engineer before you use the appliance again.",
  ],
};

export type SafetyNumber = { number: string; tel: string; what: string };

/** The numbers that matter in this page, with the tel: value to dial. */
export const safetyNumbers: SafetyNumber[] = [
  { number: "999", tel: "999", what: "Fire, ambulance or police, when someone is in danger. Free." },
  { number: "111", tel: "111", what: "NHS, when it is urgent but not an emergency. Free. Also at 111.nhs.uk." },
  { number: "0800 111 999", tel: "0800111999", what: "National Gas Emergency Service, if you smell gas. Free." },
  { number: "105", tel: "105", what: "Power cut, anywhere in Great Britain. Free." },
];

export const safetySources: { label: string; publisher: string; url: string }[] = [
  { label: "Carbon monoxide poisoning", publisher: "NHS", url: "https://www.nhs.uk/conditions/carbon-monoxide-poisoning/" },
  { label: "When to use 111", publisher: "NHS", url: "https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-use-111/" },
  { label: "Get prepared for emergencies", publisher: "UK Government (Cabinet Office)", url: "https://prepare.campaign.gov.uk/get-prepared-for-emergencies/" },
  { label: "Gas safety advice", publisher: "Gas Safe Register", url: "https://www.gassaferegister.co.uk/" },
];

export const safetyChecked = "2026-12-05";
