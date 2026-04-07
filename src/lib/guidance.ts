export interface GuideTopic {
  title: string;
  content: string;
  tips: string[];
}

export const GUIDE_TOPICS: GuideTopic[] = [
  {
    title: "Wet Stage",
    content:
      "Your piece has just been formed on the wheel or by hand. The clay is fully saturated with water and very soft. This is when you shape, smooth, and refine. Keep it covered when not working on it.",
    tips: [
      "Cover with plastic between work sessions to prevent premature drying",
      "Attach handles and additions while still wet for the best bond",
      "Score and slip any joins thoroughly",
      "Thin pieces left in open air can reach leather hard in as little as 6 hours",
    ],
  },
  {
    title: "Leather Hard Stage",
    content:
      "The clay has firmed up but still feels cool and slightly damp. It holds its shape but you can still carve into it. This is the ideal time for trimming the foot, adding handles, and carving decoration.",
    tips: [
      "Feels like firm cheese — cool to the touch but not cold",
      "Your fingernail can still leave a mark but the clay doesn't squish",
      "Best time to trim — the piece is firm enough to flip but soft enough to cut cleanly",
      "If it feels too dry to trim, wrap in a damp towel for a few hours",
      "A standard mug left uncovered can be trimmable in as little as 8-12 hours",
    ],
  },
  {
    title: "Bone Dry Stage",
    content:
      "All water has evaporated from the clay. The piece feels warm and light, and is the same colour throughout (no dark damp spots). It's very fragile at this point — handle with care.",
    tips: [
      "The piece should feel room temperature, not cool",
      "Check for even colour — dark patches mean it's not fully dry",
      "Handle as little as possible — bone dry clay is very brittle",
      "Do a final check for cracks before loading into the kiln",
    ],
  },
  {
    title: "Ready for Bisque",
    content:
      "Your piece is fully dry and has been inspected for cracks or weak points. It's ready to be loaded into the kiln for its first firing (bisque firing). Make sure it's completely dry — any remaining moisture can cause the piece to explode in the kiln.",
    tips: [
      "Place pieces close to (not on) the kiln with the lid cracked to preheat",
      "Ensure pieces are completely dry — even a tiny bit of moisture is dangerous",
      "An extra day of drying is better than a lost piece",
      "Bisque firing typically takes 8-13 hours with 12-24 hours cooling",
    ],
  },
  {
    title: "Bisque Fired",
    content:
      "Your piece has survived its first firing! It's now hard, porous, and ready for glazing. Bisqueware is still absorbent, which is exactly what you want — it helps the glaze adhere.",
    tips: [
      "Let the kiln cool completely before opening — typically 12-24 hours",
      "Bisqueware is much stronger than bone dry clay but still breakable",
      "Clean off any dust before glazing — it can cause glaze defects",
      "Test your glaze on a tile first if you haven't used it before",
      "Plan your glaze design before dipping — it's hard to undo",
    ],
  },
  {
    title: "Glazing",
    content:
      "Time to add colour and texture! Apply glaze by dipping, pouring, or brushing. The porous bisqueware absorbs the water from the glaze, leaving a dry powder coating. Let it dry completely before firing.",
    tips: [
      "Stir glaze thoroughly before each use — it settles quickly",
      "Keep the bottom of the piece clean — glaze fuses to kiln shelves",
      "Use wax resist on the foot to prevent glaze sticking",
      "Let glaze dry at least 24 hours before loading into the kiln",
      "Multiple coats should be applied quickly before previous coats dry completely",
      "Handle carefully after glazing — fingerprints show through the fired glaze",
    ],
  },
  {
    title: "Glaze Firing",
    content:
      "The final firing melts the glaze into a glassy surface. This is typically a higher temperature than bisque firing. The results depend on your glaze, kiln atmosphere, and firing schedule.",
    tips: [
      "Glaze firing typically takes 8-12 hours depending on cone/temperature",
      "Let cool slowly — opening too early can cause crazing (tiny cracks in glaze)",
      "Pieces should cool to under 100°F/38°C before handling",
      "Keep a kiln log to track what works for future firings",
    ],
  },
  {
    title: "Why Even Drying Matters",
    content:
      "Clay shrinks as it dries — typically 5-12% depending on the clay body. If one part dries faster than another, it shrinks faster, creating stress that leads to cracks or warping. Even drying is one of the most important skills to develop.",
    tips: [
      "Thin parts (rims, handles) dry faster than thick parts (bases)",
      "Cover thin edges with plastic strips to slow them down",
      "Dry pieces slowly and evenly, away from direct heat or sunlight",
      "Flip plates and tiles periodically so both sides dry at the same rate",
    ],
  },
  {
    title: "Common Mistakes",
    content:
      "Most beginner pottery losses happen during drying, not firing. Learning to dry slowly and evenly will save many pieces.",
    tips: [
      "Drying too fast: causes S-cracks in the base. Slow down by covering",
      "Uneven thickness: thin spots dry and shrink faster, pulling away from thick spots",
      "Forgetting to cover: even an hour uncovered can dry rims too fast",
      "Not checking: pieces can go from leather hard to bone dry overnight in warm weather",
      "Forced drying: never use a heat gun, hairdryer, or direct sunlight",
      "Glazing too thick: causes crawling, running, or pinholing",
    ],
  },
];
