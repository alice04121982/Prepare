/**
 * The 30 day list: "month-long resilience" (docs/month-kit.md).
 *
 * The government asks households to be ready for at least 3 days. This list
 * is an optional step up for anyone who wants to stay safe, warm, fed and
 * able to cook for a month if power, water, payments or shops are disrupted.
 * It is built from the same Household the rest of the planner uses, so every
 * amount scales with who lives there.
 *
 * Why a builder of its own: the general rules in kit-rules.ts stretch a
 * 3 day list. A month needs different things, not just more of them
 * (calorie-based food, a two-burner stove and a spare, gas by the month,
 * sleeping bags, a carbon monoxide alarm, a bucket toilet fallback), so they
 * are written out here. kit-rules.ts calls buildMonthKit() the way it calls
 * buildGrabBag(). Only types are imported from kit-rules.ts, so there is no
 * import cycle at runtime.
 *
 * Line ids that already exist in the home kit (water, tins, torch, radio,
 * powerbank and so on) are reused on purpose: they keep their products in
 * products.ts, and a household that ticks "I have it" on one list has it on
 * all of them. Lines that are new here carry an Amazon search and a rough
 * price band, and no product until someone has opened a listing by hand
 * (docs/product-policy.md).
 *
 * Every figure below is a planning figure, rounded up, and says so.
 */
import type { Household, KitLine, KitTask } from "@/data/kit-rules";

export const MONTH_DAYS = 30;

/** Kilocalories a day: the NHS figure for the average woman, as a flat planning figure for an adult. */
export const KCAL_ADULT = 2000;
/** Our planning figure for ages 3 to 17, which vary a lot with age. Three quarters of an adult. */
export const KCAL_CHILD = 1500;

/** Bottled and stored water covers this many days; the filter and tablets cover the rest. */
export const STORED_WATER_DAYS = 14;

const ceil = Math.ceil;
const people = (n: number) => `${n} ${n === 1 ? "person" : "people"}`;

/** Kilocalories a day the household plans to eat. Babies are fed on milk, counted separately. */
export function monthKcalPerDay(h: Pick<Household, "adults" | "children">): number {
  return KCAL_ADULT * h.adults + KCAL_CHILD * h.children;
}

/** Drinking water a day: 3 litres each, plus 2 for each baby's feeds. Same rule as the home kit. */
function waterPerDay(h: Household): number {
  return 3 * (h.adults + h.children) + 2 * h.babies;
}

