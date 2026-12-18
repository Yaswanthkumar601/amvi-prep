// Syllabus and exam pattern transcribed from the user's APPSC Notification 36/2026 PDF.
APPSC_AMVI_DATA.overview.examScheme.totalMarks = 450;
APPSC_AMVI_DATA.overview.examScheme.totalDuration = "300 Minutes (150 minutes per paper)";
APPSC_AMVI_DATA.overview.examScheme.negativeMarking =
  "One-third of the marks prescribed for each question (Paper-I: 1/3 mark; Paper-II: 2/3 mark).";
APPSC_AMVI_DATA.overview.examScheme.papers[1].marks = 300;
APPSC_AMVI_DATA.overview.examScheme.papers[1].subject = "Automobile Engineering";
APPSC_AMVI_DATA.overview.examScheme.qualifyingTest =
  "Computer Proficiency Test (CPT): practical Office Automation test, 60 minutes, 100 marks. Minimum qualifying marks: SC/ST/PBD 30, BC 35, OC 40.";
APPSC_AMVI_DATA.overview.ageLimit = "21 to 36 years as on 01/07/2026.";
APPSC_AMVI_DATA.overview.physicalStandards =
  "Physical requirements, if any, will be specified in the detailed notification.";
APPSC_AMVI_DATA.overview.drivingLicenceCriteria = [
  "Must hold a motor driving licence and have at least 3 years of motor-vehicle driving experience; where candidates with 3 years' experience are unavailable, candidates with 2 years' experience may be appointed.",
  "Must possess a Heavy Transport Vehicle endorsement.",
  "Women holding only an LMV licence must acquire the Heavy Transport Vehicle endorsement within 2 years of joining service."
];

APPSC_AMVI_DATA.previousPapers.forEach(paper => {
  paper.title = `APPSC AMVI ${paper.year}-style model set (not verified as official)`;
  paper.examDate = "Practice set";
});

