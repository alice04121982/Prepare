/**
 * The one-page plan to fill in with friends and neighbours, for
 * /neighbour-plan and the offline guide. A paper template on purpose: it
 * collects nothing, so nothing here changes /privacy.
 */

export const planHowTo = [
  {
    title: "Ask two or three people",
    body: "Neighbours, friends or family who live within a few minutes' walk. Anyone older, on their own or with young children is a good place to start.",
  },
  {
    title: "Fill it in together",
    body: "Print the sheet, or copy it onto paper, and fill it in over a cup of tea. It takes about half an hour. Only write down what each person is happy to share.",
  },
  {
    title: "Each keep a copy",
    body: "Keep it indoors, with your list of key numbers. Do not post it online or leave it where a stranger can read it.",
  },
];

export type PlanRow = { prompt?: string };

/** Who checks on whom: a row per household, with blanks to write in. */
export const checkColumns = ["Who we check on", "Address and phone", "Who checks on them", "When and how"];
export const checkRows = 5;
export const checkExample = "Example: Mrs Patel, number 12. Knock at 9am and 5pm. Checked by us and by Sam at number 14.";

/** Starter prompts for what a street can share. The right-hand cell is for names. */
export const shareColumns = ["What we can share", "Who has it, and how to ask"];
export const shareRows = [
  "A hot meal or a stove to cook on",
  "A place to charge phones and power banks",
  "A warm room, spare bedding or sleeping bags",
  "Water containers and a filter",
  "A car, and someone who can drive it",
  "First aid training or medical skills",
  "Tools, a ladder, a torch or a wheelbarrow",
  "Baby, pet or older-person supplies",
  "Something else:",
];

export const phonesDown = [
  { label: "First meeting place", hint: "A place you can all walk to safely, such as a hall, a church or a community centre." },
  { label: "Second meeting place", hint: "In case the first is closed or unsafe." },
  { label: "Time we meet", hint: "For example, every day at 10am for 30 minutes, until things are back to normal." },
  { label: "Our 'OK' signal", hint: "For example, a sheet of paper in the front window: 'OK' on one side, 'HELP' on the other." },
  { label: "Our message board", hint: "A noticeboard, a gate or a door where we leave notes for each other." },
];

export const extraHelp = [
  "Anyone who relies on medical equipment or has a health condition (ask first)",
  "Anyone who cannot get out or up the stairs easily",
  "Anyone with a baby, a young child or a pet who needs looking after",
  "Anyone who does not speak English well, or has no phone or internet",
];

export const planNumbers = [
  { number: "999", what: "Fire, ambulance or police, when someone is in danger" },
  { number: "111", what: "NHS, when it is urgent but not an emergency" },
  { number: "105", what: "Power cut" },
  { number: "0800 111 999", what: "Gas emergency" },
];

export const planSources = [
  { label: "Get involved in your community", publisher: "UK Government (Cabinet Office)", url: "https://prepare.campaign.gov.uk/get-involved-in-your-community/" },
  { label: "Get prepared for emergencies", publisher: "UK Government (Cabinet Office)", url: "https://prepare.campaign.gov.uk/get-prepared-for-emergencies/" },
  { label: "Priority Services Register", publisher: "Energy and water suppliers", url: "https://www.thepsr.co.uk/" },
];
