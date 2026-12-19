/* ============================================================================
   VOIVO LUBRICANT — MASTER CATALOGUE DATA (Strictly relative asset paths)
   Verified inventory: 5 Categories · 13 Genuine Colourways · 25 Mockup Views
   ============================================================================ */

window.VOIVO_DATA = {
  brand: {
    name: "VOIVO",
    descriptor: "LUBRICANT",
    tagline: "PRECISION IN EVERY DROP.",
    subDescriptor: "AUTOMOTIVE LUBRICANTS & MAINTENANCE CHEMICALS",
    lines: [
      "Engine Oil",
      "Brake Fluid",
      "Gear Oil",
      "Transmission Oil",
      "Hydraulic Oil",
      "Coolants",
      "Automotive Lubricants",
      "Vehicle Maintenance Chemicals"
    ],
    palette: [
      { name: "VOIVO Racing Red",  role: "Primary Brand Accent",    hex: "#D11F26", rgb: "209, 31, 38",   cmyk: "12 / 97 / 94 / 3" },
      { name: "Carbon Graphite",   role: "Primary Structural Dark", hex: "#111317", rgb: "17, 19, 23",    cmyk: "82 / 73 / 64 / 86" },
      { name: "Asphalt Slate",     role: "Secondary Dark Surface",  hex: "#1A1E24", rgb: "26, 30, 36",    cmyk: "80 / 69 / 58 / 74" },
      { name: "Machined Silver",   role: "Metallic Accent",         hex: "#8D95A2", rgb: "141, 149, 162", cmyk: "48 / 37 / 31 / 2" },
      { name: "Brushed Titanium",  role: "Highlight Metallic",      hex: "#C8CED6", rgb: "200, 206, 214", cmyk: "21 / 15 / 12 / 0" },
      { name: "Steel Divider",     role: "Light Technical Rule",    hex: "#D6DBE2", rgb: "214, 219, 226", cmyk: "15 / 10 / 8 / 0" },
      { name: "Studio Off-White",  role: "Editorial Neutral",       hex: "#F2F4F7", rgb: "242, 244, 247", cmyk: "4 / 2 / 1 / 0" },
      { name: "Engineered White",  role: "Contrast Pure White",     hex: "#FFFFFF", rgb: "255, 255, 255", cmyk: "0 / 0 / 0 / 0" }
    ]
  },

  categories: [
    {
      id: "tshirt",
      tabLabel: "T-Shirt",
      code: "VL / 26 — 01",
      series: "APEX LINE",
      name: "Regular T-Shirt",
      page: "tshirt.html",
      board: "assets/boards/board_tshirt.jpg",
      shortDesc: "Precision left-chest lockup, subtle sleeve mark, and full architectural APEX ROTOR back graphic for employees, distributors, and events.",
      audience: "Company Employees · Automotive Enthusiasts · Distributors · Promotional Events",
      treatment: "Horizontal chest lockup · Left sleeve emblem · APEX ROTOR back graphic with corner registration brackets",
      hasBack: true,
      colourways: [
        {
          id: "black", name: "Black", hex: "#16181C", stage: "stage-light", ink: "White + Racing Red",
          frontThumb: "assets/products/T-Shirts/Black/front_thumb.webp",
          frontDetail: "assets/products/T-Shirts/Black/front_detail.webp",
          backThumb: "assets/products/T-Shirts/Black/back_thumb.webp",
          backDetail: "assets/products/T-Shirts/Black/back_detail.webp"
        },
        {
          id: "light_grey", name: "Light Grey", hex: "#C8CCD2", stage: "stage-dark", ink: "Carbon Graphite + Racing Red",
          frontThumb: "assets/products/T-Shirts/Light_Grey/front_thumb.webp",
          frontDetail: "assets/products/T-Shirts/Light_Grey/front_detail.webp",
          backThumb: "assets/products/T-Shirts/Light_Grey/back_thumb.webp",
          backDetail: "assets/products/T-Shirts/Light_Grey/back_detail.webp"
        },
        {
          id: "white", name: "White", hex: "#FFFFFF", stage: "stage-dark", ink: "Carbon Graphite + Racing Red",
          frontThumb: "assets/products/T-Shirts/White/front_thumb.webp",
          frontDetail: "assets/products/T-Shirts/White/front_detail.webp",
          backThumb: "assets/products/T-Shirts/White/back_thumb.webp",
          backDetail: "assets/products/T-Shirts/White/back_detail.webp"
        }
      ]
    },
    {
      id: "polo",
      tabLabel: "Polo",
      code: "VL / 26 — 02",
      series: "EXECUTIVE PIT",
      name: "Polo T-Shirt",
      page: "polo.html",
      board: "assets/boards/board_polo.jpg",
      shortDesc: "Restrained embroidered-style chest crest, executive upper-back yoke emblem, and twin Racing Red cuff chevron detail.",
      audience: "Management · Sales Teams · Distributors · Corporate Representatives",
      treatment: "Satin-stitch embroidered chest crest · Centered back yoke badge · Sleeve cuff chevron",
      hasBack: true,
      colourways: [
        {
          id: "black", name: "Black", hex: "#16181C", stage: "stage-light", ink: "Embroidered White + Red",
          frontThumb: "assets/products/Polos/Black/front_thumb.webp",
          frontDetail: "assets/products/Polos/Black/front_detail.webp",
          backThumb: "assets/products/Polos/Black/back_thumb.webp",
          backDetail: "assets/products/Polos/Black/back_detail.webp"
        },
        {
          id: "charcoal_grey", name: "Charcoal Grey", hex: "#5E6268", stage: "stage-light", ink: "Embroidered White + Red",
          frontThumb: "assets/products/Polos/Charcoal_Grey/front_thumb.webp",
          frontDetail: "assets/products/Polos/Charcoal_Grey/front_detail.webp",
          backThumb: "assets/products/Polos/Charcoal_Grey/back_thumb.webp",
          backDetail: "assets/products/Polos/Charcoal_Grey/back_detail.webp"
        },
        {
          id: "off_white", name: "Off-White", hex: "#E3E5E8", stage: "stage-dark", ink: "Embroidered Graphite + Red",
          usePair: true,
          frontThumb: "assets/products/Polos/Off_White/pair_thumb.webp",
          frontDetail: "assets/products/Polos/Off_White/pair_detail.webp",
          backThumb: "assets/products/Polos/Off_White/pair_thumb.webp",
          backDetail: "assets/products/Polos/Off_White/pair_detail.webp",
          pairDetail: "assets/products/Polos/Off_White/pair_detail.webp"
        }
      ]
    },
    {
      id: "hoodie",
      tabLabel: "Hoodie",
      code: "VL / 26 — 03",
      series: "TORQUE DIVISION",
      name: "Pullover Hoodie",
      page: "hoodie.html",
      board: "assets/boards/board_hoodie.jpg",
      shortDesc: "Left-chest lockup clear of drawstrings, vertical sleeve wordmark, and redline tachometer centerpiece back graphic seated cleanly below the hood.",
      audience: "Automotive Lifestyle · Pit-Crew Teamwear · Cold-Weather Editions",
      treatment: "Left-chest vertical lockup · Vertical forearm sleeve print · Tachometer redline back graphic",
      hasBack: true,
      colourways: [
        {
          id: "black", name: "Black", hex: "#18191D", stage: "stage-light", ink: "White + Racing Red",
          frontThumb: "assets/products/Hoodies/Black/front_thumb.webp",
          frontDetail: "assets/products/Hoodies/Black/front_detail.webp",
          backThumb: "assets/products/Hoodies/Black/back_thumb.webp",
          backDetail: "assets/products/Hoodies/Black/back_detail.webp"
        },
        {
          id: "light_grey", name: "Light Grey", hex: "#BDBFC2", stage: "stage-dark", ink: "Carbon Graphite + Racing Red",
          frontThumb: "assets/products/Hoodies/Light_Grey/front_thumb.webp",
          frontDetail: "assets/products/Hoodies/Light_Grey/front_detail.webp",
          backThumb: "assets/products/Hoodies/Light_Grey/back_thumb.webp",
          backDetail: "assets/products/Hoodies/Light_Grey/back_detail.webp"
        },
        {
          id: "white", name: "White", hex: "#F1F1F2", stage: "stage-studio", ink: "Carbon Graphite + Racing Red",
          frontThumb: "assets/products/Hoodies/White/front_thumb.webp",
          frontDetail: "assets/products/Hoodies/White/front_detail.webp",
          backThumb: "assets/products/Hoodies/White/back_thumb.webp",
          backDetail: "assets/products/Hoodies/White/back_detail.webp"
        }
      ]
    },
    {
      id: "sweatshirt",
      tabLabel: "Sweatshirt",
      code: "VL / 26 — 04",
      series: "MONOLITH CORE",
      name: "Crew-Neck Sweatshirt",
      page: "sweatshirt.html",
      board: "assets/boards/board_sweatshirt.jpg",
      shortDesc: "Minimalist centered architectural chest bar paired with a chamfered octagonal MONOLITH FRAME back identity.",
      audience: "Executive Casual · Studio Apparel · Automotive Enthusiasts",
      treatment: "Centered chest bar lockup · Chamfered octagonal MONOLITH FRAME back identity",
      hasBack: true,
      colourways: [
        {
          id: "black", name: "Black", hex: "#161719", stage: "stage-light", ink: "White + Racing Red",
          frontThumb: "assets/products/Sweatshirts/Black/front_thumb.webp",
          frontDetail: "assets/products/Sweatshirts/Black/front_detail.webp",
          backThumb: "assets/products/Sweatshirts/Black/back_thumb.webp",
          backDetail: "assets/products/Sweatshirts/Black/back_detail.webp"
        },
        {
          id: "soft_off_white", name: "Soft Off-White", hex: "#E7E8EA", stage: "stage-dark", ink: "Carbon Graphite + Racing Red",
          frontThumb: "assets/products/Sweatshirts/Soft_Off_White/front_thumb.webp",
          frontDetail: "assets/products/Sweatshirts/Soft_Off_White/front_detail.webp",
          backThumb: "assets/products/Sweatshirts/Soft_Off_White/back_thumb.webp",
          backDetail: "assets/products/Sweatshirts/Soft_Off_White/back_detail.webp"
        },
        {
          id: "white", name: "White", hex: "#FFFFFF", stage: "stage-dark", ink: "Carbon Graphite + Racing Red",
          frontThumb: "assets/products/Sweatshirts/White/front_thumb.webp",
          frontDetail: "assets/products/Sweatshirts/White/front_detail.webp",
          backThumb: "assets/products/Sweatshirts/White/back_thumb.webp",
          backDetail: "assets/products/Sweatshirts/White/back_detail.webp"
        }
      ]
    },
    {
      id: "water-bottle",
      tabLabel: "Bottle",
      code: "VL / 26 — 05",
      series: "HYDRO RESERVE",
      name: "Water Bottle",
      page: "water-bottle.html",
      board: "assets/boards/board_bottle.jpg",
      shortDesc: "Precision cylindrical vertical wrap preserving the original clear bottle geometry, brushed stainless cap, silicone strap, and glass reflections.",
      audience: "Corporate Gifting · Workshops · Dealer Kits · Event Hydration",
      treatment: "56° cosine cylindrical projection · Specular glass highlight preservation · No invented capacity specs",
      hasBack: false,
      colourways: [
        {
          id: "clear_steel", name: "Clear / Brushed Steel", hex: "#B0B8C2", stage: "stage-dark", ink: "Carbon Graphite + Racing Red",
          frontThumb: "assets/products/Water_Bottles/Clear_Steel/front_thumb.webp",
          frontDetail: "assets/products/Water_Bottles/Clear_Steel/front_detail.webp",
          backThumb: null,
          backDetail: null
        }
      ]
    }
  ]
};