APPSC_AMVI_DATA.syllabus = {
  paper1: {
    paperCode: "Paper-I",
    name: "General Studies and Mental Ability",
    standard: "Degree Standard",
    duration: "150 Minutes",
    marks: 150,
    questions: 150,
    units: [
      {
        id: "p1-u1",
        title: "Current Events and Issues",
        weightage: "Official syllabus topic 1",
        practiceTopics: ["General"],
        studyMaterialUnitId: "p1-u1",
        topics: [
          { title: "Major current events and issues pertaining to international, national, and Andhra Pradesh state affairs.", match: ["G20", "summit", "COP", "BRICS", "SCO", "India", "Andhra Pradesh", "ISRO"] }
        ]
      },
      {
        id: "p1-u2",
        title: "General Science, Science & Technology, and Information Technology",
        weightage: "Official syllabus topic 2",
        practiceTopics: ["Science & Clean Mobility", "General Science & Clean Tech", "General"],
        studyMaterialUnitId: "p1-u3",
        topics: [
          { title: "General science and its day-to-day applications; contemporary developments in science, technology, and information technology.", match: ["science", "vitamin", "friction", "energy", "battery", "technology", "ISRO", "space", "satellite", "GPS", "telematics"] }
        ]
      },
      {
        id: "p1-u3",
        title: "History of India, with focus on Andhra Pradesh and the National Movement",
        weightage: "Official syllabus topic 3",
        practiceTopics: ["Modern Indian & AP History", "General"],
        studyMaterialUnitId: "p1-u4",
        topics: [
          { title: "Broad social, economic, cultural, and political history of India, with special focus on Andhra Pradesh and the Indian National Movement.", match: ["history", "dynasty", "reform", "1857", "Congress", "Andhra", "Potti Sreeramulu", "Alluri", "freedom", "movement"] }
        ]
      },
      {
        id: "p1-u4",
        title: "Geography of India, with focus on Andhra Pradesh",
        weightage: "Official syllabus topic 4",
        practiceTopics: ["Geography of India & AP", "General"],
        studyMaterialUnitId: "p1-u7",
        topics: [
          { title: "Geography of India with a focus on Andhra Pradesh.", match: ["mountain", "river", "climate", "plateau", "Andhra Pradesh", "Godavari", "Krishna", "soil", "coast"] }
        ]
      },
      {
        id: "p1-u5",
        title: "Indian Polity and Governance",
        weightage: "Official syllabus topic 5",
        practiceTopics: ["Indian Polity & Governance", "General"],
        studyMaterialUnitId: "p1-u5",
        topics: [
          { title: "Constitutional issues, public policy, reforms, and e-Governance initiatives.", match: ["Article", "Constitution", "Fundamental", "writ", "Amendment", "governance", "policy", "RTI"] }
        ]
      },
      {
        id: "p1-u6",
        title: "Indian Economy and Planning",
        weightage: "Official syllabus topic 6",
        practiceTopics: ["AP Economy & Planning", "Indian & AP Economy", "General"],
        studyMaterialUnitId: "p1-u6",
        topics: [
          { title: "Indian economy and planning, including Andhra Pradesh economic context.", match: ["economy", "planning", "NITI", "GDP", "Five-Year", "repo", "agriculture", "ports", "industry"] }
        ]
      },
      {
        id: "p1-u7",
        title: "Sustainable Development and Environmental Protection",
        weightage: "Official syllabus topic 7",
        practiceTopics: ["Disaster Management & Environment", "General"],
        studyMaterialUnitId: "p1-u8",
        topics: [
          { title: "Sustainable development and environmental protection.", match: ["sustainable", "SDG", "climate", "environment", "pollution", "greenhouse", "biodiversity", "ecosystem"] }
        ]
      },
      {
        id: "p1-u8",
        title: "Disaster Management",
        weightage: "Official syllabus topic 8",
        practiceTopics: ["Disaster Management & Environment", "General"],
        studyMaterialUnitId: "p1-u8",
        topics: [
          { title: "Vulnerability profile; prevention and mitigation strategies; application of Remote Sensing and GIS in disaster assessment.", match: ["disaster", "cyclone", "flood", "drought", "mitigation", "Sendai", "remote sensing", "GIS", "mapping"] }
        ]
      },
      {
        id: "p1-u9",
        title: "Logical Reasoning and Analytical Ability",
        weightage: "Official syllabus topic 9",
        practiceTopics: ["Mental Ability & Quantitative Aptitude", "Mental Ability & Reasoning", "General"],
        studyMaterialUnitId: "p1-u9",
        topics: [
          { title: "Logical reasoning, analytical ability, and logical interpretation.", match: ["reasoning", "series", "coding", "analogy", "syllogism", "analytical", "direction", "relation", "logic"] }
        ]
      },
      {
        id: "p1-u10",
        title: "Data Analysis and Interpretation",
        weightage: "Official syllabus topic 10",
        practiceTopics: ["Mental Ability & Quantitative Aptitude", "General"],
        topics: [
          { title: "Tabulation and visual representation of data; mean, median, mode, variance; and interpretation.", match: ["table", "tabulation", "chart", "graph", "mean", "median", "mode", "variance", "statistics", "data interpretation", "percentage", "average"] }
        ]
      }
    ]
  },
  paper2: {
    paperCode: "Paper-II",
    name: "Automobile Engineering",
    standard: "Diploma Standard",
    duration: "150 Minutes",
    marks: 300,
    questions: 150,
    units: [
      {
        id: "p2-u1",
        title: "Basic Thermodynamics",
        weightage: "Official syllabus topic 1",
        practiceTopics: ["Automotive Engines & Thermodynamics", "General"],
        studyMaterialUnitId: "p2-u1",
        topics: [
          { title: "Systems (closed/open), properties, cycles, thermodynamic equilibrium, Zeroth/First/Second Laws, pure substances, Mollier diagram, vapor power cycles, and Rankine cycle.", match: ["thermodynamic", "Rankine", "Mollier", "Zeroth law", "First law", "Second law"] }
        ]
      },
      {
        id: "p2-u2",
        title: "Air-Standard Cycles",
        weightage: "Official syllabus topic 2",
        practiceTopics: ["Automotive Engines & Thermodynamics", "General"],
        studyMaterialUnitId: "p2-u1",
        topics: [
          { title: "Otto, Diesel, and dual-combustion cycles; mean effective pressure, diagram factor, efficiency, and Stirling engine.", match: ["Otto", "Diesel cycle", "dual combustion", "mean effective pressure", "Stirling"] }
        ]
      },
      {
        id: "p2-u3",
        title: "Gears",
        weightage: "Official syllabus topic 3",
        practiceTopics: ["Automotive Transmission & Chassis"],
        studyMaterialUnitId: "p2-u2",
        topics: [
          { title: "Gear nomenclature; simple, compound, and epicyclic gear trains; torque calculations.", match: ["gear", "epicyclic", "compound train", "gear train", "torque"] }
        ]
      },
      {
        id: "p2-u4",
        title: "Shafts",
        weightage: "Official syllabus topic 4",
        practiceTopics: ["Strength of Materials & Mechanics", "Fluid Mechanics & Applications", "Workshop Metrology & Quality"],
        studyMaterialUnitId: "p2-u6",
        topics: [
          { title: "Solid and hollow shafts; shear stress and angular deflection under torque; bending moments and combined bending moment and torque.", match: ["shaft", "torsion", "shear stress", "angular deflection", "bending moment"] }
        ]
      },
      {
        id: "p2-u5",
        title: "Friction",
        weightage: "Official syllabus topic 5",
        practiceTopics: ["Strength of Materials & Mechanics", "Fluid Mechanics & Applications", "Workshop Metrology & Quality"],
        studyMaterialUnitId: "p2-u6",
        topics: [
          { title: "Friction on inclined planes and screws/nuts; screw jack and self-locking.", match: ["friction", "inclined plane", "screw jack", "self-locking", "screw and nut"] }
        ]
      },
      {
        id: "p2-u6",
        title: "Fuels",
        weightage: "Official syllabus topic 6",
        practiceTopics: ["Automotive Engines & Thermodynamics"],
        studyMaterialUnitId: "p2-u1",
        topics: [
          { title: "Fire and flash points, calorific value, calorimeters, octane/cetane numbers and their importance, and stoichiometric ratio.", match: ["fuel", "calorific", "octane", "cetane", "stoichiometric", "calorimeter"] }
        ]
      },
      {
        id: "p2-u7",
        title: "Single- and Multi-Cylinder Engines",
        weightage: "Official syllabus topic 7",
        practiceTopics: ["Automotive Engines & Thermodynamics"],
        studyMaterialUnitId: "p2-u1",
        topics: [
          { title: "Single- and multi-cylinder engines; pre-whirl chambers; combustion/ignition delay, knocking, and detonation.", match: ["cylinder", "pre-whirl", "ignition delay", "knocking", "detonation"] }
        ]
      },
      {
        id: "p2-u8",
        title: "Firing Order, Pistons, and Piston Rings",
        weightage: "Official syllabus topic 8",
        practiceTopics: ["Automotive Engines & Thermodynamics"],
        studyMaterialUnitId: "p2-u1",
        topics: [
          { title: "Firing order; piston and piston rings; temperature profile of a piston.", match: ["firing order", "piston", "piston ring", "temperature profile"] }
        ]
      },
      {
        id: "p2-u9",
        title: "Fuel Systems",
        weightage: "Official syllabus topic 9",
        practiceTopics: ["Automotive Engines & Thermodynamics"],
        studyMaterialUnitId: "p2-u1",
        topics: [
          { title: "Carburetion and carburetors; petrol injection; diesel injection systems, including common rail; fuel tank.", match: ["carburetor", "carburettor", "fuel injection", "common rail", "CRDI", "fuel tank"] }
        ]
      },
      {
        id: "p2-u10",
        title: "Balancing of Single-Cylinder Engines",
        weightage: "Official syllabus topic 10",
        practiceTopics: ["Automotive Engines & Thermodynamics"],
        studyMaterialUnitId: "p2-u1",
        topics: [
          { title: "Balancing of single-cylinder engines.", match: ["balancing", "unbalanced force", "single-cylinder"] }
        ]
      },
      {
        id: "p2-u11",
        title: "Lubrication and Cooling Systems",
        weightage: "Official syllabus topic 11",
        practiceTopics: ["Automotive Engines & Thermodynamics"],
        studyMaterialUnitId: "p2-u1",
        topics: [
          { title: "Lubrication and cooling systems in automobiles.", match: ["lubrication", "cooling", "radiator", "thermostat", "oil pump"] }
        ]
      },
      {
        id: "p2-u12",
        title: "Transmission Systems",
        weightage: "Official syllabus topic 12",
        practiceTopics: ["Automotive Transmission & Chassis"],
        studyMaterialUnitId: "p2-u2",
        topics: [
          { title: "Clash-type and synchromesh gearboxes; automatic transmission systems.", match: ["gearbox", "synchromesh", "clash", "automatic transmission", "transmission"] }
        ]
      },
      {
        id: "p2-u13",
        title: "Propeller Shaft and Driveline",
        weightage: "Official syllabus topic 13",
        practiceTopics: ["Automotive Transmission & Chassis"],
        studyMaterialUnitId: "p2-u2",
        topics: [
          { title: "Propeller shaft, universal coupling, differential, and floating half-shafts.", match: ["propeller shaft", "universal", "differential", "half shaft", "floating axle"] }
        ]
      },
      {
        id: "p2-u14",
        title: "Clutches",
        weightage: "Official syllabus topic 14",
        practiceTopics: ["Automotive Transmission & Chassis"],
        studyMaterialUnitId: "p2-u2",
        topics: [
          { title: "Single- and multi-plate clutches; bearing pressure, pressure plate, axial load, and fluid clutch.", match: ["clutch", "bearing pressure", "pressure plate", "fluid clutch"] }
        ]
      },
      {
        id: "p2-u15",
        title: "Brakes and Brake Mechanisms",
        weightage: "Official syllabus topic 15",
        practiceTopics: ["Steering, Suspension & Brakes"],
        studyMaterialUnitId: "p2-u3",
        topics: [
          { title: "Mechanical, hydraulic, and air brakes and brake mechanisms.", match: ["brake", "hydraulic", "air brake", "pneumatic"] }
        ]
      },
      {
        id: "p2-u16",
        title: "Steering",
        weightage: "Official syllabus topic 16",
        practiceTopics: ["Steering, Suspension & Brakes"],
        studyMaterialUnitId: "p2-u3",
        topics: [
          { title: "Condition for correct steering and Ackermann steering.", match: ["steering", "Ackermann", "correct steering"] }
        ]
      },
      {
        id: "p2-u17",
        title: "Automotive Electrical System",
        weightage: "Official syllabus topic 17",
        practiceTopics: ["Automotive Engines & Thermodynamics", "General"],
        studyMaterialUnitId: "p2-u4",
        topics: [
          { title: "Delco system, circuit wiring, and operation of automotive electrical equipment.", match: ["electrical", "Delco", "alternator", "battery", "wiring", "starter"] }
        ]
      },
      {
        id: "p2-u18",
        title: "Exhaust-Gas Analysis and Emissions",
        weightage: "Official syllabus topic 18",
        practiceTopics: ["Automotive Engines & Thermodynamics", "Steering, Suspension & Brakes"],
        studyMaterialUnitId: "p2-u1",
        topics: [
          { title: "Pollutants, sources, formation, environmental and human effects, transient operational effects, regulated/unregulated emissions, and standards. SI-engine combustion chemistry; HC, CO, NO, and smoke formation and operating-variable effects. CI-engine combustion; diesel smoke types, NOx, particulate, odour, sulphur, aldehyde emissions, and operating-variable effects.", match: ["emission", "pollutant", "exhaust gas", "smoke", "NOx", "particulate", "SI engine", "diesel combustion", "aldehyde"] }
        ]
      },
      {
        id: "p2-u19",
        title: "Automobile Air Conditioning",
        weightage: "Official syllabus topic 19",
        practiceTopics: ["Automotive Engines & Thermodynamics", "General"],
        topics: [
          { title: "Air conditioning of automobiles.", match: ["air conditioning", "refrigerant", "HVAC", "compressor"] }
        ]
      },
      {
        id: "p2-u20",
        title: "Automobile Wheel Alignment",
        weightage: "Official syllabus topic 20",
        practiceTopics: ["Steering, Suspension & Brakes"],
        studyMaterialUnitId: "p2-u3",
        topics: [
          { title: "Camber, caster, king-pin inclination, toe-in, and toe-out.", match: ["camber", "caster", "kingpin", "toe-in", "toe-out", "wheel alignment"] }
        ]
      },
      {
        id: "p2-u21",
        title: "Tyre Maintenance and Traffic Rules",
        weightage: "Official syllabus topic 21",
        practiceTopics: ["Steering, Suspension & Brakes", "General"],
        studyMaterialUnitId: "p2-u3",
        topics: [
          { title: "Maintenance of tyres and traffic rules.", match: ["tyre", "tire", "tread", "traffic rules", "road sign"] }
        ]
      },
      {
        id: "p2-u22",
        title: "Automotive Materials",
        weightage: "Official syllabus topic 22",
        practiceTopics: ["Strength of Materials & Mechanics", "Workshop Metrology & Quality"],
        studyMaterialUnitId: "p2-u6",
        topics: [
          { title: "Structure of metals, imperfections, ferrous and non-ferrous materials, and heat treatment of steels.", match: ["metal", "ferrous", "non-ferrous", "steel", "heat treatment", "imperfection"] }
        ]
      },
      {
        id: "p2-u23",
        title: "Instrumentation and Control Systems",
        weightage: "Official syllabus topic 23",
        practiceTopics: ["Workshop Metrology & Quality", "Strength of Materials & Mechanics", "Fluid Mechanics & Applications"],
        studyMaterialUnitId: "p2-u6",
        topics: [
          { title: "Motion, level, force, and temperature transducers; closed-loop and open-loop control systems.", match: ["instrumentation", "transducer", "motion", "level", "force", "temperature", "control system", "open loop", "closed loop"] }
        ]
      }
    ]
  }
};
