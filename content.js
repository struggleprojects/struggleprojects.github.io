// ─────────────────────────────────────────────────────────────────────────────
//  STRUGGLE PROJECTS — the one file you edit.
//  Contact details, bio, settings, the home sequence and every project live here.
//  Save, then refresh the browser. Step-by-step instructions: START-HERE.md (one folder up).
//  Rules: keep the quotes, keep the commas at the ends of lines, never rename a photo id.
// ─────────────────────────────────────────────────────────────────────────────
window.CONTENT = {

  // ── SITE & CONTACT ─────────────────────────────────────────────────────────
  site: {
    name: "Struggle Projects",
    // Bio on the Information page. Text inside [square brackets] is shown in black, the rest in grey.
    bio: "[Struggle Projects] is a [fashion photography studio] built on emotion and texture. We create [campaign] and [e-com imagery] that makes clothing feel alive: expressive, intentional, and real. Available for brand campaigns, e-commerce, and editorial projects. Based in [Los Angeles]. Shooting [worldwide].",
    contact: [
      { label: "struggleprojects@gmail.com", href: "mailto:struggleprojects@gmail.com" },
      { label: "@blinziaga", href: "https://www.instagram.com/blinziaga/" }
    ]
  },

  // ── SETTINGS ───────────────────────────────────────────────────────────────
  settings: {
    marqueeSpeed: 40,          // Projects page: how fast each strip drifts, in pixels per second. 0 = strips stand still.
    projectsView: "image",     // Projects page opens in "image" (drifting strips) or "list" (table).
    projectsOrder: "selected", // "selected" (the order below), "chronological" (newest year first) or "alphabetical".
    phoneLandscapes: "fill",   // Phones: "fill" = landscape photos fill the screen (sides cropped); "fit" = whole photo, screen-wide.
    cursorLabels: true         // true = a small "Next" / "Prev" label follows the pointer over the photograph (desktop).
  },

  // ── HOME ───────────────────────────────────────────────────────────────────
  // One line per screen, in order. The first line is the opening screen.
  //   "id"            one photograph, centred
  //   ["id", "id"]    two portraits side by side
  //   { full: "id" }  one photograph filling the whole window (it is cropped to fit, like the reference)
  home: [
    "igpostecom-9",
    "maui-hi-res-27",
    ["trentin-8", "trentin-9"],
    "futbol-16",
    "futbol-12",
    "untitled-75",
    ["futbol-5", "futbol-2"],
    "rock-climbiing-1",
    "rock-climbiing-13",
    "maui-hi-res-9",
    ["windmills-7", "windmills-10"],
    "windmills-4",
    "pool-10",
    "gas-station-9",
    "gas-station-2",
    { full: "gas-station-13" },
    "games-4",
    "dino-14",
    "dino-8",
    ["igpostecom-5", "igpostecom-7"],
    ["tommy-beanie-top-back-side", "tommy-sleeveless-black-full-front"],
    "crudi-studio-darkroom-1",
    ["crudilabs-warehouse-13", "crudilabs-warehouse-16"],
    "anthonyfinal2",
    "anthony-6",
    ["melody-echo-belasco-film", "melody-echo-belasco-film-4"],
    "melody-echo-belasco-film-9",
    "melody-echo-belasco-film-7-2",
    "001451-r1-007",
    ["001449-r1-004", "001449-r1-008"],
    "001452-r1-009-recovered",
    "constructionbins",
    ["sanpedro-hat-film-9", "sanpedro-hat-film-4"],
    "sanpedro-hat-digi-2",
    "sanpedro-hat-film",
    "troy-cliff-lighthouse-4",
    "troy-cliff-lighthouse",
    ["troy-skate-6", "troy-skate-1"],
    "beach-film-75",
    "beach-film-59",
    "beach-film-40",
    "beach-film-4",
    "beach-film-10",
    "untitled-3",
    "trentin-7",
    { full: "beach-film-79" },
  ],

  // ── PROJECTS ───────────────────────────────────────────────────────────────
  // One block per project, in "selected" order. Inside a block, the order of photos is the order shown.
  //   id        used in links (lowercase, hyphens). Do not change once published.
  //   client    optional; shown before the title            title     the project name
  //   year      optional; used by "chronological" order     types     shown as "Type" and used by the filter
  //   services  shown as "Services"                         details   optional sentence(s) for "Project details"
  //   photos    "id"  or  ["id", "id"] for two portraits side by side.  alt text lives in the ALT list at the bottom.
  projects: [
    {
      id: "flowers", client: "", title: "Flowers", year: "",
      types: ["Photography"],
      services: ["Photography"],
      details: "",
      photos: ["igpostecom-9", "untitled-3"]
    },
    {
      id: "maui", client: "", title: "Maui", year: "",
      types: ["Photography"],
      services: ["Photography"],
      details: "",
      photos: ["maui-hi-res-27", "maui-hi-res-9", "pool-10"]
    },
    {
      id: "trentin", client: "", title: "Trentin", year: "",
      types: ["Photography"],
      services: ["Photography"],
      details: "",
      photos: ["trentin-8", "trentin-9", "trentin-7"]
    },
    {
      id: "futbol", client: "", title: "Futbol", year: "2025",
      types: ["Campaign"],
      services: ["Production", "Direction", "Photography"],
      details: "",
      photos: ["futbol-16", "futbol-12", "untitled-75", "futbol-5", "futbol-2"]
    },
    {
      id: "rock-climbing", client: "", title: "Rock Climbing", year: "",
      types: ["Photography"],
      services: ["Photography"],
      details: "",
      photos: ["rock-climbiing-1", "rock-climbiing-13"]
    },
    {
      id: "windmills", client: "", title: "Windmills", year: "",
      types: ["Photography"],
      services: ["Photography"],
      details: "",
      photos: ["windmills-7", "windmills-10", "windmills-4"]
    },
    {
      id: "gas-station", client: "", title: "Gas Station", year: "",
      types: ["Photography"],
      services: ["Photography"],
      details: "",
      photos: ["gas-station-9", "gas-station-2", "gas-station-13", "games-4"]
    },
    {
      id: "dino", client: "", title: "Dino", year: "",
      types: ["Photography"],
      services: ["Photography"],
      details: "",
      photos: ["dino-14", "dino-8"]
    },
    {
      id: "e-com", client: "", title: "E-com", year: "",
      types: ["E-Commerce"],
      services: ["Photography"],
      details: "",
      photos: ["igpostecom-5", "igpostecom-7", "tommy-beanie-top-back-side", "tommy-sleeveless-black-full-front"]
    },
    {
      id: "crudi-labs", client: "", title: "Crudi Labs", year: "",
      types: ["Photography"],
      services: ["Photography"],
      details: "",
      photos: ["crudi-studio-darkroom-1", "crudilabs-warehouse-13", "crudilabs-warehouse-16"]
    },
    {
      id: "anthony", client: "", title: "Anthony", year: "",
      types: ["Photography"],
      services: ["Photography"],
      details: "",
      photos: ["anthonyfinal2", "anthony-6"]
    },
    {
      id: "belasco", client: "", title: "Melody Echo, Belasco", year: "",
      types: ["Music", "Live"],
      services: ["Photography"],
      details: "",
      photos: ["melody-echo-belasco-film", "melody-echo-belasco-film-4", "melody-echo-belasco-film-9", "melody-echo-belasco-film-7-2"]
    },
    {
      id: "construction", client: "", title: "Construction", year: "",
      types: ["Photography"],
      services: ["Photography"],
      details: "",
      photos: ["001451-r1-007", "001449-r1-004", "001449-r1-008", "001452-r1-009-recovered", "constructionbins"]
    },
    {
      id: "san-pedro", client: "", title: "San Pedro", year: "",
      types: ["Photography"],
      services: ["Photography"],
      details: "",
      photos: ["sanpedro-hat-film-9", "sanpedro-hat-film-4", "sanpedro-hat-digi-2", "sanpedro-hat-film"]
    },
    {
      id: "troy", client: "", title: "Troy", year: "",
      types: ["Photography"],
      services: ["Photography"],
      details: "",
      photos: ["troy-cliff-lighthouse-4", "troy-cliff-lighthouse", "troy-skate-6", "troy-skate-1"]
    },
    {
      id: "beach", client: "", title: "Beach", year: "",
      types: ["Photography"],
      services: ["Photography"],
      details: "",
      photos: ["beach-film-75", "beach-film-59", "beach-film-40", "beach-film-4", "beach-film-10", "beach-film-79"]
    },
    // ── end of projects ──
  ],

  // ── FOCUS ──────────────────────────────────────────────────────────────────
  // When a landscape fills a phone screen its sides are cropped. This says which part stays:
  // 0 = left edge, 50 = middle, 100 = right edge. Photos not listed use the middle.
  focus: { "beach-film-79": 27, "gas-station-13": 56 },

  // ── HIDDEN FROM THE ARCHIVE ────────────────────────────────────────────────
  // The Archive page shows every photo of every project. List ids here to leave them out.
  archiveHide: [],

  // ── ALT TEXT ───────────────────────────────────────────────────────────────
  // One short description per photo, for screen readers and search engines.
  alt: {
    "igpostecom-9": "A figure in cargo trousers hidden behind a huge armful of orange flowers on a concrete river channel at dusk",
    "maui-hi-res-27": "A model caught mid-backflip off a sandstone boulder against a deep blue sky",
    "trentin-8": "Model in a cropped number 78 jersey and wide denim shorts standing with a bicycle on a green hillside, shot wide from below",
    "trentin-9": "The same model from behind, number 78 on the jersey, holding a bicycle in tall grass",
    "futbol-16": "Three players in football jackets around a globe-printed ball at sunset with a city skyline behind",
    "futbol-12": "A player in a red track jacket mid-kick at sunset while another looks on",
    "untitled-75": "Model in a red number 88 mesh jersey leaping across harbour rocks under a dark blue sky",
    "futbol-5": "Model in a red number 88 mesh jersey looking down, the sea behind at dusk",
    "futbol-2": "Back of a red mesh number 88 jersey against a pale sky and surf",
    "rock-climbiing-1": "Model in a white tank top and wide checked trousers standing on boulders, one hand on his head, blue sky",
    "rock-climbiing-13": "The same model lit by flash at nightfall, mountains in silhouette behind",
    "maui-hi-res-9": "Two models in graphic T-shirts standing against a large rock in hard sunlight",
    "windmills-7": "Laughing model in a pink sweatshirt, hair blown across her face, wind turbines behind",
    "windmills-10": "Model in a pink sweatshirt with her hair thrown straight up by the wind",
    "windmills-4": "Model in a pink sweatshirt in profile, arms crossed, hair streaming, wind turbines behind",
    "pool-10": "Model in a white long-sleeve top and red patterned shorts sitting at the edge of the water, looking away",
    "gas-station-9": "Model in a pink T-shirt and camo trousers leaning on a vintage fuel pump at a desert gas station",
    "gas-station-2": "Two models laughing beside a car at a gas station, one holding the pump nozzle",
    "gas-station-13": "Three models in T-shirts and printed shorts posing at a desert gas station beside a black SUV",
    "games-4": "Two models juggling red, white and blue basketballs in a warm-lit garage",
    "dino-14": "Model in a blue sweatshirt prising open the jaws of a roadside dinosaur sculpture",
    "dino-8": "Model in a blue sweatshirt pinching a distant dinosaur statue between her fingers while two others play behind",
    "igpostecom-5": "Studio portrait of a model in a stacked orange and blue fleece cap and a green striped top",
    "igpostecom-7": "Studio portrait of a model in an oversized black zip hoodie on white",
    "tommy-beanie-top-back-side": "Profile of a model in a black graphic beanie and washed sleeveless top on white",
    "tommy-sleeveless-black-full-front": "Full-length studio image of a model in a washed black sleeveless top and wide cropped trousers",
    "crudi-studio-darkroom-1": "Model from behind flexing against a painted backdrop in a cropped grey top and chained denim",
    "crudilabs-warehouse-13": "Model in a sleeveless top and long shorts beside a silver BMW in a dark warehouse, seen from above",
    "crudilabs-warehouse-16": "Model in a black hooded jacket sitting on the wing of a silver BMW against a brick wall",
    "anthonyfinal2": "Man in a pale suit and sunglasses standing in front of a yellow hand-painted shop wall",
    "anthony-6": "Man in a plaid shirt and headphones working at a desk of samplers and keyboards",
    "melody-echo-belasco-film": "Singer in a long red dress at the microphone on a dark stage, a guitarist behind her",
    "melody-echo-belasco-film-4": "Singer in a red dress gesturing mid-song beside a table of effects pedals",
    "melody-echo-belasco-film-9": "Singer seen from behind with one arm raised towards the stage lights",
    "melody-echo-belasco-film-7-2": "A stage seen from above, a singer in red on a floor washed in blue light",
    "001451-r1-007": "Close portrait of a model in a red checked shirt with a second model out of focus behind, blue sky",
    "001449-r1-004": "Model curled up inside a concrete pipe section on a construction lot",
    "001449-r1-008": "One model sitting on top of concrete pipes while another sits inside one, deep blue sky",
    "001452-r1-009-recovered": "Two models standing among black corrugated drainage pipes in hard sunlight",
    "constructionbins": "Two models clowning around bright yellow construction bins",
    "sanpedro-hat-film-9": "Tattooed model in a camo cap and black tank top at the wheel of a white convertible",
    "sanpedro-hat-film-4": "Model in a camo cap and white trousers sitting on the bumper of a white BMW convertible above the ocean",
    "sanpedro-hat-digi-2": "Model in a camo cap and wide white trousers leaning on the open bonnet of a white car, ocean behind",
    "sanpedro-hat-film": "Model lying back across the bonnet of a white car with a camo cap over his face",
    "troy-cliff-lighthouse-4": "Close portrait of a model in a white linen T-shirt in low golden sun",
    "troy-cliff-lighthouse": "Model in a white T-shirt and patched jeans sitting on a picnic bench above the ocean, a lighthouse in the distance",
    "troy-skate-6": "Model in a white long-sleeve and patched jeans skating down a coastal road",
    "troy-skate-1": "Skater from behind, arm out, leaning into a turn beside a red kerb and the sea",
    "beach-film-75": "Model on a red cruiser bicycle in front of a blue Volkswagen Beetle",
    "beach-film-59": "Model in washed denim pedalling a red surrey bike along a beachfront",
    "beach-film-40": "Three models in washed sweats eating ice cream outside a boardwalk shop",
    "beach-film-4": "Model in a hooded rust-coloured set standing on tide-pool rocks, two figures behind",
    "beach-film-10": "Model in a dark printed sweatshirt looking down at dusk, the sea behind",
    "untitled-3": "Overlapping strips of film negatives from the flower shoot",
    "trentin-7": "A cyclist riding away down a dirt path through bright green hills",
    "beach-film-79": "Three models from behind, running and leaping across the sand towards the surf",
  }
};
