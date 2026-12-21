'use strict';
const CATALOG = {
  "categories": [
    "Feeding & Crushing",
    "Screening & Sand Washing",
    "Belt Conveying",
    "Grinding & Mineral Processing",
    "Pumps & Filtration",
    "Concrete Batching Plant"
  ],
  "lines": [
    "Aggregate Crushing",
    "Mineral Processing",
    "Concrete Batching",
    "Belt Conveying"
  ],
  "groups": [
    {
      "id": "01",
      "category": 0,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "02",
      "category": 0,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "03",
      "category": 0,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "04",
      "category": 0,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "05",
      "category": 0,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "06",
      "category": 0,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "07",
      "category": 0,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "08",
      "category": 0,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "09",
      "category": 1,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "10",
      "category": 1,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "11",
      "category": 1,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "12",
      "category": 1,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "13",
      "category": 1,
      "lines": [
        0
      ]
    },
    {
      "id": "14",
      "category": 1,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "15",
      "category": 2,
      "lines": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "16",
      "category": 2,
      "lines": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "17",
      "category": 2,
      "lines": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "18",
      "category": 2,
      "lines": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "19",
      "category": 2,
      "lines": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "20",
      "category": 2,
      "lines": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "21",
      "category": 3,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "22",
      "category": 3,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "23",
      "category": 3,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "24",
      "category": 3,
      "lines": [
        0,
        1
      ]
    },
    {
      "id": "25",
      "category": 3,
      "lines": [
        1
      ]
    },
    {
      "id": "26",
      "category": 3,
      "lines": [
        1
      ]
    },
    {
      "id": "27",
      "category": 4,
      "lines": [
        0,
        1,
        2
      ]
    },
    {
      "id": "28",
      "category": 4,
      "lines": [
        0,
        1,
        2
      ]
    },
    {
      "id": "29",
      "category": 4,
      "lines": [
        0,
        1,
        2
      ]
    },
    {
      "id": "30",
      "category": 4,
      "lines": [
        0,
        1,
        2
      ]
    },
    {
      "id": "31",
      "category": 4,
      "lines": [
        0,
        1,
        2
      ]
    },
    {
      "id": "32",
      "category": 5,
      "lines": [
        2
      ]
    },
    {
      "id": "33",
      "category": 5,
      "lines": [
        2
      ]
    },
    {
      "id": "34",
      "category": 5,
      "lines": [
        2
      ]
    },
    {
      "id": "35",
      "category": 5,
      "lines": [
        2
      ]
    },
    {
      "id": "36",
      "category": 5,
      "lines": [
        2
      ]
    },
    {
      "id": "37",
      "category": 5,
      "lines": [
        2
      ]
    },
    {
      "id": "38",
      "category": 5,
      "lines": [
        2
      ]
    }
  ],
  "machines": [
    {
      "pos": "04",
      "name": "Vibrating Grizzly Feeder",
      "category": 0,
      "slug": "vibrating-grizzly-feeder",
      "width": 768,
      "height": 512
    },
    {
      "pos": "05",
      "name": "Apron Feeder",
      "category": 0,
      "slug": "apron-feeder",
      "width": 768,
      "height": 512
    },
    {
      "pos": "06",
      "name": "PE Jaw Crusher",
      "category": 0,
      "slug": "pe-jaw-crusher",
      "width": 768,
      "height": 512
    },
    {
      "pos": "07",
      "name": "Hydraulic Cone Crusher",
      "category": 0,
      "slug": "hydraulic-cone-crusher",
      "width": 768,
      "height": 512
    },
    {
      "pos": "08",
      "name": "Impact Crusher",
      "category": 0,
      "slug": "impact-crusher",
      "width": 768,
      "height": 512
    },
    {
      "pos": "09",
      "name": "Hammer Crusher",
      "category": 0,
      "slug": "hammer-crusher",
      "width": 768,
      "height": 512
    },
    {
      "pos": "10",
      "name": "Composite Sand-Making Machine",
      "category": 0,
      "slug": "composite-sand-making-machine",
      "width": 768,
      "height": 512
    },
    {
      "pos": "11",
      "name": "Double Roll Crusher",
      "category": 0,
      "slug": "double-roll-crusher",
      "width": 768,
      "height": 512
    },
    {
      "pos": "12",
      "name": "Vertical Shaft Impact Crusher",
      "category": 0,
      "slug": "vertical-shaft-impact-crusher",
      "width": 768,
      "height": 512
    },
    {
      "pos": "13",
      "name": "Vibrating Screen",
      "category": 1,
      "slug": "vibrating-screen",
      "width": 768,
      "height": 512
    },
    {
      "pos": "14",
      "name": "Bucket Wheel Sand Washer",
      "category": 1,
      "slug": "bucket-wheel-sand-washer",
      "width": 768,
      "height": 512
    },
    {
      "pos": "15",
      "name": "Screw Sand Washer",
      "category": 1,
      "slug": "screw-sand-washer",
      "width": 768,
      "height": 512
    },
    {
      "pos": "16",
      "name": "Belt Conveyor",
      "category": 2,
      "slug": "belt-conveyor",
      "width": 768,
      "height": 512
    },
    {
      "pos": "17",
      "name": "Conveyor Head Pulley",
      "category": 2,
      "slug": "conveyor-head-pulley",
      "width": 768,
      "height": 512
    },
    {
      "pos": "18",
      "name": "Conveyor Transfer Point",
      "category": 2,
      "slug": "conveyor-transfer-point",
      "width": 768,
      "height": 512
    },
    {
      "pos": "19",
      "name": "Ball Mill",
      "category": 3,
      "slug": "ball-mill",
      "width": 768,
      "height": 512
    },
    {
      "pos": "20",
      "name": "Rod Mill",
      "category": 3,
      "slug": "rod-mill",
      "width": 768,
      "height": 512
    },
    {
      "pos": "21",
      "name": "Hydrocyclone",
      "category": 3,
      "slug": "hydrocyclone",
      "width": 768,
      "height": 512
    },
    {
      "pos": "22",
      "name": "Spiral Classifier",
      "category": 3,
      "slug": "spiral-classifier",
      "width": 768,
      "height": 512
    },
    {
      "pos": "23",
      "name": "Flotation Cell",
      "category": 3,
      "slug": "flotation-cell",
      "width": 768,
      "height": 512
    },
    {
      "pos": "24",
      "name": "Wet Drum Magnetic Separator",
      "category": 3,
      "slug": "wet-drum-magnetic-separator",
      "width": 768,
      "height": 512
    },
    {
      "pos": "25",
      "name": "Slurry Pump",
      "category": 4,
      "slug": "slurry-pump",
      "width": 768,
      "height": 512
    },
    {
      "pos": "26",
      "name": "Gravel Pump",
      "category": 4,
      "slug": "gravel-pump",
      "width": 768,
      "height": 512
    },
    {
      "pos": "27",
      "name": "Filter Press Feed Pump",
      "category": 4,
      "slug": "filter-press-feed-pump",
      "width": 768,
      "height": 512
    },
    {
      "pos": "28",
      "name": "Filter Press",
      "category": 4,
      "slug": "filter-press",
      "width": 768,
      "height": 512
    },
    {
      "pos": "29",
      "name": "Slurry Pipework",
      "category": 4,
      "slug": "slurry-pipework",
      "width": 768,
      "height": 512
    },
    {
      "pos": "30",
      "name": "Twin-Shaft Concrete Mixer",
      "category": 5,
      "slug": "twin-shaft-concrete-mixer",
      "width": 768,
      "height": 512
    },
    {
      "pos": "31",
      "name": "Planetary Concrete Mixer",
      "category": 5,
      "slug": "planetary-concrete-mixer",
      "width": 768,
      "height": 512
    },
    {
      "pos": "32",
      "name": "Discharge Hopper",
      "category": 5,
      "slug": "discharge-hopper",
      "width": 768,
      "height": 512
    },
    {
      "pos": "33",
      "name": "Cement Screw Conveyor",
      "category": 5,
      "slug": "cement-screw-conveyor",
      "width": 768,
      "height": 512
    },
    {
      "pos": "34",
      "name": "Cement Silo",
      "category": 5,
      "slug": "cement-silo",
      "width": 768,
      "height": 512
    }
  ],
  "parts": [
    {
      "code": "01A",
      "pos": "04",
      "group": "01",
      "name": "Grizzly bars",
      "material": null,
      "check": "Bar spacing",
      "slug": "grizzly-bars-01a",
      "width": 768,
      "height": 512
    },
    {
      "code": "01B",
      "pos": "04",
      "group": "01",
      "name": "Pan liner",
      "material": "Wear-Resistant Steel Plate & Ceramic",
      "check": "Bolt pattern",
      "slug": "pan-liner-01b",
      "width": 768,
      "height": 512
    },
    {
      "code": "02A",
      "pos": "05",
      "group": "02",
      "name": "Apron feeder pan",
      "material": null,
      "check": "Chain pitch · Pan width",
      "slug": "apron-feeder-pan-02a",
      "width": 1008,
      "height": 672
    },
    {
      "code": "02B",
      "pos": "05",
      "group": "02",
      "name": "Skirt liner",
      "material": "Wear-Resistant Steel Plate & Ceramic",
      "check": "Plate width · Hole spacing",
      "slug": "skirt-liner-02b",
      "width": 887,
      "height": 887
    },
    {
      "code": "03A",
      "pos": "06",
      "group": "03",
      "name": "Jaw plate",
      "material": "High-Manganese Steel",
      "check": "Equipment series · Key dimensions · Mounting holes",
      "slug": "jaw-plate-03a",
      "width": 1008,
      "height": 672
    },
    {
      "code": "03B",
      "pos": "06",
      "group": "03",
      "name": "Side guard",
      "material": "High-Manganese Steel",
      "check": "Equipment series · Key dimensions · Mounting holes",
      "slug": "side-guard-03b",
      "width": 1008,
      "height": 672
    },
    {
      "code": "04A",
      "pos": "07",
      "group": "04",
      "name": "Bowl liner",
      "material": "High-Manganese Steel",
      "check": "Chamber profile · Part number",
      "slug": "bowl-liner-04a",
      "width": 768,
      "height": 512
    },
    {
      "code": "04B",
      "pos": "07",
      "group": "04",
      "name": "Mantle",
      "material": "High-Manganese Steel",
      "check": "Chamber profile · Part number",
      "slug": "mantle-04b",
      "width": 768,
      "height": 512
    },
    {
      "code": "05A",
      "pos": "08",
      "group": "05",
      "name": "Blow bar",
      "material": "High-Chrome Iron & Alloy Steel",
      "check": "Bar profile · Mounting type",
      "slug": "blow-bar-05a",
      "width": 768,
      "height": 512
    },
    {
      "code": "05B",
      "pos": "08",
      "group": "05",
      "name": "Impact liner",
      "material": "High-Manganese Steel",
      "check": "Liner position · Bolt pattern",
      "slug": "impact-liner-05b",
      "width": 768,
      "height": 512
    },
    {
      "code": "06A",
      "pos": "09",
      "group": "06",
      "name": "Crusher hammer",
      "material": "High-Chrome Iron & Alloy Steel",
      "check": "Weight · Pin bore",
      "slug": "crusher-hammer-06a",
      "width": 768,
      "height": 512
    },
    {
      "code": "06B",
      "pos": "09",
      "group": "06",
      "name": "Grate bar",
      "material": null,
      "check": "Bar spacing · Length",
      "slug": "grate-bar-06b",
      "width": 768,
      "height": 512
    },
    {
      "code": "06C",
      "pos": "10",
      "group": "06",
      "name": "Hammer block",
      "material": null,
      "check": "Mounting holes · Weight",
      "slug": "hammer-block-06c",
      "width": 768,
      "height": 512
    },
    {
      "code": "06D",
      "pos": "10",
      "group": "06",
      "name": "Curved liner",
      "material": null,
      "check": "Radius · Bolt pattern",
      "slug": "curved-liner-06d",
      "width": 768,
      "height": 512
    },
    {
      "code": "07A",
      "pos": "11",
      "group": "07",
      "name": "Toothed roll segment",
      "material": null,
      "check": "Roll diameter · Tooth profile",
      "slug": "toothed-roll-segment-07a",
      "width": 768,
      "height": 512
    },
    {
      "code": "07B",
      "pos": "11",
      "group": "07",
      "name": "Toothed roll ring",
      "material": null,
      "check": "Roll width · Mounting type",
      "slug": "toothed-roll-ring-07b",
      "width": 768,
      "height": 512
    },
    {
      "code": "08A",
      "pos": "12",
      "group": "08",
      "name": "Rotor tip",
      "material": null,
      "check": "Rotor type · Rotation",
      "slug": "rotor-tip-08a",
      "width": 768,
      "height": 512
    },
    {
      "code": "08B",
      "pos": "12",
      "group": "08",
      "name": "Distributor plate",
      "material": null,
      "check": "Rotor model · Bore diameter",
      "slug": "distributor-plate-08b",
      "width": 768,
      "height": 512
    },
    {
      "code": "09",
      "pos": "13",
      "group": "09",
      "name": "Self-cleaning screen",
      "material": null,
      "check": "Aperture · Wire diameter",
      "slug": "self-cleaning-screen-09",
      "width": 768,
      "height": 512
    },
    {
      "code": "10",
      "pos": "13",
      "group": "10",
      "name": "Polyurethane screen panel",
      "material": "Polyurethane & Elastomer",
      "check": "Aperture · Module size",
      "slug": "polyurethane-screen-panel-10",
      "width": 768,
      "height": 512
    },
    {
      "code": "11",
      "pos": "13",
      "group": "11",
      "name": "Perforated screen plate",
      "material": null,
      "check": "Hole diameter · Thickness",
      "slug": "perforated-screen-plate-11",
      "width": 768,
      "height": 512
    },
    {
      "code": "12",
      "pos": "13",
      "group": "12",
      "name": "Capping rubber",
      "material": "Polyurethane & Elastomer",
      "check": "Profile · Length",
      "slug": "capping-rubber-12",
      "width": 1008,
      "height": 672
    },
    {
      "code": "13A",
      "pos": "14",
      "group": "13",
      "name": "Dewatering screen panel",
      "material": null,
      "check": "Slot width · Bolt pattern",
      "slug": "dewatering-screen-panel-13a",
      "width": 1008,
      "height": 672
    },
    {
      "code": "13B",
      "pos": "14",
      "group": "13",
      "name": "Sand washer bucket",
      "material": null,
      "check": "Wheel diameter · Bucket width",
      "slug": "sand-washer-bucket-13b",
      "width": 768,
      "height": 551
    },
    {
      "code": "14A",
      "pos": "15",
      "group": "14",
      "name": "Wear shoes",
      "material": null,
      "check": "Outer diameter · Bolt spacing",
      "slug": "wear-shoes-14a",
      "width": 768,
      "height": 512
    },
    {
      "code": "14B",
      "pos": "15",
      "group": "14",
      "name": "Screw flight segment",
      "material": null,
      "check": "Pitch · Rotation",
      "slug": "screw-flight-segment-14b",
      "width": 768,
      "height": 512
    },
    {
      "code": "15A",
      "pos": "16",
      "group": "15",
      "name": "Chevron belt",
      "material": "Heavy-Duty Rubber Belting & Media",
      "check": "Belt width · Profile",
      "slug": "chevron-belt-15a",
      "width": 768,
      "height": 512
    },
    {
      "code": "15B",
      "pos": "16",
      "group": "15",
      "name": "Flat conveyor belt",
      "material": "Heavy-Duty Rubber Belting & Media",
      "check": "Belt width · Cover thickness",
      "slug": "flat-conveyor-belt-15b",
      "width": 768,
      "height": 531
    },
    {
      "code": "16A",
      "pos": "16",
      "group": "16",
      "name": "Impact idler",
      "material": "Heavy-Duty Rubber Belting & Media",
      "check": "Roll diameter · Shaft ends",
      "slug": "impact-idler-16a",
      "width": 768,
      "height": 512
    },
    {
      "code": "16B",
      "pos": "16",
      "group": "16",
      "name": "Carrying idler",
      "material": null,
      "check": "Face length · Shaft ends",
      "slug": "carrying-idler-16b",
      "width": 768,
      "height": 512
    },
    {
      "code": "17",
      "pos": "17",
      "group": "17",
      "name": "Lagged pulley",
      "material": "Heavy-Duty Rubber Belting & Media",
      "check": "Diameter · Face width",
      "slug": "lagged-pulley-17",
      "width": 768,
      "height": 512
    },
    {
      "code": "18",
      "pos": "17",
      "group": "18",
      "name": "Belt cleaner blade",
      "material": "Polyurethane & Elastomer",
      "check": "Belt width · Blade profile",
      "slug": "belt-cleaner-blade-18",
      "width": 768,
      "height": 512
    },
    {
      "code": "19A",
      "pos": "18",
      "group": "19",
      "name": "Skirt rubber",
      "material": "Polyurethane & Elastomer",
      "check": "Profile · Length",
      "slug": "skirt-rubber-19a",
      "width": 768,
      "height": 512
    },
    {
      "code": "19B",
      "pos": "18",
      "group": "19",
      "name": "Impact bars",
      "material": "Heavy-Duty Rubber Belting & Media",
      "check": "Length · Mounting type",
      "slug": "impact-bars-19b",
      "width": 768,
      "height": 512
    },
    {
      "code": "20",
      "pos": "18",
      "group": "20",
      "name": "Ceramic wear liner",
      "material": "Wear-Resistant Steel Plate & Ceramic",
      "check": "Thickness · Bolt pattern",
      "slug": "ceramic-wear-liner-20",
      "width": 768,
      "height": 512
    },
    {
      "code": "21A",
      "pos": "19",
      "group": "21",
      "name": "Mill shell liner",
      "material": "Wear-Resistant Steel Plate & Ceramic",
      "check": "Mill size · Liner layout",
      "slug": "mill-shell-liner-21a",
      "width": 768,
      "height": 512
    },
    {
      "code": "22A",
      "pos": "19",
      "group": "22",
      "name": "Grinding balls",
      "material": null,
      "check": "Diameter · Hardness",
      "slug": "grinding-balls-22a",
      "width": 768,
      "height": 512
    },
    {
      "code": "22B",
      "pos": "19",
      "group": "22",
      "name": "Grinding cylpebs",
      "material": null,
      "check": "Diameter · Length",
      "slug": "grinding-cylpebs-22b",
      "width": 768,
      "height": 512
    },
    {
      "code": "21B",
      "pos": "20",
      "group": "21",
      "name": "Wave liner",
      "material": null,
      "check": "Mill size · Liner layout",
      "slug": "wave-liner-21b",
      "width": 887,
      "height": 887
    },
    {
      "code": "22C",
      "pos": "20",
      "group": "22",
      "name": "Grinding rods",
      "material": null,
      "check": "Diameter · Length",
      "slug": "grinding-rods-22c",
      "width": 768,
      "height": 512
    },
    {
      "code": "23A",
      "pos": "21",
      "group": "23",
      "name": "Spigot",
      "material": null,
      "check": "Cyclone size · Outlet diameter",
      "slug": "spigot-23a",
      "width": 768,
      "height": 512
    },
    {
      "code": "23B",
      "pos": "21",
      "group": "23",
      "name": "Vortex finder",
      "material": null,
      "check": "Bore diameter · Length",
      "slug": "vortex-finder-23b",
      "width": 768,
      "height": 512
    },
    {
      "code": "24A",
      "pos": "22",
      "group": "24",
      "name": "Classifier shoes",
      "material": null,
      "check": "Screw diameter · Bolt pattern",
      "slug": "classifier-shoes-24a",
      "width": 768,
      "height": 512
    },
    {
      "code": "24B",
      "pos": "22",
      "group": "24",
      "name": "Classifier flight",
      "material": null,
      "check": "Pitch · Rotation",
      "slug": "classifier-flight-24b",
      "width": 768,
      "height": 512
    },
    {
      "code": "25A",
      "pos": "23",
      "group": "25",
      "name": "Stator",
      "material": null,
      "check": "Cell volume · Diameter",
      "slug": "stator-25a",
      "width": 768,
      "height": 512
    },
    {
      "code": "25B",
      "pos": "23",
      "group": "25",
      "name": "Rotor",
      "material": null,
      "check": "Cell volume · Rotor diameter",
      "slug": "rotor-25b",
      "width": 768,
      "height": 512
    },
    {
      "code": "26",
      "pos": "24",
      "group": "26",
      "name": "Drum shell",
      "material": null,
      "check": "Drum diameter · Length · Thickness",
      "slug": "drum-shell-26",
      "width": 768,
      "height": 512
    },
    {
      "code": "27A",
      "pos": "25",
      "group": "27",
      "name": "Volute liner",
      "material": null,
      "check": "Pump model · Part number",
      "slug": "volute-liner-27a",
      "width": 768,
      "height": 512
    },
    {
      "code": "27B",
      "pos": "25",
      "group": "27",
      "name": "Slurry pump impeller",
      "material": "High-Chrome Iron & Alloy Steel",
      "check": "Diameter · Part number",
      "slug": "slurry-pump-impeller-27b",
      "width": 768,
      "height": 512
    },
    {
      "code": "27C",
      "pos": "26",
      "group": "27",
      "name": "Gravel pump impeller",
      "material": null,
      "check": "Pump model · Part number",
      "slug": "gravel-pump-impeller-27c",
      "width": 1008,
      "height": 672
    },
    {
      "code": "27D",
      "pos": "26",
      "group": "27",
      "name": "Back liner",
      "material": null,
      "check": "Pump model · Part number",
      "slug": "back-liner-27d",
      "width": 768,
      "height": 551
    },
    {
      "code": "28",
      "pos": "27",
      "group": "28",
      "name": "Feed pump impeller",
      "material": null,
      "check": "Pump model · Number of stages · Part number",
      "slug": "feed-pump-impeller-28",
      "width": 768,
      "height": 512
    },
    {
      "code": "29",
      "pos": "28",
      "group": "29",
      "name": "Filter cloth",
      "material": null,
      "check": "Feed hole · Fastening method",
      "slug": "filter-cloth-29",
      "width": 768,
      "height": 512
    },
    {
      "code": "30A",
      "pos": "28",
      "group": "30",
      "name": "Recessed chamber plate",
      "material": null,
      "check": "Plate size · Chamber depth",
      "slug": "recessed-chamber-plate-30a",
      "width": 768,
      "height": 512
    },
    {
      "code": "30B",
      "pos": "28",
      "group": "30",
      "name": "Membrane plate",
      "material": null,
      "check": "Plate size · Filtrate outlet",
      "slug": "membrane-plate-30b",
      "width": 768,
      "height": 512
    },
    {
      "code": "31A",
      "pos": "29",
      "group": "31",
      "name": "Wear-resistant elbow",
      "material": null,
      "check": "Bore · Bend radius",
      "slug": "wear-resistant-elbow-31a",
      "width": 768,
      "height": 512
    },
    {
      "code": "31B",
      "pos": "29",
      "group": "31",
      "name": "Ceramic-lined hose",
      "material": null,
      "check": "Bore · Pressure rating",
      "slug": "ceramic-lined-hose-31b",
      "width": 768,
      "height": 512
    },
    {
      "code": "32A",
      "pos": "30",
      "group": "32",
      "name": "Mixer blade",
      "material": "High-Chrome Iron & Alloy Steel",
      "check": "Position · Bolt spacing",
      "slug": "mixer-blade-32a",
      "width": 768,
      "height": 512
    },
    {
      "code": "33",
      "pos": "30",
      "group": "33",
      "name": "Mixing arm",
      "material": "High-Chrome Iron & Alloy Steel",
      "check": "Arm position · Mounting drawing",
      "slug": "mixing-arm-33",
      "width": 768,
      "height": 512
    },
    {
      "code": "34A",
      "pos": "30",
      "group": "34",
      "name": "Side liner",
      "material": "Wear-Resistant Steel Plate & Ceramic",
      "check": "Liner layout · Bolt pattern",
      "slug": "side-liner-34a",
      "width": 768,
      "height": 512
    },
    {
      "code": "35",
      "pos": "30",
      "group": "35",
      "name": "Shaft seal assembly",
      "material": null,
      "check": "Shaft diameter · Seal type",
      "slug": "shaft-seal-assembly-35",
      "width": 768,
      "height": 512
    },
    {
      "code": "32B",
      "pos": "31",
      "group": "32",
      "name": "Planetary mixer blade",
      "material": null,
      "check": "Position · Bolt spacing",
      "slug": "planetary-mixer-blade-32b",
      "width": 768,
      "height": 473
    },
    {
      "code": "34B",
      "pos": "31",
      "group": "34",
      "name": "Floor liner",
      "material": null,
      "check": "Liner layout · Bolt pattern",
      "slug": "floor-liner-34b",
      "width": 768,
      "height": 473
    },
    {
      "code": "36",
      "pos": "32",
      "group": "36",
      "name": "Rubber discharge sleeve",
      "material": "Polyurethane & Elastomer",
      "check": "Outlet dimensions · Sleeve length",
      "slug": "rubber-discharge-sleeve-36",
      "width": 768,
      "height": 512
    },
    {
      "code": "37A",
      "pos": "33",
      "group": "37",
      "name": "Screw flights",
      "material": null,
      "check": "Diameter · Pitch · Rotation",
      "slug": "screw-flights-37a",
      "width": 768,
      "height": 512
    },
    {
      "code": "37B",
      "pos": "33",
      "group": "37",
      "name": "Shaft seal kit",
      "material": null,
      "check": "Shaft diameter · Seal type",
      "slug": "shaft-seal-kit-37b",
      "width": 768,
      "height": 512
    },
    {
      "code": "38A",
      "pos": "34",
      "group": "38",
      "name": "Filter cartridges",
      "material": null,
      "check": "Filter model · End fitting",
      "slug": "filter-cartridges-38a",
      "width": 768,
      "height": 493
    },
    {
      "code": "38B",
      "pos": "34",
      "group": "38",
      "name": "Filter bag",
      "material": null,
      "check": "Bag dimensions · Cuff type",
      "slug": "filter-bag-38b",
      "width": 768,
      "height": 512
    }
  ],
  "pdfs": [
    "CRUSHURA-A-Wear-Parts-36p.pdf",
    "CRUSHURA-A-Mobile.pdf",
    "CRUSHURA-Fit-Check.pdf"
  ],
  "systems": [
    "feeding-crushing",
    "screening-sand-washing",
    "belt-conveying",
    "grinding-mineral-processing",
    "pumps-filtration",
    "concrete-batching-plant"
  ]
};
