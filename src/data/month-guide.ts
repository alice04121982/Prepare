/**
 * Words for /30-day-kit. The amounts on that page come from the engine
 * (src/data/month-kit.ts), never from here, so they cannot drift from the
 * planner. This file holds only the plain-English explanation of each part.
 */

export type MonthPart = {
  title: string;
  /** Planner categories (kit line `category`) that belong to this part. */
  categories: string[];
  /** Two sentences at most: what it is for and the main rule. */
  summary: string;
  /** Line ids to show amounts for, in order. */
  show: string[];
};

export const monthParts: MonthPart[] = [
  {
    title: "water",
    categories: ["Water"],
    summary:
      "Plan 3 litres per person per day to drink, plus extra for cooking and washing. A month is too much to bottle, so store 2 weeks and cover the rest with large containers, a filter and tablets.",
    show: ["water", "water-extra", "water-filter", "purify"],
  },
  {
    title: "food",
    categories: ["Food"],
    summary:
      "Plan by calories, not by tins: about 2,000 kcal per adult per day. Build it from rice, pasta, oats, lentils, tinned fish and vegetables, oil, long-life milk, tea and salt, with some comfort food.",
    show: ["m-grains", "oats", "m-pulses", "tins", "oil", "milk"],
  },
  {
    title: "cooking",
    categories: ["Cooking"],
    summary:
      "A 2-burner camping stove, a spare single burner and 6 to 10 canisters of gas. Outdoors only. Cooking is where most of the risk is, so read the safety page first.",
    show: ["stove", "stove-spare", "gas", "pan", "kettle", "lighter", "tin-opener"],
  },
  {
    title: "warmth",
    categories: ["Warmth"],
    summary:
      "Keep one room warm rather than the whole home. Sleeping bags, blankets, thermal layers, hats, hot-water bottles and flasks do most of the work.",
    show: ["m-sleepbag", "m-blankets", "m-thermals", "m-hats", "m-hwb", "m-flask"],
  },
  {
    title: "power and communication",
    categories: ["Power and light", "Communication"],
    summary:
      "Enough to keep phones, a radio and lights going, and a way to recharge. Radio first: in a long outage it is how you hear what is happening.",
    show: ["powerbank", "solar", "radio", "torch", "batteries", "powerstation"],
  },
  {
    title: "safety",
    categories: ["Safety"],
    summary:
      "A carbon monoxide alarm is the highest priority on the whole list. Then smoke alarms, a fire blanket, a small extinguisher and a first aid kit.",
    show: ["co-alarm", "smoke-alarm", "fire-blanket", "extinguisher", "firstaid"],
  },
  {
    title: "sanitation and hygiene",
    categories: ["Sanitation"],
    summary:
      "Bin bags, wet wipes, soap, toothpaste and toilet paper for a month, and a bucket toilet as a fallback if flushing stops.",
    show: ["binbags", "wipes", "m-soap", "loo", "bucket-loo"],
  },
  {
    title: "money and documents",
    categories: ["Cash and documents"],
    summary:
      "A few hundred pounds in small notes and coins, in case card payments and cash machines are down, and paper copies of your ID, insurance and key phone numbers.",
    show: ["cash", "documents"],
  },
  {
    title: "medicines",
    categories: ["First aid and medication"],
    summary:
      "A prescription buffer of up to 28 days where your GP allows, plus pet and baby items if you need them. Never ration a medicine: ask a pharmacist.",
    show: ["prescriptions", "otc", "lenses"],
  },
];

/** What a small power station can and cannot run. Typical figures: check the label on yours. */
export const stationRuns: { what: string; watts: string }[] = [
  { what: "Phone charger", watts: "5 to 20 W" },
  { what: "LED lamps and lanterns", watts: "5 to 10 W each" },
  { what: "Wi-Fi router", watts: "about 10 W" },
  { what: "Radio", watts: "5 to 10 W" },
  { what: "Laptop", watts: "40 to 70 W" },
];

export const stationCannot: { what: string; watts: string }[] = [
  { what: "Electric hob or oven", watts: "1,500 to 3,000 W" },
  { what: "Electric kettle", watts: "2,000 to 3,000 W" },
  { what: "Electric heater", watts: "1,000 to 2,500 W" },
  { what: "Hairdryer", watts: "1,500 to 2,200 W" },
  { what: "Microwave", watts: "800 to 1,500 W" },
];

export const monthSources: { label: string; publisher: string; url: string }[] = [
  { label: "Get prepared for emergencies", publisher: "UK Government (Cabinet Office)", url: "https://prepare.campaign.gov.uk/get-prepared-for-emergencies/" },
  { label: "Understanding calories", publisher: "NHS", url: "https://www.nhs.uk/live-well/healthy-weight/understanding-calories/" },
  { label: "Carbon monoxide poisoning", publisher: "NHS", url: "https://www.nhs.uk/conditions/carbon-monoxide-poisoning/" },
  { label: "Keep warm, keep well", publisher: "NHS", url: "https://www.nhs.uk/live-well/seasonal-health/keep-warm-keep-well/" },
  { label: "How to get an emergency supply of medicine", publisher: "NHS", url: "https://www.nhs.uk/nhs-services/pharmacies/how-to-get-an-emergency-supply-of-medicine/" },
  { label: "Weather warnings and advice", publisher: "Met Office", url: "https://www.metoffice.gov.uk/weather/warnings-and-advice/uk-warnings" },
  { label: "National Risk Register 2025", publisher: "UK Government (Cabinet Office)", url: "https://www.gov.uk/government/publications/national-risk-register-2025" },
];

export const monthChecked = "2026-12-05";