export function buildMonthKit(h: Household): { lines: KitLine[]; tasks: KitTask[] } {
  const d = MONTH_DAYS;
  const all = h.adults + h.children + h.babies;
  const drinkers = h.adults + h.children;
  const nonBabies = drinkers;
  /** Adult equivalents: a child counts three quarters, so food follows the kcal figures. */
  const ae = h.adults + 0.75 * h.children;
  const kcalDay = monthKcalPerDay(h);
  const kcalMonth = kcalDay * d;
  const fmt = (n: number) => n.toLocaleString("en-GB");

  const perDay = waterPerDay(h);
  const wholeMonth = perDay * d;
  const storedLitres = perDay * STORED_WATER_DAYS;

  const lines: KitLine[] = [
    // ---------------------------------------------------------------- Water
    {
      id: "water",
      search: "still water 1.5l 6 pack",
      category: "Water",
      item: "Stored drinking water",
      quantity: ceil(storedLitres / 9),
      unit: "six-packs of 1.5 litre bottles",
      basis: `${fmt(storedLitres)} litres, which is the first ${STORED_WATER_DAYS} days: 3 litres per person per day for ${people(drinkers)}${h.babies ? ", plus water for making up feeds" : ""}. That is the top of the World Health Organisation's 2.5 to 3 litre minimum, as quoted by gov.uk. A full month is ${fmt(wholeMonth)} litres, more than most homes can store, so the large containers, filter and tablets below cover the rest.`,
      freeOption: "Refilled, clearly labelled bottles from the tap, rotated every few months, cost nothing.",
      priority: true,
      products: [{ name: "Supermarket own-brand still water, 6 x 1.5 L", tier: "budget", priceBand: "£1 to £2 a pack" }],
    },
    {
      id: "water-extra",
      search: "10 litre water container with tap",
      category: "Water",
      item: "Large water containers, with a tap",
      quantity: Math.max(2, drinkers),
      unit: "containers of 10 litres",
      basis: `One per person, at least 2. Ten litres per person per day covers drinking, cooking and basic washing, the figure gov.uk gives. Fill them from the tap when a cut is announced, or from the filter. Keep them lidded, out of sunlight, and refill them every month or so. Bigger containers (20 to 25 litres) hold more but are heavy to lift when full.`,
      freeOption: "Clean, lidded food-grade containers and buckets you already own, and a filled bath for washing and flushing.",
    },
    {
      id: "water-filter",
      search: "water filter squeeze gravity sawyer lifestraw",
      category: "Water",
      item: "Water filter (Sawyer or LifeStraw type)",
      quantity: 1,
      unit: "for the household, with a second as a spare if you can",
      basis: `Planned for the full month: ${fmt(wholeMonth)} litres for ${people(drinkers + h.babies)}. Choose one that says it is rated for at least that many litres, and read what it removes. Most filters of this type remove bacteria and parasites but not viruses, which is why the tablets below are sized for the whole month too. Gravity types need no pumping.`,
      freeOption: "Boiling water for one minute makes it safe to drink, if you have the fuel to spare.",
      priority: true,
      products: [
        { name: "Squeeze or gravity water filter, Sawyer or LifeStraw type", tier: "standard", priceBand: "£25 to £90" },
      ],
    },
    {
      id: "purify",
      search: "water purification tablets 50",
      category: "Water",
      item: "Water purification tablets",
      quantity: ceil(wholeMonth / 50),
      unit: "packs of 50 tablets",
      basis: `One tablet treats 1 litre, so ${fmt(wholeMonth)} litres needs ${ceil(wholeMonth / 50)} packs. That is the full month, in case the filter fails or clogs. Tablets also deal with viruses, which most filters do not. Check the pack for the wait time and the shelf life.`,
      freeOption: "A pan and a heat source: boil water for one minute.",
      products: [{ name: "Chlorine or chlorine dioxide tablets, 50 pack", tier: "budget", priceBand: "£4 to £8 a pack" }],
    },

    // ----------------------------------------------------------------- Food
    {
      id: "m-grains",
      search: "long grain rice 5kg",
      category: "Food",
      item: "Rice, pasta, couscous or flour",
      quantity: ceil(ae * 0.18 * d),
      unit: "kg",
      basis: `Your plan is about ${fmt(kcalDay)} kcal a day for the household, ${fmt(kcalMonth)} over the month. We plan 2,000 kcal for each adult, the NHS figure for the average woman (about 2,500 for the average man), and 1,500 for ages 3 to 17. This line carries the most: about 180 g of dry rice or pasta per adult per day. Keep it in sealed tubs, eat the oldest first, and replace it as you go.`,
      products: [{ name: "Own-brand long grain rice or pasta, 5 kg bag", tier: "budget", priceBand: "£5 to £10" }],
    },
    {
      id: "oats",
      search: "porridge oats 1kg",
      category: "Food",
      item: "Porridge oats or cereal",
      quantity: ceil(ae * 0.06 * d),
      unit: "kg",
      basis: "About 60 g per adult per day, one breakfast. Oats keep for months in a sealed tub and cook in minutes, which saves gas.",
      products: [{ name: "Own-brand porridge oats, 1 kg", tier: "budget", priceBand: "£1 to £2" }],
    },
    {
      id: "m-pulses",
      search: "red lentils 1kg",
      category: "Food",
      item: "Dried lentils, split peas and beans",
      quantity: ceil(ae * 0.07 * d),
      unit: "kg",
      basis: "About 70 g per adult per day, for protein and fibre. Red lentils need no soaking and cook in about 20 minutes, which saves gas. Dried beans need soaking overnight and a long simmer. This is our own planning figure, not an official one.",
      products: [{ name: "Own-brand red lentils or split peas, 1 to 2 kg", tier: "budget", priceBand: "£2 to £5" }],
    },
    {
      id: "tins",
      search: "tinned beans soup tuna",
      category: "Food",
      item: "Tinned fish, pulses, tomatoes and vegetables",
      quantity: ceil(ae * d),
      unit: "tins",
      basis: `One tin per adult per day, ${ceil(ae * d)} in all. Aim for a mix: fish (tuna, sardines, mackerel), beans and chickpeas, chopped tomatoes, vegetables and fruit. Things you already eat. Put new tins at the back and eat from the front.`,
      freeOption: "Most cupboards hold a few days already. Count what you have before buying.",
      priority: true,
      products: [{ name: "Own-brand tinned fish, beans, tomatoes and vegetables", tier: "budget", priceBand: "50p to £1.50 a tin" }],
    },
    {
      id: "oil",
      search: "vegetable oil 1 litre",
      category: "Food",
      item: "Cooking oil",
      quantity: ceil(ae * 0.025 * d),
      unit: ceil(ae * 0.025 * d) === 1 ? "litre" : "litres",
      basis: "About 25 ml, under two tablespoons, per adult per day. Rice, pasta and lentils are low in fat. Oil adds energy and makes plain food easier to eat. This is our own planning figure.",
      freeOption: "Check the cupboard: most kitchens already have a bottle open.",
      products: [{ name: "Own-brand vegetable or rapeseed oil, 1 litre", tier: "budget", priceBand: "£1.50 to £3" }],
    },
    {
      id: "milk",
      search: "long life milk 1 litre",
      category: "Food",
      item: "Long-life milk or plant milk",
      quantity: ceil(0.25 * nonBabies * d),
      unit: "one-litre cartons",
      basis: "A quarter of a litre per person per day for tea, porridge and cooking. Unopened UHT keeps for months.",
      products: [{ name: "Own-brand UHT milk or oat milk", tier: "budget", priceBand: "£1 to £1.50 a litre" }],
    },
    {
      id: "m-pantry",
      search: "tea bags salt sugar stock cubes",
      category: "Food",
      item: "Tea, coffee, salt, sugar, stock cubes and herbs",
      quantity: 1,
      unit: "month's supply, for the household",
      basis: "The small things that make plain food worth eating. Salt matters most: it also helps you keep fluids in hot or sweaty work. Check what is in the cupboard first.",
      freeOption: "Most kitchens already have this. Top up what is running low.",
    },
    {
      id: "m-comfort",
      search: "peanut butter dried fruit biscuits chocolate",
      category: "Food",
      item: "Comfort food: chocolate, biscuits, nut butter, dried fruit",
      quantity: ceil(ae * 0.045 * d),
      unit: "kg",
      basis: "About 45 g per adult per day, around 200 kcal. It helps with the calories, and a few treats make a long month easier, especially for children. Pick things you already like, so they get eaten and rotated.",
      products: [{ name: "Peanut butter, dried fruit, biscuits, chocolate", tier: "budget", priceBand: "£1 to £4 each" }],
    },

    // -------------------------------------------------------------- Cooking
    {
      id: "stove",
      search: "two burner camping gas stove",
      category: "Cooking",
      item: "2-burner camping stove",
      quantity: 1,
      unit: "",
      basis: "Two rings let you cook a main and boil water at once, which saves gas. Use it outdoors only, never indoors, in a garage or in a tent: stoves give off carbon monoxide. See the safety page. Light it once before you need it.",
      freeOption: "A camping stove you already own. Check it works with the canisters you will buy.",
      priority: true,
      products: [{ name: "2-burner gas camping stove, screw-thread canisters", tier: "standard", priceBand: "£25 to £50" }],
    },
    {
      id: "stove-spare",
      search: "single burner camping stove",
      category: "Cooking",
      item: "Spare single-burner stove",
      quantity: 1,
      unit: "",
      basis: "One spare, in case the main stove breaks or a regulator fails. Choose the same canister fitting so one set of gas serves both.",
      products: [{ name: "Single-burner gas camping stove, screw-thread", tier: "budget", priceBand: "£10 to £25" }],
    },
    {
      id: "gas",
      search: "butane propane screw thread gas canister 230g",
      category: "Cooking",
      item: "Gas canisters, screw-thread type",
      quantity: all <= 2 ? 6 : all <= 4 ? 8 : 10,
      unit: "canisters of about 230 g",
      basis: `${all <= 2 ? 6 : all <= 4 ? 8 : 10} for ${people(all)} over a month, our planning figure for one hot meal a day plus boiling water. One-pot meals, lids on and red lentils all stretch it. Screw-thread (EN 417) canisters can be taken off and put back safely, so buy those. Store them cool, dry, ventilated and out of direct sun, and keep only a few indoors. See the safety page.`,
      priority: true,
      products: [{ name: "Butane or butane-propane screw-thread canisters, 230 g, pack of 4", tier: "budget", priceBand: "£10 to £16 a pack" }],
    },
    {
      id: "pan",
      search: "saucepan with lid stainless steel",
      category: "Cooking",
      item: "Pan with a lid",
      quantity: all >= 4 ? 2 : 1,
      unit: "",
      basis: "A lid cuts cooking time and gas. A wide, flat-bottomed pan sits steadily on a camping stove. One for 1 to 3 people, two for 4 or more.",
      freeOption: "A pan you already own that sits flat and steady on the stove.",
      products: [{ name: "Stainless steel saucepan with lid, flat base", tier: "budget", priceBand: "£10 to £25" }],
    },
    {
      id: "kettle",
      search: "whistling stove top kettle camping",
      category: "Cooking",
      item: "Stove-top kettle",
      quantity: 1,
      unit: "",
      basis: "Your electric kettle will not work in a power cut. A whistling kettle heats water for tea, flasks, hot water bottles and washing.",
      freeOption: "A stove-top kettle you already own.",
      products: [{ name: "Whistling stove-top or camping kettle", tier: "budget", priceBand: "£10 to £25" }],
    },
    {
      id: "lighter",
      search: "long reach lighter matches",
      category: "Cooking",
      item: "Lighters and matches",
      quantity: 1,
      unit: "set: 2 lighters and 2 boxes of matches",
      basis: "Many camping stoves have no built-in igniter. Keep the matches dry in a sealed tub and the lighters out of reach of children.",
      freeOption: "Check the drawer first.",
      products: [{ name: "Long-reach lighters and boxes of matches", tier: "budget", priceBand: "£2 to £6" }],
    },
    {
      id: "tin-opener",
      search: "tin opener",
      category: "Cooking",
      item: "Manual tin opener",
      quantity: 1,
      unit: "",
      basis: "One, plus a spare if you can. With a tin a day, an opener that breaks is a real problem.",
      freeOption: "Check the drawer first.",
      priority: true,
      products: [{ name: "Basic manual tin opener", tier: "budget", priceBand: "£2 to £6" }],
    },

    // --------------------------------------------------------------- Warmth
    {
      id: "m-sleepbag",
      search: "4 season sleeping bag adult",
      category: "Warmth",
      item: "4-season sleeping bags",
      quantity: nonBabies,
      unit: nonBabies === 1 ? "bag" : "bags, one each",
      basis: "A sleeping bag keeps you warm in a cold room with no heating. Look for a comfort rating of 0°C or lower. Babies need a baby sleeping bag of the right tog, never an adult bag: ask your health visitor.",
      freeOption: "Duvets and blankets you already own, if the whole household can sleep in one room.",
      products: [{ name: "4-season sleeping bag, comfort rating 0°C or lower", tier: "standard", priceBand: "£35 to £120 each" }],
    },
    {
      id: "m-blankets",
      search: "fleece blanket throw",
      category: "Warmth",
      item: "Blankets",
      quantity: all,
      unit: "",
      basis: "One per person on top of what is on the beds. Wool and fleece hold heat even when damp.",
      freeOption: "Most homes already have enough bedding. Count what you have before you buy more.",
      products: [{ name: "Fleece or wool blanket", tier: "budget", priceBand: "£8 to £30 each" }],
    },
    {
      id: "m-thermals",
      search: "thermal base layer set",
      category: "Warmth",
      item: "Thermal base layers",
      quantity: nonBabies * 2,
      unit: "sets: tops and bottoms, 2 each",
      basis: "Thin layers trap more heat than one thick one. Two sets each, so one can be washed and dried. Add a jumper, a hat and thick socks.",
      freeOption: "Leggings, long-sleeved tops and jumpers you own already.",
      products: [{ name: "Thermal top and leggings set", tier: "budget", priceBand: "£10 to £25 a set" }],
    },
    {
      id: "m-hats",
      search: "thermal hat gloves wool socks",
      category: "Warmth",
      item: "Hats, gloves and thick socks",
      quantity: all,
      unit: "sets, one each",
      basis: "Wear a hat indoors and in bed. A good deal of body heat is lost through the head and hands, and warm feet help you sleep.",
      freeOption: "What is in the coat cupboard.",
      products: [{ name: "Wool or fleece hat, gloves and thick socks", tier: "budget", priceBand: "£8 to £20 a set" }],
    },
    {
      id: "m-hwb",
      search: "hot water bottle bs 1970",
      category: "Warmth",
      item: "Hot water bottles",
      quantity: nonBabies,
      unit: "one each",
      basis: "Fill with hot, not boiling, water and use a cover. Choose one carrying the British Standard BS 1970 mark, and replace rubber ones every 2 to 3 years. Do not put one in a baby's cot.",
      products: [{ name: "Hot water bottle with cover, BS 1970", tier: "budget", priceBand: "£5 to £15" }],
    },
    {
      id: "m-flask",
      search: "vacuum flask 1 litre",
      category: "Warmth",
      item: "Vacuum flasks",
      quantity: Math.max(1, ceil(nonBabies / 2)),
      unit: "flasks of about 1 litre",
      basis: "One per two people. Boil once, keep hot drinks and soup warm for a day, and save gas.",
      freeOption: "A flask you already own.",
      products: [{ name: "Vacuum flask, 1 litre", tier: "budget", priceBand: "£10 to £25" }],
    },

    // ------------------------------------------------------ Power and comms
    {
      id: "torch",
      search: "led head torch",
      category: "Power and light",
      item: "Head torches",
      quantity: nonBabies,
      unit: "one each",
      basis: "One per person who can wear one. Head torches leave hands free for cooking and children.",
      freeOption: "A phone torch lasts an evening, not a month.",
      priority: true,
      products: [{ name: "LED head torch", tier: "standard", priceBand: "£8 to £20" }],
    },
    {
      id: "batteries",
      search: "aa batteries 20 pack",
      category: "Power and light",
      item: "Spare batteries (AA and AAA)",
      quantity: 2 * nonBabies + 2,
      unit: "packs of 4",
      basis: "Two full changes for each torch, plus the radio, over a month. Alkaline batteries keep for years.",
      priority: true,
      products: [{ name: "AA and AAA alkaline batteries, multipack", tier: "budget", priceBand: "£4 to £10" }],
    },
    {
      id: "lantern",
      search: "led lantern",
      category: "Power and light",
      item: "Battery lantern",
      quantity: h.homeType === "flat" ? 1 : 2,
      unit: "",
      basis: "One for the room everyone gathers in. Safer and brighter than candles, which cause house fires during outages.",
      products: [{ name: "LED camping lantern", tier: "budget", priceBand: "£8 to £20" }],
    },
    {
      id: "powerbank",
      search: "power bank 20000mah",
      category: "Power and light",
      item: "Power banks",
      quantity: Math.max(1, ceil(nonBabies / 2)),
      unit: "one between two people",
      basis: "A 10,000 mAh bank charges a phone two or three times. Over a month you will need to recharge the banks too: that is what the solar panel and power station are for.",
      freeOption: "A car charger, if you have a car.",
      priority: true,
      products: [{ name: "10,000 mAh power bank", tier: "budget", priceBand: "£12 to £25" }],
    },
    {
      id: "solar",
      search: "folding solar panel usb 20w",
      category: "Power and light",
      item: "Folding solar panel with USB output",
      quantity: 1,
      unit: "",
      basis: "A 20 to 40 watt folding panel recharges power banks and phones directly. It is slow in a British winter and works best in direct sun on a windowsill or outdoors, but it means you are never completely out of charge.",
      products: [{ name: "Folding solar panel, 20 to 40 W, USB output", tier: "standard", priceBand: "£40 to £120" }],
    },
    {
      id: "powerstation",
      search: "portable power station",
      category: "Power and light",
      item: "Small portable power station (optional)",
      quantity: 1,
      unit: "",
      basis: h.medicalNeeds
        ? "Included because someone relies on medical equipment. Ask the equipment supplier what it draws before choosing a size. A small power station runs phones, lights, a laptop and a router. It cannot run an electric hob, oven, kettle or heater."
        : "Optional. A small power station runs phones, lights, a laptop and a router for days. It cannot run an electric hob, oven, kettle or heater, which draw 1,500 to 3,000 watts. Do not buy one expecting it to heat or cook.",
      products: [
        { name: "Portable power station, 300 to 700 Wh", tier: "standard", priceBand: "£200 to £500" },
      ],
    },
    {
      id: "radio",
      search: "wind up FM radio",
      category: "Communication",
      item: "Wind-up or battery radio",
      quantity: 1,
      unit: "",
      basis: "With FM, as gov.uk's Be Ready checklist advises. Write down your local stations' frequencies. Many models also charge a phone.",
      priority: true,
      products: [{ name: "Wind-up and solar FM radio with torch", tier: "budget", priceBand: "£15 to £30" }],
    },
    {
      id: "contacts",
      category: "Communication",
      item: "Paper list of key phone numbers",
      quantity: 1,
      unit: "",
      basis: "Family, neighbours, GP, pharmacy, vet, school, your water company, insurer, 105 for power cuts and 0800 111 999 for gas. Written down, on the fridge, and a copy in the kit.",
      freeOption: "A sheet of paper. Free.",
      priority: true,
    },

    // --------------------------------------------------------------- Safety
    {
      id: "co-alarm",
      search: "carbon monoxide alarm en 50291 10 year",
      category: "Safety",
      item: "Carbon monoxide alarm",
      quantity: h.homeType === "flat" ? 2 : 3,
      unit: "battery alarms",
      basis: "The highest priority on this list. A month of unusual cooking and heating raises the risk of carbon monoxide, which you cannot see, smell or taste. Fit one in each room with a gas, oil or solid fuel appliance and one near where you sleep. Choose alarms marked EN 50291 and a British or European approval mark. Test them monthly. Keep a spare set of batteries.",
      freeOption: "If you rent, ask your landlord: some must provide them.",
      priority: true,
      products: [{ name: "Carbon monoxide alarm, EN 50291, 10-year battery", tier: "standard", priceBand: "£12 to £25 each" }],
    },
    {
      id: "smoke-alarm",
      search: "smoke alarm 10 year battery",
      category: "Safety",
      item: "Smoke alarm check and a spare alarm",
      quantity: 1,
      unit: "spare alarm, and a test of the ones you have",
      basis: "Test every smoke alarm today, then monthly. Candles, stoves and extra heaters all raise the risk of fire. Fit one on every floor and replace any more than 10 years old.",
      freeOption: "Free home fire safety checks are available from many fire and rescue services. Search for yours.",
      products: [{ name: "Smoke alarm, 10-year sealed battery", tier: "budget", priceBand: "£8 to £20" }],
    },
    {
      id: "fire-blanket",
      search: "fire blanket kitchen en 1869",
      category: "Safety",
      item: "Fire blanket",
      quantity: 1,
      unit: "for the kitchen",
      basis: "For a pan fire or a small fire at a stove. Fix it on the wall near the exit, not above the cooker. Choose one marked BS EN 1869.",
      products: [{ name: "Fire blanket, BS EN 1869", tier: "budget", priceBand: "£8 to £15" }],
    },
    {
      id: "extinguisher",
      search: "small home fire extinguisher kitemark",
      category: "Safety",
      item: "Small fire extinguisher",
      quantity: 1,
      unit: "",
      basis: "A small home extinguisher suitable for kitchens and electrics. Check the label and look for a British Standard mark. Use it only on a small fire with a clear way out. Otherwise get out, stay out and call 999.",
      products: [{ name: "Small multi-purpose home fire extinguisher, kitemarked", tier: "standard", priceBand: "£15 to £35" }],
    },
    {
      id: "firstaid",
      search: "first aid kit",
      category: "Safety",
      item: "First aid kit",
      quantity: 1,
      unit: "",
      basis: "Plasters, dressings, bandages, antiseptic, tape, scissors, tweezers and gloves. Add burn dressings if you are cooking on a camping stove. Check dates yearly.",
      freeOption: "Gather what is already in the bathroom cabinet into one box.",
      priority: true,
      products: [{ name: "Standard home first aid kit", tier: "budget", priceBand: "£8 to £20" }],
    },

    // -------------------------------------------------- Sanitation and hygiene
    {
      id: "binbags",
      search: "strong bin bags",
      category: "Sanitation",
      item: "Strong bin bags",
      quantity: ceil(all / 2) + 1,
      unit: "rolls",
      basis: "For rubbish if collections stop, and as liners for the bucket toilet below. Buy thick bags and some small ones with ties.",
    },
    {
      id: "wipes",
      search: "wet wipes",
      category: "Sanitation",
      item: "Wet wipes",
      quantity: ceil(all * 1.5),
      unit: "packs",
      basis: "For washing when water is short. Unflushable wipes block drains, so bin them.",
      products: [{ name: "Own-brand wet wipes", tier: "budget", priceBand: "£1 to £3 a pack" }],
    },
    {
      id: "m-soap",
      search: "soap toothpaste toothbrush shampoo",
      category: "Sanitation",
      item: "Soap, toothpaste, toothbrushes and shampoo",
      quantity: all,
      unit: "months' supply, one set each",
      basis: "A month for each person. Soap and clean hands matter most when water is short. Also add period products, continence supplies and anything else you use every week.",
      freeOption: "What is in the bathroom now. Check how much is left.",
    },
    {
      id: "loo",
      search: "toilet roll",
      category: "Sanitation",
      item: "Toilet paper",
      quantity: ceil((all * d) / 3),
      unit: "rolls beyond normal",
      basis: `About a roll per person every three days, ${ceil((all * d) / 3)} in all. It is bulky but light, and it keeps for years.`,
    },
    {
      id: "bucket-loo",
      search: "bucket toilet kit liners lid",
      category: "Sanitation",
      item: "Bucket toilet, as a fallback",
      quantity: 1,
      unit: "lidded bucket of 15 to 20 litres, a toilet seat, liner bags and absorbent",
      basis: "Only if flushing stops for more than a day or two. Line the bucket with a bag, add a cup of cat litter or sawdust after each use, tie the bag, and keep it lidded. Wash your hands each time. Ask your water company or council what to do with the bags: do not bury them or put them in a river.",
      freeOption: "A bucket with a lid and bin bags you already own.",
      products: [{ name: "Lidded bucket, seat, liner bags and absorbent", tier: "budget", priceBand: "£15 to £30 in all" }],
    },
    {
      id: "gel",
      search: "hand sanitiser gel",
      category: "Sanitation",
      item: "Alcohol hand gel",
      quantity: Math.max(1, ceil(all / 2)),
      unit: "bottles, at least 60% alcohol",
      basis: "For when the water is off, and for anything infectious going round. One per two people.",
      products: [{ name: "Own-brand hand gel, 60% alcohol or more", tier: "budget", priceBand: "£1 to £3" }],
    },

    // ----------------------------------------------------- Money and documents
    {
      id: "cash",
      category: "Cash and documents",
      item: "Cash in small notes and coins",
      quantity: 300 + 50 * (all - 1),
      unit: "pounds, roughly",
      basis: "A few hundred pounds, mostly in £5 and £10 notes and pound coins, because shops may not be able to give change for a £50. It is for essentials if card payments and cash machines are down. Keep it hidden, dry and out of the house wallet.",
      priority: true,
    },
    {
      id: "documents",
      category: "Cash and documents",
      item: "Printed copies of ID, insurance and key records",
      quantity: 1,
      unit: "set, in a waterproof folder",
      basis: "Passport and driving licence pages, home and car insurance policies, tenancy or mortgage details, bank and energy account numbers, NHS numbers and prescriptions. Paper and on a phone. Kept where you can grab it.",
      freeOption: "Photocopies or photos. Free.",
    },

    // ------------------------------------------------------------- Medicines
    {
      id: "prescriptions",
      category: "First aid and medication",
      item: "Prescription buffer",
      quantity: 28,
      unit: "extra days' supply, where your GP allows",
      basis: "Up to 28 days, where your GP or pharmacist agrees. Ask them to order repeats a few days early each time until you have built it up. Some medicines cannot be issued early, and prescribers decide. Never stop or ration a medicine to make it last: ask a pharmacist.",
      freeOption: "Free on prescription in Scotland, Wales and Northern Ireland, and for many people in England. Ask your pharmacist.",
      priority: true,
    },
    {
      id: "otc",
      search: "paracetamol",
      category: "First aid and medication",
      item: "Paracetamol, ibuprofen, rehydration sachets, antihistamines",
      quantity: ceil(all / 2),
      unit: "packs of each",
      basis: `Enough for ${people(all)}. Children's versions if you have children. Check the age on the label, and the dates.`,
      products: [{ name: "Own-brand painkillers and rehydration sachets", tier: "budget", priceBand: "£1 to £4 a pack" }],
    },
    {
      id: "lenses",
      search: "contact lens solution",
      category: "First aid and medication",
      item: "A pair of glasses, even if you normally wear contact lenses",
      quantity: 1,
      unit: "pair, plus a month of lenses and solution if you wear them",
      basis: "Contact lenses need clean hands, clean water and a steady supply, and all three can run short at once. A pair of glasses does not.",
      freeOption: "Your last pair of glasses, kept with the kit.",
    },

    // -------------------------------------------------------- Household extras
    ...(h.babies > 0
      ? ([
          {
            id: "nappies",
            search: "nappies",
            category: "Babies",
            item: "Nappies",
            quantity: 6 * h.babies * d,
            unit: "nappies",
            basis: `Six a day for ${h.babies} ${h.babies === 1 ? "baby" : "babies"} over 30 days. They are bulky: a month is a lot of space.`,
            products: [{ name: "Own-brand nappies, large pack", tier: "budget", priceBand: "£5 to £10" }],
          },
          {
            id: "formula",
            search: "ready to feed formula",
            category: "Babies",
            item: "Ready-to-feed formula (if bottle feeding)",
            quantity: 4 * h.babies * d,
            unit: "200 ml cartons",
            basis: "Ready-to-feed needs no water or heating. For a month, powdered formula and boiled water is cheaper but needs fuel and a safe way to sterilise. Ask your health visitor. Skip if breastfeeding or past formula.",
          },
          {
            id: "babywipes",
            search: "baby wipes",
            category: "Babies",
            item: "Baby wipes",
            quantity: ceil(d / 2) * h.babies,
            unit: "packs",
            basis: "One pack every two days per baby.",
          },
        ] satisfies KitLine[])
      : []),
    ...(h.children > 0
      ? ([
          {
            id: "kids",
            category: "Children",
            item: "Something to do without power",
            quantity: 1,
            unit: "box of cards, games, books, crayons",
            basis: "A month of dark evenings is much easier with a plan for them.",
            freeOption: "What you already own, put in one place.",
          },
        ] satisfies KitLine[])
      : []),
    ...(h.dogs + h.cats > 0
      ? ([
          {
            id: "petfood",
            search: "dog food",
            category: "Pets",
            item: "Pet food and medicines",
            quantity: d,
            unit: `days of usual food for ${h.dogs + h.cats} ${h.dogs + h.cats === 1 ? "animal" : "animals"}`,
            basis: "Plus any medication, litter for cats, a carrier and a recent photo. Ask your vet for a repeat early. Water is counted in the household total, but add a little for each animal.",
          },
        ] satisfies KitLine[])
      : []),
    ...(h.over65 > 0
      ? ([
          {
            id: "hearing",
            search: "hearing aid batteries",
            category: "Older household members",
            item: "Spare hearing-aid batteries and mobility-aid chargers",
            quantity: 1,
            unit: "set, if used",
            basis: "A month's supply. Small and cheap.",
          },
        ] satisfies KitLine[])
      : []),
  ];

  const tasks: KitTask[] = [
    { id: "m-safety", text: "Read the safety page before you light a stove or heater.", url: "/safety", linkText: "Stay safe at home" },
    { id: "m-alarms", text: "Test every smoke and carbon monoxide alarm today, then monthly." },
    { id: "m-room", text: "Pick the one room you would heat, and read how.", url: "/guides/heat-one-room", linkText: "Heat one room" },
    { id: "m-friends", text: "Fill in the one-page plan with a friend or neighbour.", url: "/neighbour-plan", linkText: "Plan with friends and neighbours" },
    { id: "m-gas", text: "Check your home insurance and tenancy agreement for rules on storing gas canisters, and where you will keep them." },
    { id: "psr", text: "Register with the Priority Services Register if anyone is older, disabled, has young children or relies on medical equipment.", url: "https://www.thepsr.co.uk/", linkText: "Priority Services Register" },
    { id: "flood", text: "Sign up for flood warnings for your postcode.", url: "https://www.gov.uk/sign-up-for-flood-warnings", linkText: "Flood warnings" },
    { id: "alerts", text: "Check your phone can receive Emergency Alerts.", url: "https://www.gov.uk/alerts", linkText: "Emergency Alerts" },
    { id: "plan", text: "Agree a check-in plan: who calls whom, and one out-of-area contact everyone can reach." },
    { id: "rotate", text: "Eat from your stores and replace what you use, oldest first, so nothing goes out of date." },
    ...(h.homeType === "flat" ? [{ id: "lifts", text: "Know the stairs. Lifts stop in a power cut; plan for carrying water up." }] : []),
    ...(h.medicalNeeds ? [{ id: "equipment", text: "Keep a paper copy of instructions for any medical equipment and ask the supplier about battery backup." }] : []),
  ];

  return { lines, tasks };
}
