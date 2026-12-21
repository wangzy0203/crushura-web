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
      "category": 0
    },
    {
      "pos": "05",
      "name": "Apron Feeder",
      "category": 0
    },
    {
      "pos": "06",
      "name": "PE Jaw Crusher",
      "category": 0
    },
    {
      "pos": "07",
      "name": "Hydraulic Cone Crusher",
      "category": 0
    },
    {
      "pos": "08",
      "name": "Impact Crusher",
      "category": 0
    },
    {
      "pos": "09",
      "name": "Hammer Crusher",
      "category": 0
    },
    {
      "pos": "10",
      "name": "Composite Sand-Making Machine",
      "category": 0
    },
    {
      "pos": "11",
      "name": "Double Roll Crusher",
      "category": 0
    },
    {
      "pos": "12",
      "name": "Vertical Shaft Impact Crusher",
      "category": 0
    },
    {
      "pos": "13",
      "name": "Vibrating Screen",
      "category": 1
    },
    {
      "pos": "14",
      "name": "Bucket Wheel Sand Washer",
      "category": 1
    },
    {
      "pos": "15",
      "name": "Screw Sand Washer",
      "category": 1
    },
    {
      "pos": "16",
      "name": "Belt Conveyor",
      "category": 2
    },
    {
      "pos": "17",
      "name": "Conveyor Head Pulley",
      "category": 2
    },
    {
      "pos": "18",
      "name": "Conveyor Transfer Point",
      "category": 2
    },
    {
      "pos": "19",
      "name": "Ball Mill",
      "category": 3
    },
    {
      "pos": "20",
      "name": "Rod Mill",
      "category": 3
    },
    {
      "pos": "21",
      "name": "Hydrocyclone",
      "category": 3
    },
    {
      "pos": "22",
      "name": "Spiral Classifier",
      "category": 3
    },
    {
      "pos": "23",
      "name": "Flotation Cell",
      "category": 3
    },
    {
      "pos": "24",
      "name": "Wet Drum Magnetic Separator",
      "category": 3
    },
    {
      "pos": "25",
      "name": "Slurry Pump",
      "category": 4
    },
    {
      "pos": "26",
      "name": "Gravel Pump",
      "category": 4
    },
    {
      "pos": "27",
      "name": "Filter Press Feed Pump",
      "category": 4
    },
    {
      "pos": "28",
      "name": "Filter Press",
      "category": 4
    },
    {
      "pos": "29",
      "name": "Slurry Pipework",
      "category": 4
    },
    {
      "pos": "30",
      "name": "Twin-Shaft Concrete Mixer",
      "category": 5
    },
    {
      "pos": "31",
      "name": "Planetary Concrete Mixer",
      "category": 5
    },
    {
      "pos": "32",
      "name": "Discharge Hopper",
      "category": 5
    },
    {
      "pos": "33",
      "name": "Cement Screw Conveyor",
      "category": 5
    },
    {
      "pos": "34",
      "name": "Cement Silo",
      "category": 5
    }
  ],
  "parts": [
    {
      "code": "01A",
      "pos": "04",
      "group": "01",
      "name": "Grizzly bars",
      "material": null,
      "check": "Bar spacing"
    },
    {
      "code": "01B",
      "pos": "04",
      "group": "01",
      "name": "Pan liner",
      "material": "Wear-Resistant Steel Plate & Ceramic",
      "check": "Bolt pattern"
    },
    {
      "code": "02A",
      "pos": "05",
      "group": "02",
      "name": "Apron feeder pan",
      "material": null,
      "check": "Chain pitch · Pan width"
    },
    {
      "code": "02B",
      "pos": "05",
      "group": "02",
      "name": "Skirt liner",
      "material": "Wear-Resistant Steel Plate & Ceramic",
      "check": "Plate width · Hole spacing"
    },
    {
      "code": "03A",
      "pos": "06",
      "group": "03",
      "name": "Jaw plate",
      "material": "High-Manganese Steel",
      "check": null
    },
    {
      "code": "03B",
      "pos": "06",
      "group": "03",
      "name": "Side guard",
      "material": "High-Manganese Steel",
      "check": null
    },
    {
      "code": "04A",
      "pos": "07",
      "group": "04",
      "name": "Bowl liner",
      "material": "High-Manganese Steel",
      "check": "Chamber profile · Part number"
    },
    {
      "code": "04B",
      "pos": "07",
      "group": "04",
      "name": "Mantle",
      "material": "High-Manganese Steel",
      "check": "Chamber profile · Part number"
    },
    {
      "code": "05A",
      "pos": "08",
      "group": "05",
      "name": "Blow bar",
      "material": "High-Chrome Iron & Alloy Steel",
      "check": "Bar profile · Mounting type"
    },
    {
      "code": "05B",
      "pos": "08",
      "group": "05",
      "name": "Impact liner",
      "material": "High-Manganese Steel",
      "check": "Liner position · Bolt pattern"
    },
    {
      "code": "06A",
      "pos": "09",
      "group": "06",
      "name": "Crusher hammer",
      "material": "High-Chrome Iron & Alloy Steel",
      "check": "Weight · Pin bore"
    },
    {
      "code": "06B",
      "pos": "09",
      "group": "06",
      "name": "Grate bar",
      "material": null,
      "check": "Bar spacing · Length"
    },
    {
      "code": "06C",
      "pos": "10",
      "group": "06",
      "name": "Hammer block",
      "material": null,
      "check": "Mounting holes · Weight"
    },
    {
      "code": "06D",
      "pos": "10",
      "group": "06",
      "name": "Curved liner",
      "material": null,
      "check": "Radius · Bolt pattern"
    },
    {
      "code": "07A",
      "pos": "11",
      "group": "07",
      "name": "Toothed roll segment",
      "material": null,
      "check": "Roll diameter · Tooth profile"
    },
    {
      "code": "07B",
      "pos": "11",
      "group": "07",
      "name": "Toothed roll ring",
      "material": null,
      "check": "Roll width · Mounting type"
    },
    {
      "code": "08A",
      "pos": "12",
      "group": "08",
      "name": "Rotor tip",
      "material": null,
      "check": "Rotor type · Rotation"
    },
    {
      "code": "08B",
      "pos": "12",
      "group": "08",
      "name": "Distributor plate",
      "material": null,
      "check": "Rotor model · Bore diameter"
    },
    {
      "code": "09",
      "pos": "13",
      "group": "09",
      "name": "Self-cleaning screen",
      "material": null,
      "check": "Aperture · Wire diameter"
    },
    {
      "code": "10",
      "pos": "13",
      "group": "10",
      "name": "Polyurethane screen panel",
      "material": "Polyurethane & Elastomer",
      "check": "Aperture · Module size"
    },
    {
      "code": "11",
      "pos": "13",
      "group": "11",
      "name": "Perforated screen plate",
      "material": null,
      "check": "Hole diameter · Thickness"
    },
    {
      "code": "12",
      "pos": "13",
      "group": "12",
      "name": "Capping rubber",
      "material": "Polyurethane & Elastomer",
      "check": "Profile · Length"
    },
    {
      "code": "13A",
      "pos": "14",
      "group": "13",
      "name": "Dewatering screen panel",
      "material": null,
      "check": "Slot width · Bolt pattern"
    },
    {
      "code": "13B",
      "pos": "14",
      "group": "13",
      "name": "Sand washer bucket",
      "material": null,
      "check": "Wheel diameter · Bucket width"
    },
    {
      "code": "14A",
      "pos": "15",
      "group": "14",
      "name": "Wear shoes",
      "material": null,
      "check": "Outer diameter · Bolt spacing"
    },
    {
      "code": "14B",
      "pos": "15",
      "group": "14",
      "name": "Screw flight segment",
      "material": null,
      "check": "Pitch · Rotation"
    },
    {
      "code": "15A",
      "pos": "16",
      "group": "15",
      "name": "Chevron belt",
      "material": "Heavy-Duty Rubber Belting & Media",
      "check": "Belt width · Profile"
    },
    {
      "code": "15B",
      "pos": "16",
      "group": "15",
      "name": "Flat conveyor belt",
      "material": "Heavy-Duty Rubber Belting & Media",
      "check": "Belt width · Cover thickness"
    },
    {
      "code": "16A",
      "pos": "16",
      "group": "16",
      "name": "Impact idler",
      "material": "Heavy-Duty Rubber Belting & Media",
      "check": "Roll diameter · Shaft ends"
    },
    {
      "code": "16B",
      "pos": "16",
      "group": "16",
      "name": "Carrying idler",
      "material": null,
      "check": "Face length · Shaft ends"
    },
    {
      "code": "17",
      "pos": "17",
      "group": "17",
      "name": "Lagged pulley",
      "material": "Heavy-Duty Rubber Belting & Media",
      "check": "Diameter · Face width"
    },
    {
      "code": "18",
      "pos": "17",
      "group": "18",
      "name": "Belt cleaner blade",
      "material": "Polyurethane & Elastomer",
      "check": "Belt width · Blade profile"
    },
    {
      "code": "19A",
      "pos": "18",
      "group": "19",
      "name": "Skirt rubber",
      "material": "Polyurethane & Elastomer",
      "check": "Profile · Length"
    },
    {
      "code": "19B",
      "pos": "18",
      "group": "19",
      "name": "Impact bars",
      "material": "Heavy-Duty Rubber Belting & Media",
      "check": "Length · Mounting type"
    },
    {
      "code": "20",
      "pos": "18",
      "group": "20",
      "name": "Ceramic wear liner",
      "material": "Wear-Resistant Steel Plate & Ceramic",
      "check": "Thickness · Bolt pattern"
    },
    {
      "code": "21A",
      "pos": "19",
      "group": "21",
      "name": "Mill shell liner",
      "material": "Wear-Resistant Steel Plate & Ceramic",
      "check": "Mill size · Liner layout"
    },
    {
      "code": "22A",
      "pos": "19",
      "group": "22",
      "name": "Grinding balls",
      "material": null,
      "check": "Diameter · Hardness"
    },
    {
      "code": "22B",
      "pos": "19",
      "group": "22",
      "name": "Grinding cylpebs",
      "material": null,
      "check": "Diameter · Length"
    },
    {
      "code": "21B",
      "pos": "20",
      "group": "21",
      "name": "Wave liner",
      "material": null,
      "check": "Mill size · Liner layout"
    },
    {
      "code": "22C",
      "pos": "20",
      "group": "22",
      "name": "Grinding rods",
      "material": null,
      "check": "Diameter · Length"
    },
    {
      "code": "23A",
      "pos": "21",
      "group": "23",
      "name": "Spigot",
      "material": null,
      "check": "Cyclone size · Outlet diameter"
    },
    {
      "code": "23B",
      "pos": "21",
      "group": "23",
      "name": "Vortex finder",
      "material": null,
      "check": "Bore diameter · Length"
    },
    {
      "code": "24A",
      "pos": "22",
      "group": "24",
      "name": "Classifier shoes",
      "material": null,
      "check": "Screw diameter · Bolt pattern"
    },
    {
      "code": "24B",
      "pos": "22",
      "group": "24",
      "name": "Classifier flight",
      "material": null,
      "check": "Pitch · Rotation"
    },
    {
      "code": "25A",
      "pos": "23",
      "group": "25",
      "name": "Stator",
      "material": null,
      "check": "Cell volume · Diameter"
    },
    {
      "code": "25B",
      "pos": "23",
      "group": "25",
      "name": "Rotor",
      "material": null,
      "check": "Cell volume · Rotor diameter"
    },
    {
      "code": "26",
      "pos": "24",
      "group": "26",
      "name": "Drum shell",
      "material": null,
      "check": "Drum diameter · Length · Thickness"
    },
    {
      "code": "27A",
      "pos": "25",
      "group": "27",
      "name": "Volute liner",
      "material": null,
      "check": "Pump model · Part number"
    },
    {
      "code": "27B",
      "pos": "25",
      "group": "27",
      "name": "Slurry pump impeller",
      "material": "High-Chrome Iron & Alloy Steel",
      "check": "Diameter · Part number"
    },
    {
      "code": "27C",
      "pos": "26",
      "group": "27",
      "name": "Gravel pump impeller",
      "material": null,
      "check": "Pump model · Part number"
    },
    {
      "code": "27D",
      "pos": "26",
      "group": "27",
      "name": "Back liner",
      "material": null,
      "check": "Pump model · Part number"
    },
    {
      "code": "28",
      "pos": "27",
      "group": "28",
      "name": "Feed pump impeller",
      "material": null,
      "check": "Pump model · Number of stages · Part number"
    },
    {
      "code": "29",
      "pos": "28",
      "group": "29",
      "name": "Filter cloth",
      "material": null,
      "check": "Feed hole · Fastening method"
    },
    {
      "code": "30A",
      "pos": "28",
      "group": "30",
      "name": "Recessed chamber plate",
      "material": null,
      "check": "Plate size · Chamber depth"
    },
    {
      "code": "30B",
      "pos": "28",
      "group": "30",
      "name": "Membrane plate",
      "material": null,
      "check": "Plate size · Filtrate outlet"
    },
    {
      "code": "31A",
      "pos": "29",
      "group": "31",
      "name": "Wear-resistant elbow",
      "material": null,
      "check": "Bore · Bend radius"
    },
    {
      "code": "31B",
      "pos": "29",
      "group": "31",
      "name": "Ceramic-lined hose",
      "material": null,
      "check": "Bore · Pressure rating"
    },
    {
      "code": "32A",
      "pos": "30",
      "group": "32",
      "name": "Mixer blade",
      "material": "High-Chrome Iron & Alloy Steel",
      "check": "Position · Bolt spacing"
    },
    {
      "code": "33",
      "pos": "30",
      "group": "33",
      "name": "Mixing arm",
      "material": "High-Chrome Iron & Alloy Steel",
      "check": "Arm position · Mounting drawing"
    },
    {
      "code": "34A",
      "pos": "30",
      "group": "34",
      "name": "Side liner",
      "material": "Wear-Resistant Steel Plate & Ceramic",
      "check": "Liner layout · Bolt pattern"
    },
    {
      "code": "35",
      "pos": "30",
      "group": "35",
      "name": "Shaft seal assembly",
      "material": null,
      "check": "Shaft diameter · Seal type"
    },
    {
      "code": "32B",
      "pos": "31",
      "group": "32",
      "name": "Planetary mixer blade",
      "material": null,
      "check": "Position · Bolt spacing"
    },
    {
      "code": "34B",
      "pos": "31",
      "group": "34",
      "name": "Floor liner",
      "material": null,
      "check": "Liner layout · Bolt pattern"
    },
    {
      "code": "36",
      "pos": "32",
      "group": "36",
      "name": "Rubber discharge sleeve",
      "material": "Polyurethane & Elastomer",
      "check": "Outlet dimensions · Sleeve length"
    },
    {
      "code": "37A",
      "pos": "33",
      "group": "37",
      "name": "Screw flights",
      "material": null,
      "check": "Diameter · Pitch · Rotation"
    },
    {
      "code": "37B",
      "pos": "33",
      "group": "37",
      "name": "Shaft seal kit",
      "material": null,
      "check": "Shaft diameter · Seal type"
    },
    {
      "code": "38A",
      "pos": "34",
      "group": "38",
      "name": "Filter cartridges",
      "material": null,
      "check": "Filter model · End fitting"
    },
    {
      "code": "38B",
      "pos": "34",
      "group": "38",
      "name": "Filter bag",
      "material": null,
      "check": "Bag dimensions · Cuff type"
    }
  ],
  "pdfs": [
    "CRUSHURA-A-Wear-Parts-36p.pdf",
    "CRUSHURA-A-Mobile.pdf",
    "CRUSHURA-Fit-Check.pdf"
  ]
};
