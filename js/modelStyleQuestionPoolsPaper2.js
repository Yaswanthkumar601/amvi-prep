// Original bilingual model-style Paper-II question pool.
// Grounded in the repository's Paper-II syllabus concepts; not an official past-paper claim.

globalThis.AMVI_MODEL_STYLE_QUESTION_POOLS = globalThis.AMVI_MODEL_STYLE_QUESTION_POOLS || {};
Object.assign(globalThis.AMVI_MODEL_STYLE_QUESTION_POOLS, {
  "p2-u1-t0": [
    {
      "question": "Which statement about Closed system is correct?",
      "questionTe": "సంవృత వ్యవస్థకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "mass and energy exchange across a control-volume boundary",
        "fixed mass while permitting energy exchange across the boundary",
        "two bodies in thermal equilibrium with a third have equal temperature",
        "thermal, mechanical and chemical equilibrium occur together"
      ],
      "optionsTe": [
        "నియంత్రణ ఘనపరిమాణ సరిహద్దు ద్వారా ద్రవ్యరాశి మరియు శక్తి మార్పిడి",
        "స్థిర ద్రవ్యరాశి కలిగి సరిహద్దు ద్వారా శక్తి మార్పిడికి అనుమతిస్తుంది",
        "మూడవ ఒకదానితో ఉష్ణ సమతౌల్యంలోని రెండు వస్తువుల ఉష్ణోగ్రత సమానం",
        "ఉష్ణ, యాంత్రిక మరియు రసాయన సమతౌల్యాలు ఏకకాలంలో ఉంటాయి"
      ],
      "correctAnswer": 1,
      "explanationEn": "Closed system: fixed mass while permitting energy exchange across the boundary",
      "explanationTe": "సంవృత వ్యవస్థ: స్థిర ద్రవ్యరాశి కలిగి సరిహద్దు ద్వారా శక్తి మార్పిడికి అనుమతిస్తుంది",
      "coverage": "Closed system"
    },
    {
      "question": "Which fact applies to Open system?",
      "questionTe": "వివృత వ్యవస్థకు వర్తించే సత్యం ఏది?",
      "options": [
        "mass and energy exchange across a control-volume boundary",
        "thermal, mechanical and chemical equilibrium occur together",
        "two bodies in thermal equilibrium with a third have equal temperature",
        "fixed mass while permitting energy exchange across the boundary"
      ],
      "optionsTe": [
        "నియంత్రణ ఘనపరిమాణ సరిహద్దు ద్వారా ద్రవ్యరాశి మరియు శక్తి మార్పిడి",
        "ఉష్ణ, యాంత్రిక మరియు రసాయన సమతౌల్యాలు ఏకకాలంలో ఉంటాయి",
        "మూడవ ఒకదానితో ఉష్ణ సమతౌల్యంలోని రెండు వస్తువుల ఉష్ణోగ్రత సమానం",
        "స్థిర ద్రవ్యరాశి కలిగి సరిహద్దు ద్వారా శక్తి మార్పిడికి అనుమతిస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Open system: mass and energy exchange across a control-volume boundary",
      "explanationTe": "వివృత వ్యవస్థ: నియంత్రణ ఘనపరిమాణ సరిహద్దు ద్వారా ద్రవ్యరాశి మరియు శక్తి మార్పిడి",
      "coverage": "Open system"
    }
  ],
  "p2-u2-t0": [
    {
      "question": "Which statement about Otto cycle is correct?",
      "questionTe": "ఒట్టో చక్రానికి సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "constant-pressure heat addition",
        "constant-volume heat addition",
        "total cylinder volume divided by clearance volume",
        "constant-volume and constant-pressure heat addition"
      ],
      "optionsTe": [
        "స్థిర పీడనంలో ఉష్ణం చేరడం",
        "స్థిర ఘనపరిమాణంలో ఉష్ణం చేరడం",
        "మొత్తం సిలిండర్ ఘనపరిమాణం/క్లియర్‌న్స్ ఘనపరిమాణం",
        "స్థిర ఘనపరిమాణ మరియు స్థిర పీడన ఉష్ణం చేరడం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Otto cycle: constant-volume heat addition",
      "explanationTe": "ఒట్టో చక్రం: స్థిర ఘనపరిమాణంలో ఉష్ణం చేరడం",
      "coverage": "Otto cycle"
    },
    {
      "question": "Which fact applies to Diesel cycle?",
      "questionTe": "డీజిల్ చక్రానికి వర్తించే సత్యం ఏది?",
      "options": [
        "constant-pressure heat addition",
        "constant-volume and constant-pressure heat addition",
        "total cylinder volume divided by clearance volume",
        "constant-volume heat addition"
      ],
      "optionsTe": [
        "స్థిర పీడనంలో ఉష్ణం చేరడం",
        "స్థిర ఘనపరిమాణ మరియు స్థిర పీడన ఉష్ణం చేరడం",
        "మొత్తం సిలిండర్ ఘనపరిమాణం/క్లియర్‌న్స్ ఘనపరిమాణం",
        "స్థిర ఘనపరిమాణంలో ఉష్ణం చేరడం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Diesel cycle: constant-pressure heat addition",
      "explanationTe": "డీజిల్ చక్రం: స్థిర పీడనంలో ఉష్ణం చేరడం",
      "coverage": "Diesel cycle"
    },
    {
      "question": "Which statement about Dual cycle is correct?",
      "questionTe": "ద్వంద్వ చక్రానికి సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "constant-volume heat addition",
        "constant-pressure heat addition",
        "total cylinder volume divided by clearance volume",
        "constant-volume and constant-pressure heat addition"
      ],
      "optionsTe": [
        "స్థిర ఘనపరిమాణంలో ఉష్ణం చేరడం",
        "స్థిర పీడనంలో ఉష్ణం చేరడం",
        "మొత్తం సిలిండర్ ఘనపరిమాణం/క్లియర్‌న్స్ ఘనపరిమాణం",
        "స్థిర ఘనపరిమాణ మరియు స్థిర పీడన ఉష్ణం చేరడం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Dual cycle: constant-volume and constant-pressure heat addition",
      "explanationTe": "ద్వంద్వ చక్రం: స్థిర ఘనపరిమాణ మరియు స్థిర పీడన ఉష్ణం చేరడం",
      "coverage": "Dual cycle"
    },
    {
      "question": "what is true of Compression ratio?",
      "questionTe": "కంప్రెషన్ నిష్పత్తికు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "constant-volume heat addition",
        "constant-pressure heat addition",
        "total cylinder volume divided by clearance volume",
        "constant-volume and constant-pressure heat addition"
      ],
      "optionsTe": [
        "స్థిర ఘనపరిమాణంలో ఉష్ణం చేరడం",
        "స్థిర పీడనంలో ఉష్ణం చేరడం",
        "మొత్తం సిలిండర్ ఘనపరిమాణం/క్లియర్‌న్స్ ఘనపరిమాణం",
        "స్థిర ఘనపరిమాణ మరియు స్థిర పీడన ఉష్ణం చేరడం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Compression ratio: total cylinder volume divided by clearance volume",
      "explanationTe": "కంప్రెషన్ నిష్పత్తి: మొత్తం సిలిండర్ ఘనపరిమాణం/క్లియర్‌న్స్ ఘనపరిమాణం",
      "coverage": "Compression ratio"
    },
    {
      "question": "Which operating property applies to Mean effective pressure?",
      "questionTe": "సగటు ప్రభావక పీడనంకు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "constant-volume heat addition",
        "indicated work divided by swept volume",
        "constant-volume and constant-pressure heat addition",
        "constant-pressure heat addition"
      ],
      "optionsTe": [
        "స్థిర ఘనపరిమాణంలో ఉష్ణం చేరడం",
        "సూచిత పని/స్వీప్ ఘనపరిమాణం",
        "స్థిర ఘనపరిమాణ మరియు స్థిర పీడన ఉష్ణం చేరడం",
        "స్థిర పీడనంలో ఉష్ణం చేరడం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Mean effective pressure: indicated work divided by swept volume",
      "explanationTe": "సగటు ప్రభావక పీడనం: సూచిత పని/స్వీప్ ఘనపరిమాణం",
      "coverage": "Mean effective pressure"
    },
    {
      "question": "For r=12:1 and γ=1.4, estimate Otto efficiency.",
      "questionTe": "r=12: γ=1. చక్రం సామర్థ్యం ఎంత?",
      "options": [
        "63.0%",
        "71.0%",
        "37.0%",
        "55.0%"
      ],
      "optionsTe": [
        "సమాధానం: 63.0%",
        "సమాధానం: 71.0%",
        "సమాధానం: 37.0%",
        "సమాధానం: 55.0%"
      ],
      "correctAnswer": 0,
      "explanationEn": "η = 1−r^(1−γ) ≈ 63.0%. Therefore, 63.0% is correct.",
      "explanationTe": "η = 1−r^(1−γ) ≈ 63.0%. కాబట్టి సరైన సమాధానం 63.0%.",
      "coverage": "Otto efficiency"
    },
    {
      "question": "In a maintenance check, which term matches net work output divided by heat supplied?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో నికర పని అవుట్పుట్/సరఫరా ఉష్ణం లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Cut-off ratio",
        "Diesel cycle",
        "Compression ratio",
        "Thermal efficiency"
      ],
      "optionsTe": [
        "కట్-ఆఫ్ నిష్పత్తి",
        "డీజిల్ చక్రం",
        "కంప్రెషన్ నిష్పత్తి",
        "ఉష్ణ సామర్థ్యం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Thermal efficiency is the term associated with net work output divided by heat supplied. The other choices are different terms in this topic.",
      "explanationTe": "ఉష్ణ సామర్థ్యం అనేది నికర పని అవుట్పుట్/సరఫరా ఉష్ణం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Thermal efficiency"
    },
    {
      "question": "Which term correctly expresses: external-heat closed regenerative cycle?",
      "questionTe": "బాహ్య ఉష్ణంతో సంవృత పునర్జనన చక్రం అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Air-standard analysis",
        "Dual cycle",
        "Stirling engine",
        "Mean effective pressure"
      ],
      "optionsTe": [
        "వాయు-ప్రామాణిక విశ్లేషణ",
        "ద్వంద్వ చక్రం",
        "స్టిర్లింగ్ ఇంజిన్",
        "సగటు ప్రభావక పీడనం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Stirling engine is the term associated with external-heat closed regenerative cycle. The other choices are different terms in this topic.",
      "explanationTe": "స్టిర్లింగ్ ఇంజిన్ అనేది బాహ్య ఉష్ణంతో సంవృత పునర్జనన చక్రం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Stirling engine"
    },
    {
      "question": "Which statement about Cut-off ratio is correct?",
      "questionTe": "కట్-ఆఫ్ నిష్పత్తికు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "constant-volume heat addition",
        "volume at heat-addition end divided by clearance volume",
        "constant-volume and constant-pressure heat addition",
        "constant-pressure heat addition"
      ],
      "optionsTe": [
        "స్థిర ఘనపరిమాణంలో ఉష్ణం చేరడం",
        "ఉష్ణం చేరే చివరి ఘనపరిమాణం/క్లియర్‌న్స్ ఘనపరిమాణం",
        "స్థిర ఘనపరిమాణ మరియు స్థిర పీడన ఉష్ణం చేరడం",
        "స్థిర పీడనంలో ఉష్ణం చేరడం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Cut-off ratio: volume at heat-addition end divided by clearance volume",
      "explanationTe": "కట్-ఆఫ్ నిష్పత్తి: ఉష్ణం చేరే చివరి ఘనపరిమాణం/క్లియర్‌న్స్ ఘనపరిమాణం",
      "coverage": "Cut-off ratio"
    },
    {
      "question": "what is true of Air-standard analysis?",
      "questionTe": "వాయు-ప్రామాణిక విశ్లేషణకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "air treated as an ideal-gas working fluid",
        "constant-pressure heat addition",
        "constant-volume and constant-pressure heat addition",
        "constant-volume heat addition"
      ],
      "optionsTe": [
        "వాయువును ఆదర్శ వాయు పని ద్రవంగా తీసుకోవడం",
        "స్థిర పీడనంలో ఉష్ణం చేరడం",
        "స్థిర ఘనపరిమాణ మరియు స్థిర పీడన ఉష్ణం చేరడం",
        "స్థిర ఘనపరిమాణంలో ఉష్ణం చేరడం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Air-standard analysis: air treated as an ideal-gas working fluid",
      "explanationTe": "వాయు-ప్రామాణిక విశ్లేషణ: వాయువును ఆదర్శ వాయు పని ద్రవంగా తీసుకోవడం",
      "coverage": "Air-standard analysis"
    }
  ],
  "p2-u3-t0": [
    {
      "question": "Which statement about Module is correct?",
      "questionTe": "మాడ్యూల్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "imaginary rolling circle of a gear tooth",
        "pitch diameter divided by tooth count",
        "one gear on each shaft",
        "driven teeth divided by driver teeth"
      ],
      "optionsTe": [
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "ప్రతి షాఫ్టు మీద ఒక గేర్",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు"
      ],
      "correctAnswer": 1,
      "explanationEn": "Module: pitch diameter divided by tooth count",
      "explanationTe": "మాడ్యూల్: పిచ్ వ్యాసం/దంతాల సంఖ్య",
      "coverage": "Module"
    },
    {
      "question": "Which fact applies to Pitch circle?",
      "questionTe": "పిచ్ వృత్తంకు వర్తించే సత్యం ఏది?",
      "options": [
        "imaginary rolling circle of a gear tooth",
        "driven teeth divided by driver teeth",
        "one gear on each shaft",
        "pitch diameter divided by tooth count"
      ],
      "optionsTe": [
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "ప్రతి షాఫ్టు మీద ఒక గేర్",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య"
      ],
      "correctAnswer": 0,
      "explanationEn": "Pitch circle: imaginary rolling circle of a gear tooth",
      "explanationTe": "పిచ్ వృత్తం: గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
      "coverage": "Pitch circle"
    },
    {
      "question": "Which statement about Gear ratio is correct?",
      "questionTe": "గేర్ నిష్పత్తికు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "pitch diameter divided by tooth count",
        "imaginary rolling circle of a gear tooth",
        "one gear on each shaft",
        "driven teeth divided by driver teeth"
      ],
      "optionsTe": [
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "ప్రతి షాఫ్టు మీద ఒక గేర్",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు"
      ],
      "correctAnswer": 3,
      "explanationEn": "Gear ratio: driven teeth divided by driver teeth",
      "explanationTe": "గేర్ నిష్పత్తి: డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
      "coverage": "Gear ratio"
    },
    {
      "question": "what is true of Simple gear train?",
      "questionTe": "సరళ గేర్ ట్రైన్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "pitch diameter divided by tooth count",
        "imaginary rolling circle of a gear tooth",
        "one gear on each shaft",
        "driven teeth divided by driver teeth"
      ],
      "optionsTe": [
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "ప్రతి షాఫ్టు మీద ఒక గేర్",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు"
      ],
      "correctAnswer": 2,
      "explanationEn": "Simple gear train: one gear on each shaft",
      "explanationTe": "సరళ గేర్ ట్రైన్: ప్రతి షాఫ్టు మీద ఒక గేర్",
      "coverage": "Simple gear train"
    },
    {
      "question": "Which operating property applies to Compound gear train?",
      "questionTe": "సమ్మేళన గేర్ ట్రైన్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "pitch diameter divided by tooth count",
        "two gears fixed on an intermediate shaft",
        "driven teeth divided by driver teeth",
        "imaginary rolling circle of a gear tooth"
      ],
      "optionsTe": [
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "మధ్యస్థ షాఫ్టు మీద రెండు గేర్లు కలిసి",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Compound gear train: two gears fixed on an intermediate shaft",
      "explanationTe": "సమ్మేళన గేర్ ట్రైన్: మధ్యస్థ షాఫ్టు మీద రెండు గేర్లు కలిసి",
      "coverage": "Compound gear train"
    },
    {
      "question": "A 32-tooth driver meshes with a 56-tooth driven gear. Find ratio.",
      "questionTe": "32-దంతాల డ్రైవర్ గేర్‌కు 56-దంతాల డ్రైవన్ గేర్ జతచేయబడింది. నిష్పత్తి ఎంత?",
      "options": [
        "1.75:1",
        "1.56:1",
        "2.75:1",
        "0.57:1"
      ],
      "optionsTe": [
        "సమాధానం: 1.75:1",
        "సమాధానం: 1.56:1",
        "సమాధానం: 2.75:1",
        "సమాధానం: 0.57:1"
      ],
      "correctAnswer": 0,
      "explanationEn": "56/32 = 1.75. Therefore, 1.75:1 is correct.",
      "explanationTe": "56/32 = 1.75. కాబట్టి సరైన సమాధానం 1.75:1.",
      "coverage": "gear ratio"
    },
    {
      "question": "In a maintenance check, which term matches reverses direction without changing ideal ratio?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో దిశ మారుస్తుంది కానీ ఆదర్శ నిష్పత్తి మారదు లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Torque relation",
        "Pitch circle",
        "Simple gear train",
        "Idler gear"
      ],
      "optionsTe": [
        "టార్క్ సంబంధం",
        "పిచ్ వృత్తం",
        "సరళ గేర్ ట్రైన్",
        "ఇడ్లర్ గేర్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Idler gear is the term associated with reverses direction without changing ideal ratio. The other choices are different terms in this topic.",
      "explanationTe": "ఇడ్లర్ గేర్ అనేది దిశ మారుస్తుంది కానీ ఆదర్శ నిష్పత్తి మారదు అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Idler gear"
    },
    {
      "question": "Which term correctly expresses: result derived from tooth-number products and meshing directions?",
      "questionTe": "దంత గుణకారాలు మరియు మేషింగ్ దిశల ఫలితం అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Backlash",
        "Gear ratio",
        "Train value",
        "Compound gear train"
      ],
      "optionsTe": [
        "బ్యాక్‌లాష్",
        "గేర్ నిష్పత్తి",
        "ట్రైన్ విలువ",
        "సమ్మేళన గేర్ ట్రైన్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Train value is the term associated with result derived from tooth-number products and meshing directions. The other choices are different terms in this topic.",
      "explanationTe": "ట్రైన్ విలువ అనేది దంత గుణకారాలు మరియు మేషింగ్ దిశల ఫలితం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Train value"
    },
    {
      "question": "Which statement about Torque relation is correct?",
      "questionTe": "టార్క్ సంబంధంకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "pitch diameter divided by tooth count",
        "output torque is approximately input torque times speed reduction",
        "driven teeth divided by driver teeth",
        "imaginary rolling circle of a gear tooth"
      ],
      "optionsTe": [
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "అవుట్పుట్ టార్క్ ≈ ఇన్‌పుట్ టార్క్ × వేగ తగ్గింపు",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Torque relation: output torque is approximately input torque times speed reduction",
      "explanationTe": "టార్క్ సంబంధం: అవుట్పుట్ టార్క్ ≈ ఇన్‌పుట్ టార్క్ × వేగ తగ్గింపు",
      "coverage": "Torque relation"
    },
    {
      "question": "what is true of Backlash?",
      "questionTe": "బ్యాక్‌లాష్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "clearance between mating gear teeth",
        "imaginary rolling circle of a gear tooth",
        "driven teeth divided by driver teeth",
        "pitch diameter divided by tooth count"
      ],
      "optionsTe": [
        "మెలితిప్పే గేర్ దంతాల మధ్య దూరం",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య"
      ],
      "correctAnswer": 0,
      "explanationEn": "Backlash: clearance between mating gear teeth",
      "explanationTe": "బ్యాక్‌లాష్: మెలితిప్పే గేర్ దంతాల మధ్య దూరం",
      "coverage": "Backlash"
    },
    {
      "question": "Which operating property applies to Module?",
      "questionTe": "మాడ్యూల్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "imaginary rolling circle of a gear tooth",
        "driven teeth divided by driver teeth",
        "one gear on each shaft",
        "pitch diameter divided by tooth count"
      ],
      "optionsTe": [
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "ప్రతి షాఫ్టు మీద ఒక గేర్",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య"
      ],
      "correctAnswer": 3,
      "explanationEn": "Module: pitch diameter divided by tooth count",
      "explanationTe": "మాడ్యూల్: పిచ్ వ్యాసం/దంతాల సంఖ్య",
      "coverage": "Module"
    },
    {
      "question": "Choose the valid property statement for Pitch circle.",
      "questionTe": "పిచ్ వృత్తంకు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "pitch diameter divided by tooth count",
        "driven teeth divided by driver teeth",
        "imaginary rolling circle of a gear tooth",
        "one gear on each shaft"
      ],
      "optionsTe": [
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "ప్రతి షాఫ్టు మీద ఒక గేర్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Pitch circle: imaginary rolling circle of a gear tooth",
      "explanationTe": "పిచ్ వృత్తం: గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
      "coverage": "Pitch circle"
    },
    {
      "question": "Select the correct property of Gear ratio.",
      "questionTe": "గేర్ నిష్పత్తికు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "one gear on each shaft",
        "imaginary rolling circle of a gear tooth",
        "pitch diameter divided by tooth count",
        "driven teeth divided by driver teeth"
      ],
      "optionsTe": [
        "ప్రతి షాఫ్టు మీద ఒక గేర్",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు"
      ],
      "correctAnswer": 3,
      "explanationEn": "Gear ratio: driven teeth divided by driver teeth",
      "explanationTe": "గేర్ నిష్పత్తి: డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
      "coverage": "Gear ratio"
    },
    {
      "question": "Which fact applies to Simple gear train?",
      "questionTe": "సరళ గేర్ ట్రైన్కు వర్తించే సత్యం ఏది?",
      "options": [
        "one gear on each shaft",
        "imaginary rolling circle of a gear tooth",
        "driven teeth divided by driver teeth",
        "pitch diameter divided by tooth count"
      ],
      "optionsTe": [
        "ప్రతి షాఫ్టు మీద ఒక గేర్",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య"
      ],
      "correctAnswer": 0,
      "explanationEn": "Simple gear train: one gear on each shaft",
      "explanationTe": "సరళ గేర్ ట్రైన్: ప్రతి షాఫ్టు మీద ఒక గేర్",
      "coverage": "Simple gear train"
    },
    {
      "question": "In a maintenance check, which term matches two gears fixed on an intermediate shaft?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో మధ్యస్థ షాఫ్టు మీద రెండు గేర్లు కలిసి లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Idler gear",
        "Backlash",
        "Pitch circle",
        "Compound gear train"
      ],
      "optionsTe": [
        "ఇడ్లర్ గేర్",
        "బ్యాక్‌లాష్",
        "పిచ్ వృత్తం",
        "సమ్మేళన గేర్ ట్రైన్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Compound gear train is the term associated with two gears fixed on an intermediate shaft. The other choices are different terms in this topic.",
      "explanationTe": "సమ్మేళన గేర్ ట్రైన్ అనేది మధ్యస్థ షాఫ్టు మీద రెండు గేర్లు కలిసి అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Compound gear train"
    },
    {
      "question": "Which term correctly expresses: gear axis rotates around another axis with a carrier?",
      "questionTe": "కేరియర్‌తో గేర్ అక్షం మరొక అక్షం చుట్టూ తిరగడం అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Train value",
        "Module",
        "Epicyclic gear train",
        "Gear ratio"
      ],
      "optionsTe": [
        "ట్రైన్ విలువ",
        "మాడ్యూల్",
        "ఎపిసైక్లిక్ గేర్ ట్రైన్",
        "గేర్ నిష్పత్తి"
      ],
      "correctAnswer": 2,
      "explanationEn": "Epicyclic gear train is the term associated with gear axis rotates around another axis with a carrier. The other choices are different terms in this topic.",
      "explanationTe": "ఎపిసైక్లిక్ గేర్ ట్రైన్ అనేది కేరియర్‌తో గేర్ అక్షం మరొక అక్షం చుట్టూ తిరగడం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Epicyclic gear train"
    },
    {
      "question": "A 30-tooth driver meshes with a 55-tooth driven gear. Find ratio.",
      "questionTe": "30-దంతాల డ్రైవర్ గేర్‌కు 55-దంతాల డ్రైవన్ గేర్ జతచేయబడింది. నిష్పత్తి ఎంత?",
      "options": [
        "0.55:1",
        "1.83:1",
        "2.83:1",
        "1.67:1"
      ],
      "optionsTe": [
        "సమాధానం: 0.55:1",
        "సమాధానం: 1.83:1",
        "సమాధానం: 2.83:1",
        "సమాధానం: 1.67:1"
      ],
      "correctAnswer": 1,
      "explanationEn": "55/30 = 1.83. Therefore, 1.83:1 is correct.",
      "explanationTe": "55/30 = 1.83. కాబట్టి సరైన సమాధానం 1.83:1.",
      "coverage": "gear ratio"
    },
    {
      "question": "Choose the valid property statement for Train value.",
      "questionTe": "ట్రైన్ విలువకు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "result derived from tooth-number products and meshing directions",
        "imaginary rolling circle of a gear tooth",
        "driven teeth divided by driver teeth",
        "pitch diameter divided by tooth count"
      ],
      "optionsTe": [
        "దంత గుణకారాలు మరియు మేషింగ్ దిశల ఫలితం",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య"
      ],
      "correctAnswer": 0,
      "explanationEn": "Train value: result derived from tooth-number products and meshing directions",
      "explanationTe": "ట్రైన్ విలువ: దంత గుణకారాలు మరియు మేషింగ్ దిశల ఫలితం",
      "coverage": "Train value"
    },
    {
      "question": "Select the correct property of Torque relation.",
      "questionTe": "టార్క్ సంబంధంకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "driven teeth divided by driver teeth",
        "output torque is approximately input torque times speed reduction",
        "pitch diameter divided by tooth count",
        "imaginary rolling circle of a gear tooth"
      ],
      "optionsTe": [
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "అవుట్పుట్ టార్క్ ≈ ఇన్‌పుట్ టార్క్ × వేగ తగ్గింపు",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Torque relation: output torque is approximately input torque times speed reduction",
      "explanationTe": "టార్క్ సంబంధం: అవుట్పుట్ టార్క్ ≈ ఇన్‌పుట్ టార్క్ × వేగ తగ్గింపు",
      "coverage": "Torque relation"
    },
    {
      "question": "Which fact applies to Backlash?",
      "questionTe": "బ్యాక్‌లాష్కు వర్తించే సత్యం ఏది?",
      "options": [
        "pitch diameter divided by tooth count",
        "imaginary rolling circle of a gear tooth",
        "clearance between mating gear teeth",
        "driven teeth divided by driver teeth"
      ],
      "optionsTe": [
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "మెలితిప్పే గేర్ దంతాల మధ్య దూరం",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు"
      ],
      "correctAnswer": 2,
      "explanationEn": "Backlash: clearance between mating gear teeth",
      "explanationTe": "బ్యాక్‌లాష్: మెలితిప్పే గేర్ దంతాల మధ్య దూరం",
      "coverage": "Backlash"
    },
    {
      "question": "Select the correct property of Module.",
      "questionTe": "మాడ్యూల్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "one gear on each shaft",
        "driven teeth divided by driver teeth",
        "imaginary rolling circle of a gear tooth",
        "pitch diameter divided by tooth count"
      ],
      "optionsTe": [
        "ప్రతి షాఫ్టు మీద ఒక గేర్",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య"
      ],
      "correctAnswer": 3,
      "explanationEn": "Module: pitch diameter divided by tooth count",
      "explanationTe": "మాడ్యూల్: పిచ్ వ్యాసం/దంతాల సంఖ్య",
      "coverage": "Module"
    },
    {
      "question": "what is true of Pitch circle?",
      "questionTe": "పిచ్ వృత్తంకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "imaginary rolling circle of a gear tooth",
        "driven teeth divided by driver teeth",
        "one gear on each shaft",
        "pitch diameter divided by tooth count"
      ],
      "optionsTe": [
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "ప్రతి షాఫ్టు మీద ఒక గేర్",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య"
      ],
      "correctAnswer": 0,
      "explanationEn": "Pitch circle: imaginary rolling circle of a gear tooth",
      "explanationTe": "పిచ్ వృత్తం: గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
      "coverage": "Pitch circle"
    },
    {
      "question": "In a maintenance check, which term matches driven teeth divided by driver teeth?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Compound gear train",
        "Train value",
        "Backlash",
        "Gear ratio"
      ],
      "optionsTe": [
        "సమ్మేళన గేర్ ట్రైన్",
        "ట్రైన్ విలువ",
        "బ్యాక్‌లాష్",
        "గేర్ నిష్పత్తి"
      ],
      "correctAnswer": 3,
      "explanationEn": "Gear ratio is the term associated with driven teeth divided by driver teeth. The other choices are different terms in this topic.",
      "explanationTe": "గేర్ నిష్పత్తి అనేది డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Gear ratio"
    },
    {
      "question": "Which term correctly expresses: one gear on each shaft?",
      "questionTe": "ప్రతి షాఫ్టు మీద ఒక గేర్ అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Epicyclic gear train",
        "Torque relation",
        "Simple gear train",
        "Module"
      ],
      "optionsTe": [
        "ఎపిసైక్లిక్ గేర్ ట్రైన్",
        "టార్క్ సంబంధం",
        "సరళ గేర్ ట్రైన్",
        "మాడ్యూల్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Simple gear train is the term associated with one gear on each shaft. The other choices are different terms in this topic.",
      "explanationTe": "సరళ గేర్ ట్రైన్ అనేది ప్రతి షాఫ్టు మీద ఒక గేర్ అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Simple gear train"
    },
    {
      "question": "Which statement about Compound gear train is correct?",
      "questionTe": "సమ్మేళన గేర్ ట్రైన్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "pitch diameter divided by tooth count",
        "two gears fixed on an intermediate shaft",
        "driven teeth divided by driver teeth",
        "imaginary rolling circle of a gear tooth"
      ],
      "optionsTe": [
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "మధ్యస్థ షాఫ్టు మీద రెండు గేర్లు కలిసి",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Compound gear train: two gears fixed on an intermediate shaft",
      "explanationTe": "సమ్మేళన గేర్ ట్రైన్: మధ్యస్థ షాఫ్టు మీద రెండు గేర్లు కలిసి",
      "coverage": "Compound gear train"
    },
    {
      "question": "Which fact applies to Epicyclic gear train?",
      "questionTe": "ఎపిసైక్లిక్ గేర్ ట్రైన్కు వర్తించే సత్యం ఏది?",
      "options": [
        "gear axis rotates around another axis with a carrier",
        "imaginary rolling circle of a gear tooth",
        "driven teeth divided by driver teeth",
        "pitch diameter divided by tooth count"
      ],
      "optionsTe": [
        "కేరియర్‌తో గేర్ అక్షం మరొక అక్షం చుట్టూ తిరగడం",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య"
      ],
      "correctAnswer": 0,
      "explanationEn": "Epicyclic gear train: gear axis rotates around another axis with a carrier",
      "explanationTe": "ఎపిసైక్లిక్ గేర్ ట్రైన్: కేరియర్‌తో గేర్ అక్షం మరొక అక్షం చుట్టూ తిరగడం",
      "coverage": "Epicyclic gear train"
    },
    {
      "question": "Which statement about Idler gear is correct?",
      "questionTe": "ఇడ్లర్ గేర్‌కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "pitch diameter divided by tooth count",
        "imaginary rolling circle of a gear tooth",
        "driven teeth divided by driver teeth",
        "reverses direction without changing ideal ratio"
      ],
      "optionsTe": [
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "దిశ మారుస్తుంది కానీ ఆదర్శ నిష్పత్తి మారదు"
      ],
      "correctAnswer": 3,
      "explanationEn": "Idler gear: reverses direction without changing ideal ratio",
      "explanationTe": "ఇడ్లర్ గేర్: దిశ మారుస్తుంది కానీ ఆదర్శ నిష్పత్తి మారదు",
      "coverage": "Idler gear"
    },
    {
      "question": "A 28-tooth driver meshes with a 54-tooth driven gear. Find ratio.",
      "questionTe": "28-దంతాల డ్రైవర్ గేర్‌కు 54-దంతాల డ్రైవన్ గేర్ జతచేయబడింది. నిష్పత్తి ఎంత?",
      "options": [
        "0.52:1",
        "1.79:1",
        "1.93:1",
        "2.93:1"
      ],
      "optionsTe": [
        "సమాధానం: 0.52:1",
        "సమాధానం: 1.79:1",
        "సమాధానం: 1.93:1",
        "సమాధానం: 2.93:1"
      ],
      "correctAnswer": 2,
      "explanationEn": "54/28 = 1.93. Therefore, 1.93:1 is correct.",
      "explanationTe": "54/28 = 1.93. కాబట్టి సరైన సమాధానం 1.93:1.",
      "coverage": "gear ratio"
    },
    {
      "question": "Which operating property applies to Torque relation?",
      "questionTe": "టార్క్ సంబంధంకు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "pitch diameter divided by tooth count",
        "output torque is approximately input torque times speed reduction",
        "driven teeth divided by driver teeth",
        "imaginary rolling circle of a gear tooth"
      ],
      "optionsTe": [
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "అవుట్పుట్ టార్క్ ≈ ఇన్‌పుట్ టార్క్ × వేగ తగ్గింపు",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Torque relation: output torque is approximately input torque times speed reduction",
      "explanationTe": "టార్క్ సంబంధం: అవుట్పుట్ టార్క్ ≈ ఇన్‌పుట్ టార్క్ × వేగ తగ్గింపు",
      "coverage": "Torque relation"
    },
    {
      "question": "Choose the valid property statement for Backlash.",
      "questionTe": "బ్యాక్‌లాష్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "clearance between mating gear teeth",
        "imaginary rolling circle of a gear tooth",
        "driven teeth divided by driver teeth",
        "pitch diameter divided by tooth count"
      ],
      "optionsTe": [
        "మెలితిప్పే గేర్ దంతాల మధ్య దూరం",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య"
      ],
      "correctAnswer": 0,
      "explanationEn": "Backlash: clearance between mating gear teeth",
      "explanationTe": "బ్యాక్‌లాష్: మెలితిప్పే గేర్ దంతాల మధ్య దూరం",
      "coverage": "Backlash"
    },
    {
      "question": "In a maintenance check, which term matches pitch diameter divided by tooth count?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో పిచ్ వ్యాసం/దంతాల సంఖ్య లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Gear ratio",
        "Epicyclic gear train",
        "Train value",
        "Module"
      ],
      "optionsTe": [
        "గేర్ నిష్పత్తి",
        "ఎపిసైక్లిక్ గేర్ ట్రైన్",
        "ట్రైన్ విలువ",
        "మాడ్యూల్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Module is the term associated with pitch diameter divided by tooth count. The other choices are different terms in this topic.",
      "explanationTe": "మాడ్యూల్ అనేది పిచ్ వ్యాసం/దంతాల సంఖ్య అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Module"
    },
    {
      "question": "Which term correctly expresses: imaginary rolling circle of a gear tooth?",
      "questionTe": "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Simple gear train",
        "Idler gear",
        "Pitch circle",
        "Torque relation"
      ],
      "optionsTe": [
        "సరళ గేర్ ట్రైన్",
        "ఇడ్లర్ గేర్",
        "పిచ్ వృత్తం",
        "టార్క్ సంబంధం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Pitch circle is the term associated with imaginary rolling circle of a gear tooth. The other choices are different terms in this topic.",
      "explanationTe": "పిచ్ వృత్తం అనేది గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Pitch circle"
    },
    {
      "question": "What is a key characteristic of Gear ratio?",
      "questionTe": "గేర్ నిష్పత్తికు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "imaginary rolling circle of a gear tooth",
        "pitch diameter divided by tooth count",
        "driven teeth divided by driver teeth",
        "one gear on each shaft"
      ],
      "optionsTe": [
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "ప్రతి షాఫ్టు మీద ఒక గేర్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Gear ratio: driven teeth divided by driver teeth",
      "explanationTe": "గేర్ నిష్పత్తి: డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
      "coverage": "Gear ratio"
    },
    {
      "question": "Select the correct property of Simple gear train.",
      "questionTe": "సరళ గేర్ ట్రైన్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "driven teeth divided by driver teeth",
        "pitch diameter divided by tooth count",
        "one gear on each shaft",
        "imaginary rolling circle of a gear tooth"
      ],
      "optionsTe": [
        "డ్రైవన్ దంతాలు/డ్రైవర్ దంతాలు",
        "పిచ్ వ్యాసం/దంతాల సంఖ్య",
        "ప్రతి షాఫ్టు మీద ఒక గేర్",
        "గేర్ దంతం ఊహాత్మక రోలింగ్ వృత్తం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Simple gear train: one gear on each shaft",
      "explanationTe": "సరళ గేర్ ట్రైన్: ప్రతి షాఫ్టు మీద ఒక గేర్",
      "coverage": "Simple gear train"
    }
  ],
  "p2-u4-t0": [
    {
      "question": "Which statement about Solid shaft is correct?",
      "questionTe": "ఘన షాఫ్ట్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "π(dₒ⁴−dᵢ⁴)/32 is its polar moment",
        "πd⁴/32 is its polar moment",
        "θ = TL/(GJ)",
        "maximum at the surface and zero at the centre"
      ],
      "optionsTe": [
        "ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32",
        "ధ్రువ జడత్వభ్రామకం πd⁴/32",
        "θ = TL/(GJ)",
        "ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా"
      ],
      "correctAnswer": 1,
      "explanationEn": "Solid shaft: πd⁴/32 is its polar moment",
      "explanationTe": "ఘన షాఫ్ట్: ధ్రువ జడత్వభ్రామకం πd⁴/32",
      "coverage": "Solid shaft"
    },
    {
      "question": "Which fact applies to Hollow shaft?",
      "questionTe": "బోలు షాఫ్ట్కు వర్తించే సత్యం ఏది?",
      "options": [
        "π(dₒ⁴−dᵢ⁴)/32 is its polar moment",
        "maximum at the surface and zero at the centre",
        "θ = TL/(GJ)",
        "πd⁴/32 is its polar moment"
      ],
      "optionsTe": [
        "ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32",
        "ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా",
        "θ = TL/(GJ)",
        "ధ్రువ జడత్వభ్రామకం πd⁴/32"
      ],
      "correctAnswer": 0,
      "explanationEn": "Hollow shaft: π(dₒ⁴−dᵢ⁴)/32 is its polar moment",
      "explanationTe": "బోలు షాఫ్ట్: ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32",
      "coverage": "Hollow shaft"
    },
    {
      "question": "Which statement about Torsional shear is correct?",
      "questionTe": "మెలితిప్పే శీర్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "πd⁴/32 is its polar moment",
        "π(dₒ⁴−dᵢ⁴)/32 is its polar moment",
        "θ = TL/(GJ)",
        "maximum at the surface and zero at the centre"
      ],
      "optionsTe": [
        "ధ్రువ జడత్వభ్రామకం πd⁴/32",
        "ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32",
        "θ = TL/(GJ)",
        "ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా"
      ],
      "correctAnswer": 3,
      "explanationEn": "Torsional shear: maximum at the surface and zero at the centre",
      "explanationTe": "మెలితిప్పే శీర్: ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా",
      "coverage": "Torsional shear"
    },
    {
      "question": "what is true of Angle of twist?",
      "questionTe": "ట్విస్ట్ కోణంకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "πd⁴/32 is its polar moment",
        "π(dₒ⁴−dᵢ⁴)/32 is its polar moment",
        "θ = TL/(GJ)",
        "maximum at the surface and zero at the centre"
      ],
      "optionsTe": [
        "ధ్రువ జడత్వభ్రామకం πd⁴/32",
        "ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32",
        "θ = TL/(GJ)",
        "ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా"
      ],
      "correctAnswer": 2,
      "explanationEn": "Angle of twist: θ = TL/(GJ)",
      "explanationTe": "ట్విస్ట్ కోణం: θ = TL/(GJ)",
      "coverage": "Angle of twist"
    },
    {
      "question": "Which operating property applies to Bending moment?",
      "questionTe": "వంపు భ్రమకంకు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "πd⁴/32 is its polar moment",
        "normal bending stress produced by transverse loading",
        "maximum at the surface and zero at the centre",
        "π(dₒ⁴−dᵢ⁴)/32 is its polar moment"
      ],
      "optionsTe": [
        "ధ్రువ జడత్వభ్రామకం πd⁴/32",
        "అడ్డభారంతో లంబ వంపు పీడనం",
        "ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా",
        "ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32"
      ],
      "correctAnswer": 1,
      "explanationEn": "Bending moment: normal bending stress produced by transverse loading",
      "explanationTe": "వంపు భ్రమకం: అడ్డభారంతో లంబ వంపు పీడనం",
      "coverage": "Bending moment"
    },
    {
      "question": "A solid 32 mm shaft carries 120 N·m. Find maximum shear stress.",
      "questionTe": "వ్యాసం ఘన షాఫ్ట్ ·m టార్క్ ప్రసారం చేస్తుంది. గరిష్ట శీర్ ఎంత?",
      "options": [
        "18.65 MPa",
        "24.25 MPa",
        "38.65 MPa",
        "13.06 MPa"
      ],
      "optionsTe": [
        "సమాధానం: 18.65 MPa",
        "సమాధానం: 24.25 MPa",
        "సమాధానం: 38.65 MPa",
        "సమాధానం: 13.06 MPa"
      ],
      "correctAnswer": 0,
      "explanationEn": "τ = 16T/(πd³) ≈ 18.65 MPa. Therefore, 18.65 MPa is correct.",
      "explanationTe": "τ = 16T/(πd³) ≈ 18.65 MPa. కాబట్టి సరైన సమాధానం 18.65 MPa.",
      "coverage": "torsional shear"
    },
    {
      "question": "In a maintenance check, which term matches reduces shaft section and raises stress concentration?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో షాఫ్ట్ విభాగం తగ్గించి పీడన గాఢత పెంచుతుంది లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Polar moment",
        "Hollow shaft",
        "Angle of twist",
        "Keyway"
      ],
      "optionsTe": [
        "ధ్రువ జడత్వభ్రామకం",
        "బోలు షాఫ్ట్",
        "ట్విస్ట్ కోణం",
        "కీ వే"
      ],
      "correctAnswer": 3,
      "explanationEn": "Keyway is the term associated with reduces shaft section and raises stress concentration. The other choices are different terms in this topic.",
      "explanationTe": "కీ వే అనేది షాఫ్ట్ విభాగం తగ్గించి పీడన గాఢత పెంచుతుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Keyway"
    },
    {
      "question": "Which term correctly expresses: transmits torque and permits limited misalignment?",
      "questionTe": "టార్క్ ప్రసారం చేసి పరిమిత అసమరేఖను భరిస్తుంది అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Shaft deflection",
        "Torsional shear",
        "Coupling",
        "Bending moment"
      ],
      "optionsTe": [
        "షాఫ్ట్ వికృతి",
        "మెలితిప్పే శీర్",
        "కప్లింగ్",
        "వంపు భ్రమకం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Coupling is the term associated with transmits torque and permits limited misalignment. The other choices are different terms in this topic.",
      "explanationTe": "కప్లింగ్ అనేది టార్క్ ప్రసారం చేసి పరిమిత అసమరేఖను భరిస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Coupling"
    },
    {
      "question": "Which statement about Polar moment is correct?",
      "questionTe": "ధ్రువ జడత్వభ్రామకంకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "πd⁴/32 is its polar moment",
        "J in the torsion relation τ = Tr/J",
        "maximum at the surface and zero at the centre",
        "π(dₒ⁴−dᵢ⁴)/32 is its polar moment"
      ],
      "optionsTe": [
        "ధ్రువ జడత్వభ్రామకం πd⁴/32",
        "τ = Tr/Jలో J",
        "ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా",
        "ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32"
      ],
      "correctAnswer": 1,
      "explanationEn": "Polar moment: J in the torsion relation τ = Tr/J",
      "explanationTe": "ధ్రువ జడత్వభ్రామకం: τ = Tr/Jలో J",
      "coverage": "Polar moment"
    },
    {
      "question": "what is true of Shaft deflection?",
      "questionTe": "షాఫ్ట్ వికృతికు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "excessive value may misalign bearings",
        "π(dₒ⁴−dᵢ⁴)/32 is its polar moment",
        "maximum at the surface and zero at the centre",
        "πd⁴/32 is its polar moment"
      ],
      "optionsTe": [
        "అధికంగా ఉండితే బేరింగ్లు అసమరేఖ అవుతాయి",
        "ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32",
        "ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా",
        "ధ్రువ జడత్వభ్రామకం πd⁴/32"
      ],
      "correctAnswer": 0,
      "explanationEn": "Shaft deflection: excessive value may misalign bearings",
      "explanationTe": "షాఫ్ట్ వికృతి: అధికంగా ఉండితే బేరింగ్లు అసమరేఖ అవుతాయి",
      "coverage": "Shaft deflection"
    },
    {
      "question": "Which operating property applies to Solid shaft?",
      "questionTe": "ఘన షాఫ్ట్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "π(dₒ⁴−dᵢ⁴)/32 is its polar moment",
        "maximum at the surface and zero at the centre",
        "θ = TL/(GJ)",
        "πd⁴/32 is its polar moment"
      ],
      "optionsTe": [
        "ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32",
        "ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా",
        "θ = TL/(GJ)",
        "ధ్రువ జడత్వభ్రామకం πd⁴/32"
      ],
      "correctAnswer": 3,
      "explanationEn": "Solid shaft: πd⁴/32 is its polar moment",
      "explanationTe": "ఘన షాఫ్ట్: ధ్రువ జడత్వభ్రామకం πd⁴/32",
      "coverage": "Solid shaft"
    },
    {
      "question": "Choose the valid property statement for Hollow shaft.",
      "questionTe": "బోలు షాఫ్ట్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "πd⁴/32 is its polar moment",
        "maximum at the surface and zero at the centre",
        "π(dₒ⁴−dᵢ⁴)/32 is its polar moment",
        "θ = TL/(GJ)"
      ],
      "optionsTe": [
        "ధ్రువ జడత్వభ్రామకం πd⁴/32",
        "ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా",
        "ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32",
        "θ = TL/(GJ)"
      ],
      "correctAnswer": 2,
      "explanationEn": "Hollow shaft: π(dₒ⁴−dᵢ⁴)/32 is its polar moment",
      "explanationTe": "బోలు షాఫ్ట్: ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32",
      "coverage": "Hollow shaft"
    },
    {
      "question": "Select the correct property of Torsional shear.",
      "questionTe": "మెలితిప్పే శీర్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "θ = TL/(GJ)",
        "π(dₒ⁴−dᵢ⁴)/32 is its polar moment",
        "πd⁴/32 is its polar moment",
        "maximum at the surface and zero at the centre"
      ],
      "optionsTe": [
        "θ = TL/(GJ)",
        "ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32",
        "ధ్రువ జడత్వభ్రామకం πd⁴/32",
        "ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా"
      ],
      "correctAnswer": 3,
      "explanationEn": "Torsional shear: maximum at the surface and zero at the centre",
      "explanationTe": "మెలితిప్పే శీర్: ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా",
      "coverage": "Torsional shear"
    },
    {
      "question": "Which fact applies to Angle of twist?",
      "questionTe": "ట్విస్ట్ కోణంకు వర్తించే సత్యం ఏది?",
      "options": [
        "θ = TL/(GJ)",
        "π(dₒ⁴−dᵢ⁴)/32 is its polar moment",
        "maximum at the surface and zero at the centre",
        "πd⁴/32 is its polar moment"
      ],
      "optionsTe": [
        "θ = TL/(GJ)",
        "ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32",
        "ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా",
        "ధ్రువ జడత్వభ్రామకం πd⁴/32"
      ],
      "correctAnswer": 0,
      "explanationEn": "Angle of twist: θ = TL/(GJ)",
      "explanationTe": "ట్విస్ట్ కోణం: θ = TL/(GJ)",
      "coverage": "Angle of twist"
    },
    {
      "question": "In a maintenance check, which term matches normal bending stress produced by transverse loading?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో అడ్డభారంతో లంబ వంపు పీడనం లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Keyway",
        "Shaft deflection",
        "Hollow shaft",
        "Bending moment"
      ],
      "optionsTe": [
        "కీ వే",
        "షాఫ్ట్ వికృతి",
        "బోలు షాఫ్ట్",
        "వంపు భ్రమకం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Bending moment is the term associated with normal bending stress produced by transverse loading. The other choices are different terms in this topic.",
      "explanationTe": "వంపు భ్రమకం అనేది అడ్డభారంతో లంబ వంపు పీడనం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Bending moment"
    },
    {
      "question": "Which term correctly expresses: bending and torsion considered together?",
      "questionTe": "వంపు మరియు మెలితిప్పే బలం కలిపి అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Coupling",
        "Solid shaft",
        "Combined loading",
        "Torsional shear"
      ],
      "optionsTe": [
        "కప్లింగ్",
        "ఘన షాఫ్ట్",
        "మిశ్రమ భారం",
        "మెలితిప్పే శీర్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Combined loading is the term associated with bending and torsion considered together. The other choices are different terms in this topic.",
      "explanationTe": "మిశ్రమ భారం అనేది వంపు మరియు మెలితిప్పే బలం కలిపి అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Combined loading"
    },
    {
      "question": "A solid 30 mm shaft carries 100 N·m. Find maximum shear stress.",
      "questionTe": "వ్యాసం ఘన షాఫ్ట్ ·m టార్క్ ప్రసారం చేస్తుంది. గరిష్ట శీర్ ఎంత?",
      "options": [
        "13.20 MPa",
        "18.86 MPa",
        "38.86 MPa",
        "24.52 MPa"
      ],
      "optionsTe": [
        "సమాధానం: 13.20 MPa",
        "సమాధానం: 18.86 MPa",
        "సమాధానం: 38.86 MPa",
        "సమాధానం: 24.52 MPa"
      ],
      "correctAnswer": 1,
      "explanationEn": "τ = 16T/(πd³) ≈ 18.86 MPa. Therefore, 18.86 MPa is correct.",
      "explanationTe": "τ = 16T/(πd³) ≈ 18.86 MPa. కాబట్టి సరైన సమాధానం 18.86 MPa.",
      "coverage": "torsional shear"
    },
    {
      "question": "Choose the valid property statement for Coupling.",
      "questionTe": "కప్లింగ్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "transmits torque and permits limited misalignment",
        "π(dₒ⁴−dᵢ⁴)/32 is its polar moment",
        "maximum at the surface and zero at the centre",
        "πd⁴/32 is its polar moment"
      ],
      "optionsTe": [
        "టార్క్ ప్రసారం చేసి పరిమిత అసమరేఖను భరిస్తుంది",
        "ధ్రువ జడత్వభ్రామకం π(dₒ⁴−dᵢ⁴)/32",
        "ఉపరితలం వద్ద గరిష్టం, కేంద్రం వద్ద సున్నా",
        "ధ్రువ జడత్వభ్రామకం πd⁴/32"
      ],
      "correctAnswer": 0,
      "explanationEn": "Coupling: transmits torque and permits limited misalignment",
      "explanationTe": "కప్లింగ్: టార్క్ ప్రసారం చేసి పరిమిత అసమరేఖను భరిస్తుంది",
      "coverage": "Coupling"
    }
  ],
  "p2-u5-t0": [
    {
      "question": "Which statement about Limiting friction is correct?",
      "questionTe": "పరిమిత ఘర్షణకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "normal and parallel components of weight are resolved",
        "μN at impending motion",
        "thread face is perpendicular to screw axis",
        "tan φ = μ"
      ],
      "optionsTe": [
        "బరువు లంబ మరియు సమాంతర భాగాలుగా విభజిస్తుంది",
        "కదలిక ప్రారంభానికి ముందు μN",
        "థ్రెడ్ ముఖం స్క్రూ అక్షానికి లంబం",
        "tan φ = μ"
      ],
      "correctAnswer": 1,
      "explanationEn": "Limiting friction: μN at impending motion",
      "explanationTe": "పరిమిత ఘర్షణ: కదలిక ప్రారంభానికి ముందు μN",
      "coverage": "Limiting friction"
    },
    {
      "question": "Which fact applies to Inclined plane?",
      "questionTe": "వాలుతలంకు వర్తించే సత్యం ఏది?",
      "options": [
        "normal and parallel components of weight are resolved",
        "tan φ = μ",
        "thread face is perpendicular to screw axis",
        "μN at impending motion"
      ],
      "optionsTe": [
        "బరువు లంబ మరియు సమాంతర భాగాలుగా విభజిస్తుంది",
        "tan φ = μ",
        "థ్రెడ్ ముఖం స్క్రూ అక్షానికి లంబం",
        "కదలిక ప్రారంభానికి ముందు μN"
      ],
      "correctAnswer": 0,
      "explanationEn": "Inclined plane: normal and parallel components of weight are resolved",
      "explanationTe": "వాలుతలం: బరువు లంబ మరియు సమాంతర భాగాలుగా విభజిస్తుంది",
      "coverage": "Inclined plane"
    }
  ],
  "p2-u6-t0": [
    {
      "question": "Which statement about Flash point is correct?",
      "questionTe": "ఫ్లాష్ పాయింట్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "sustained combustion after ignition",
        "brief vapour flash near a test flame",
        "determines gross calorific value at constant volume",
        "heat released per unit fuel"
      ],
      "optionsTe": [
        "జ్వలనం తర్వాత నిరంతర మండడం",
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం",
        "స్థిర ఘనపరిమాణంలో స్థూల కలోరిఫిక్ విలువ",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Flash point: brief vapour flash near a test flame",
      "explanationTe": "ఫ్లాష్ పాయింట్: పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం",
      "coverage": "Flash point"
    },
    {
      "question": "Which fact applies to Fire point?",
      "questionTe": "ఫైర్ పాయింట్కు వర్తించే సత్యం ఏది?",
      "options": [
        "sustained combustion after ignition",
        "heat released per unit fuel",
        "determines gross calorific value at constant volume",
        "brief vapour flash near a test flame"
      ],
      "optionsTe": [
        "జ్వలనం తర్వాత నిరంతర మండడం",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం",
        "స్థిర ఘనపరిమాణంలో స్థూల కలోరిఫిక్ విలువ",
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Fire point: sustained combustion after ignition",
      "explanationTe": "ఫైర్ పాయింట్: జ్వలనం తర్వాత నిరంతర మండడం",
      "coverage": "Fire point"
    },
    {
      "question": "Which statement about Calorific value is correct?",
      "questionTe": "కలోరిఫిక్ విలువకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "brief vapour flash near a test flame",
        "sustained combustion after ignition",
        "determines gross calorific value at constant volume",
        "heat released per unit fuel"
      ],
      "optionsTe": [
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం",
        "జ్వలనం తర్వాత నిరంతర మండడం",
        "స్థిర ఘనపరిమాణంలో స్థూల కలోరిఫిక్ విలువ",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Calorific value: heat released per unit fuel",
      "explanationTe": "కలోరిఫిక్ విలువ: యూనిట్ ఇంధనానికి విడుదల ఉష్ణం",
      "coverage": "Calorific value"
    },
    {
      "question": "what is true of Bomb calorimeter?",
      "questionTe": "బాంబ్ కలోరిమీటర్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "brief vapour flash near a test flame",
        "sustained combustion after ignition",
        "determines gross calorific value at constant volume",
        "heat released per unit fuel"
      ],
      "optionsTe": [
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం",
        "జ్వలనం తర్వాత నిరంతర మండడం",
        "స్థిర ఘనపరిమాణంలో స్థూల కలోరిఫిక్ విలువ",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Bomb calorimeter: determines gross calorific value at constant volume",
      "explanationTe": "బాంబ్ కలోరిమీటర్: స్థిర ఘనపరిమాణంలో స్థూల కలోరిఫిక్ విలువ",
      "coverage": "Bomb calorimeter"
    },
    {
      "question": "Which operating property applies to Octane number?",
      "questionTe": "ఆక్టేన్ సంఖ్యకు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "brief vapour flash near a test flame",
        "petrol knock resistance",
        "heat released per unit fuel",
        "sustained combustion after ignition"
      ],
      "optionsTe": [
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం",
        "పెట్రోల్ నాక్ నిరోధకత",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం",
        "జ్వలనం తర్వాత నిరంతర మండడం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Octane number: petrol knock resistance",
      "explanationTe": "ఆక్టేన్ సంఖ్య: పెట్రోల్ నాక్ నిరోధకత",
      "coverage": "Octane number"
    },
    {
      "question": "A 60 g sample releases 2640 kJ. Find calorific value.",
      "questionTe": "చేస్తే కలోరిఫిక్ విలువ ఎంత?",
      "options": [
        "44 kJ/g",
        "88 kJ/g",
        "54 kJ/g",
        "22 kJ/g"
      ],
      "optionsTe": [
        "సమాధానం: 44 kJ/g",
        "సమాధానం: 88 kJ/g",
        "సమాధానం: 54 kJ/g",
        "సమాధానం: 22 kJ/g"
      ],
      "correctAnswer": 0,
      "explanationEn": "2640/60 = 44 kJ/g. Therefore, 44 kJ/g is correct.",
      "explanationTe": "2640/60 = 44 kJ/g. కాబట్టి సరైన సమాధానం 44 kJ/g.",
      "coverage": "calorific value"
    },
    {
      "question": "In a maintenance check, which term matches theoretical oxygen for complete combustion?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో సంపూర్ణ దహనానికి సిద్ధాంత ఆక్సిజన్ లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Volatility",
        "Fire point",
        "Bomb calorimeter",
        "Stoichiometric ratio"
      ],
      "optionsTe": [
        "వాయువన్యత",
        "ఫైర్ పాయింట్",
        "బాంబ్ కలోరిమీటర్",
        "స్టోయికియోమెట్రిక్ నిష్పత్తి"
      ],
      "correctAnswer": 3,
      "explanationEn": "Stoichiometric ratio is the term associated with theoretical oxygen for complete combustion. The other choices are different terms in this topic.",
      "explanationTe": "స్టోయికియోమెట్రిక్ నిష్పత్తి అనేది సంపూర్ణ దహనానికి సిద్ధాంత ఆక్సిజన్ అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Stoichiometric ratio"
    },
    {
      "question": "Which term correctly expresses: resistance to flow affecting atomisation?",
      "questionTe": "ప్రవాహ నిరోధం; సూక్ష్మకణీభవనంపై ప్రభావం అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Fuel density",
        "Calorific value",
        "Viscosity",
        "Octane number"
      ],
      "optionsTe": [
        "ఇంధన సాంద్రత",
        "కలోరిఫిక్ విలువ",
        "స్నిగ్ధత",
        "ఆక్టేన్ సంఖ్య"
      ],
      "correctAnswer": 2,
      "explanationEn": "Viscosity is the term associated with resistance to flow affecting atomisation. The other choices are different terms in this topic.",
      "explanationTe": "స్నిగ్ధత అనేది ప్రవాహ నిరోధం; సూక్ష్మకణీభవనంపై ప్రభావం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Viscosity"
    },
    {
      "question": "Which statement about Volatility is correct?",
      "questionTe": "వాయువన్యతకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "brief vapour flash near a test flame",
        "tendency to vaporise",
        "heat released per unit fuel",
        "sustained combustion after ignition"
      ],
      "optionsTe": [
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం",
        "ఆవిరిగా మారే ప్రవణత",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం",
        "జ్వలనం తర్వాత నిరంతర మండడం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Volatility: tendency to vaporise",
      "explanationTe": "వాయువన్యత: ఆవిరిగా మారే ప్రవణత",
      "coverage": "Volatility"
    },
    {
      "question": "what is true of Fuel density?",
      "questionTe": "ఇంధన సాంద్రతకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "mass per unit fuel volume",
        "sustained combustion after ignition",
        "heat released per unit fuel",
        "brief vapour flash near a test flame"
      ],
      "optionsTe": [
        "యూనిట్ ఇంధన ఘనపరిమాణం ద్రవ్యరాశి",
        "జ్వలనం తర్వాత నిరంతర మండడం",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం",
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Fuel density: mass per unit fuel volume",
      "explanationTe": "ఇంధన సాంద్రత: యూనిట్ ఇంధన ఘనపరిమాణం ద్రవ్యరాశి",
      "coverage": "Fuel density"
    },
    {
      "question": "Which operating property applies to Flash point?",
      "questionTe": "ఫ్లాష్ పాయింట్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "sustained combustion after ignition",
        "heat released per unit fuel",
        "determines gross calorific value at constant volume",
        "brief vapour flash near a test flame"
      ],
      "optionsTe": [
        "జ్వలనం తర్వాత నిరంతర మండడం",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం",
        "స్థిర ఘనపరిమాణంలో స్థూల కలోరిఫిక్ విలువ",
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Flash point: brief vapour flash near a test flame",
      "explanationTe": "ఫ్లాష్ పాయింట్: పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం",
      "coverage": "Flash point"
    },
    {
      "question": "Choose the valid property statement for Fire point.",
      "questionTe": "ఫైర్ పాయింట్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "brief vapour flash near a test flame",
        "heat released per unit fuel",
        "sustained combustion after ignition",
        "determines gross calorific value at constant volume"
      ],
      "optionsTe": [
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం",
        "జ్వలనం తర్వాత నిరంతర మండడం",
        "స్థిర ఘనపరిమాణంలో స్థూల కలోరిఫిక్ విలువ"
      ],
      "correctAnswer": 2,
      "explanationEn": "Fire point: sustained combustion after ignition",
      "explanationTe": "ఫైర్ పాయింట్: జ్వలనం తర్వాత నిరంతర మండడం",
      "coverage": "Fire point"
    },
    {
      "question": "Select the correct property of Calorific value.",
      "questionTe": "కలోరిఫిక్ విలువకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "determines gross calorific value at constant volume",
        "sustained combustion after ignition",
        "brief vapour flash near a test flame",
        "heat released per unit fuel"
      ],
      "optionsTe": [
        "స్థిర ఘనపరిమాణంలో స్థూల కలోరిఫిక్ విలువ",
        "జ్వలనం తర్వాత నిరంతర మండడం",
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Calorific value: heat released per unit fuel",
      "explanationTe": "కలోరిఫిక్ విలువ: యూనిట్ ఇంధనానికి విడుదల ఉష్ణం",
      "coverage": "Calorific value"
    },
    {
      "question": "Which fact applies to Bomb calorimeter?",
      "questionTe": "బాంబ్ కలోరిమీటర్కు వర్తించే సత్యం ఏది?",
      "options": [
        "determines gross calorific value at constant volume",
        "sustained combustion after ignition",
        "heat released per unit fuel",
        "brief vapour flash near a test flame"
      ],
      "optionsTe": [
        "స్థిర ఘనపరిమాణంలో స్థూల కలోరిఫిక్ విలువ",
        "జ్వలనం తర్వాత నిరంతర మండడం",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం",
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Bomb calorimeter: determines gross calorific value at constant volume",
      "explanationTe": "బాంబ్ కలోరిమీటర్: స్థిర ఘనపరిమాణంలో స్థూల కలోరిఫిక్ విలువ",
      "coverage": "Bomb calorimeter"
    },
    {
      "question": "In a maintenance check, which term matches petrol knock resistance?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో పెట్రోల్ నాక్ నిరోధకత లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Stoichiometric ratio",
        "Fuel density",
        "Fire point",
        "Octane number"
      ],
      "optionsTe": [
        "స్టోయికియోమెట్రిక్ నిష్పత్తి",
        "ఇంధన సాంద్రత",
        "ఫైర్ పాయింట్",
        "ఆక్టేన్ సంఖ్య"
      ],
      "correctAnswer": 3,
      "explanationEn": "Octane number is the term associated with petrol knock resistance. The other choices are different terms in this topic.",
      "explanationTe": "ఆక్టేన్ సంఖ్య అనేది పెట్రోల్ నాక్ నిరోధకత అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Octane number"
    },
    {
      "question": "Which term correctly expresses: diesel ignition quality?",
      "questionTe": "డీజిల్ జ్వలన నాణ్యత అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Viscosity",
        "Flash point",
        "Cetane number",
        "Calorific value"
      ],
      "optionsTe": [
        "స్నిగ్ధత",
        "ఫ్లాష్ పాయింట్",
        "సెటేన్ సంఖ్య",
        "కలోరిఫిక్ విలువ"
      ],
      "correctAnswer": 2,
      "explanationEn": "Cetane number is the term associated with diesel ignition quality. The other choices are different terms in this topic.",
      "explanationTe": "సెటేన్ సంఖ్య అనేది డీజిల్ జ్వలన నాణ్యత అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Cetane number"
    },
    {
      "question": "A 50 g sample releases 2200 kJ. Find calorific value.",
      "questionTe": "చేస్తే కలోరిఫిక్ విలువ ఎంత?",
      "options": [
        "22 kJ/g",
        "44 kJ/g",
        "54 kJ/g",
        "88 kJ/g"
      ],
      "optionsTe": [
        "సమాధానం: 22 kJ/g",
        "సమాధానం: 44 kJ/g",
        "సమాధానం: 54 kJ/g",
        "సమాధానం: 88 kJ/g"
      ],
      "correctAnswer": 1,
      "explanationEn": "2200/50 = 44 kJ/g. Therefore, 44 kJ/g is correct.",
      "explanationTe": "2200/50 = 44 kJ/g. కాబట్టి సరైన సమాధానం 44 kJ/g.",
      "coverage": "calorific value"
    },
    {
      "question": "Choose the valid property statement for Viscosity.",
      "questionTe": "స్నిగ్ధతకు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "resistance to flow affecting atomisation",
        "sustained combustion after ignition",
        "heat released per unit fuel",
        "brief vapour flash near a test flame"
      ],
      "optionsTe": [
        "ప్రవాహ నిరోధం; సూక్ష్మకణీభవనంపై ప్రభావం",
        "జ్వలనం తర్వాత నిరంతర మండడం",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం",
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Viscosity: resistance to flow affecting atomisation",
      "explanationTe": "స్నిగ్ధత: ప్రవాహ నిరోధం; సూక్ష్మకణీభవనంపై ప్రభావం",
      "coverage": "Viscosity"
    },
    {
      "question": "Select the correct property of Volatility.",
      "questionTe": "వాయువన్యతకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "heat released per unit fuel",
        "tendency to vaporise",
        "brief vapour flash near a test flame",
        "sustained combustion after ignition"
      ],
      "optionsTe": [
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం",
        "ఆవిరిగా మారే ప్రవణత",
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం",
        "జ్వలనం తర్వాత నిరంతర మండడం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Volatility: tendency to vaporise",
      "explanationTe": "వాయువన్యత: ఆవిరిగా మారే ప్రవణత",
      "coverage": "Volatility"
    },
    {
      "question": "Which fact applies to Fuel density?",
      "questionTe": "ఇంధన సాంద్రతకు వర్తించే సత్యం ఏది?",
      "options": [
        "brief vapour flash near a test flame",
        "sustained combustion after ignition",
        "mass per unit fuel volume",
        "heat released per unit fuel"
      ],
      "optionsTe": [
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం",
        "జ్వలనం తర్వాత నిరంతర మండడం",
        "యూనిట్ ఇంధన ఘనపరిమాణం ద్రవ్యరాశి",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Fuel density: mass per unit fuel volume",
      "explanationTe": "ఇంధన సాంద్రత: యూనిట్ ఇంధన ఘనపరిమాణం ద్రవ్యరాశి",
      "coverage": "Fuel density"
    },
    {
      "question": "Select the correct property of Flash point.",
      "questionTe": "ఫ్లాష్ పాయింట్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "determines gross calorific value at constant volume",
        "heat released per unit fuel",
        "sustained combustion after ignition",
        "brief vapour flash near a test flame"
      ],
      "optionsTe": [
        "స్థిర ఘనపరిమాణంలో స్థూల కలోరిఫిక్ విలువ",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం",
        "జ్వలనం తర్వాత నిరంతర మండడం",
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Flash point: brief vapour flash near a test flame",
      "explanationTe": "ఫ్లాష్ పాయింట్: పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం",
      "coverage": "Flash point"
    },
    {
      "question": "what is true of Fire point?",
      "questionTe": "ఫైర్ పాయింట్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "sustained combustion after ignition",
        "heat released per unit fuel",
        "determines gross calorific value at constant volume",
        "brief vapour flash near a test flame"
      ],
      "optionsTe": [
        "జ్వలనం తర్వాత నిరంతర మండడం",
        "యూనిట్ ఇంధనానికి విడుదల ఉష్ణం",
        "స్థిర ఘనపరిమాణంలో స్థూల కలోరిఫిక్ విలువ",
        "పరీక్ష జ్వాల దగ్గర క్షణిక ఆవిరి మండటం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Fire point: sustained combustion after ignition",
      "explanationTe": "ఫైర్ పాయింట్: జ్వలనం తర్వాత నిరంతర మండడం",
      "coverage": "Fire point"
    },
    {
      "question": "In a maintenance check, which term matches heat released per unit fuel?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో యూనిట్ ఇంధనానికి విడుదల ఉష్ణం లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Octane number",
        "Viscosity",
        "Fuel density",
        "Calorific value"
      ],
      "optionsTe": [
        "ఆక్టేన్ సంఖ్య",
        "స్నిగ్ధత",
        "ఇంధన సాంద్రత",
        "కలోరిఫిక్ విలువ"
      ],
      "correctAnswer": 3,
      "explanationEn": "Calorific value is the term associated with heat released per unit fuel. The other choices are different terms in this topic.",
      "explanationTe": "కలోరిఫిక్ విలువ అనేది యూనిట్ ఇంధనానికి విడుదల ఉష్ణం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Calorific value"
    }
  ],
  "p2-u7-t0": [
    {
      "question": "Which statement about Single-cylinder engine is correct?",
      "questionTe": "ఏక-సిలిండర్ ఇంజిన్‌కు సంబంధించిన అనువర్తన సందర్భం ఏ ప్రకటన సరైనది?",
      "options": [
        "several cylinders distribute firing",
        "one power cylinder",
        "interval before detectable pressure rise",
        "organises air motion before combustion"
      ],
      "optionsTe": [
        "అనేక సిలిండర్లు జ్వలనను పంచుతాయి",
        "ఒక పవర్ సిలిండర్",
        "గుర్తించదగిన పీడన పెరుగుదలకు ముందు కాలం",
        "దహనం ముందు వాయు చలనాన్ని వ్యవస్థీకరిస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Single-cylinder engine: one power cylinder",
      "explanationTe": "ఏక-సిలిండర్ ఇంజిన్: ఒక పవర్ సిలిండర్",
      "coverage": "Single-cylinder engine"
    },
    {
      "question": "Which fact applies to Multi-cylinder engine?",
      "questionTe": "బహు-సిలిండర్ ఇంజిన్‌కు వర్తించే సత్యం ఏది?",
      "options": [
        "several cylinders distribute firing",
        "organises air motion before combustion",
        "interval before detectable pressure rise",
        "one power cylinder"
      ],
      "optionsTe": [
        "అనేక సిలిండర్లు జ్వలనను పంచుతాయి",
        "దహనం ముందు వాయు చలనాన్ని వ్యవస్థీకరిస్తుంది",
        "గుర్తించదగిన పీడన పెరుగుదలకు ముందు కాలం",
        "ఒక పవర్ సిలిండర్"
      ],
      "correctAnswer": 0,
      "explanationEn": "Multi-cylinder engine: several cylinders distribute firing",
      "explanationTe": "బహు-సిలిండర్ ఇంజిన్: అనేక సిలిండర్లు జ్వలనను పంచుతాయి",
      "coverage": "Multi-cylinder engine"
    },
    {
      "question": "Which statement about Pre-whirl chamber is correct?",
      "questionTe": "ప్రి-విరిల్ చాంబర్‌కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "one power cylinder",
        "several cylinders distribute firing",
        "interval before detectable pressure rise",
        "organises air motion before combustion"
      ],
      "optionsTe": [
        "ఒక పవర్ సిలిండర్",
        "అనేక సిలిండర్లు జ్వలనను పంచుతాయి",
        "గుర్తించదగిన పీడన పెరుగుదలకు ముందు కాలం",
        "దహనం ముందు వాయు చలనాన్ని వ్యవస్థీకరిస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Pre-whirl chamber: organises air motion before combustion",
      "explanationTe": "ప్రి-విరిల్ చాంబర్: దహనం ముందు వాయు చలనాన్ని వ్యవస్థీకరిస్తుంది",
      "coverage": "Pre-whirl chamber"
    },
    {
      "question": "what is true of Ignition delay?",
      "questionTe": "జ్వలన ఆలస్యంకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "one power cylinder",
        "several cylinders distribute firing",
        "interval before detectable pressure rise",
        "organises air motion before combustion"
      ],
      "optionsTe": [
        "ఒక పవర్ సిలిండర్",
        "అనేక సిలిండర్లు జ్వలనను పంచుతాయి",
        "గుర్తించదగిన పీడన పెరుగుదలకు ముందు కాలం",
        "దహనం ముందు వాయు చలనాన్ని వ్యవస్థీకరిస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Ignition delay: interval before detectable pressure rise",
      "explanationTe": "జ్వలన ఆలస్యం: గుర్తించదగిన పీడన పెరుగుదలకు ముందు కాలం",
      "coverage": "Ignition delay"
    },
    {
      "question": "Which operating property applies to Combustion delay?",
      "questionTe": "దహన ఆలస్యంకు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "one power cylinder",
        "physical preparation plus chemical delay",
        "organises air motion before combustion",
        "several cylinders distribute firing"
      ],
      "optionsTe": [
        "ఒక పవర్ సిలిండర్",
        "భౌతిక తయారీ మరియు రసాయన ఆలస్యం",
        "దహనం ముందు వాయు చలనాన్ని వ్యవస్థీకరిస్తుంది",
        "అనేక సిలిండర్లు జ్వలనను పంచుతాయి"
      ],
      "correctAnswer": 1,
      "explanationEn": "Combustion delay: physical preparation plus chemical delay",
      "explanationTe": "దహన ఆలస్యం: భౌతిక తయారీ మరియు రసాయన ఆలస్యం",
      "coverage": "Combustion delay"
    },
    {
      "question": "Bore is 82 mm and stroke is 86 mm. Find swept volume.",
      "questionTe": "బోర్ స్ట్రోక్ . స్వీప్ ఘనపరిమాణం ఎంత?",
      "options": [
        "454.17 cm³",
        "545.00 cm³",
        "554.17 cm³",
        "363.33 cm³"
      ],
      "optionsTe": [
        "సమాధానం: 454.17 cm³",
        "సమాధానం: 545.00 cm³",
        "సమాధానం: 554.17 cm³",
        "సమాధానం: 363.33 cm³"
      ],
      "correctAnswer": 0,
      "explanationEn": "Vs = πd²l/4 ≈ 454.17 cm³. Therefore, 454.17 cm³ is correct.",
      "explanationTe": "Vs = πd²l/4 ≈ 454.17 cm³. కాబట్టి సరైన సమాధానం 454.17 cm³.",
      "coverage": "swept volume"
    },
    {
      "question": "In a maintenance check, which term matches rapid end-gas autoignition?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో అంత్య వాయువు వేగవంత స్వీయజ్వలనం లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Compression ignition",
        "Multi-cylinder engine",
        "Ignition delay",
        "Detonation"
      ],
      "optionsTe": [
        "కంప్రెషన్ ఇగ్నిషన్",
        "బహు-సిలిండర్ ఇంజిన్",
        "జ్వలన ఆలస్యం",
        "డెటొనేషన్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Detonation is the term associated with rapid end-gas autoignition. The other choices are different terms in this topic.",
      "explanationTe": "డెటొనేషన్ అనేది అంత్య వాయువు వేగవంత స్వీయజ్వలనం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Detonation"
    },
    {
      "question": "Which term correctly expresses: timed spark starts mixture combustion?",
      "questionTe": "సమయానుసార స్పార్క్ మిశ్రమ దహనాన్ని ప్రారంభిస్తుంది అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Combustion chamber",
        "Pre-whirl chamber",
        "Spark ignition",
        "Combustion delay"
      ],
      "optionsTe": [
        "దహన గది",
        "ప్రి-విరిల్ చాంబర్",
        "స్పార్క్ ఇగ్నిషన్",
        "దహన ఆలస్యం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Spark ignition is the term associated with timed spark starts mixture combustion. The other choices are different terms in this topic.",
      "explanationTe": "స్పార్క్ ఇగ్నిషన్ అనేది సమయానుసార స్పార్క్ మిశ్రమ దహనాన్ని ప్రారంభిస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Spark ignition"
    },
    {
      "question": "Which statement about Compression ignition is correct?",
      "questionTe": "కంప్రెషన్ ఇగ్నిషన్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "one power cylinder",
        "hot compressed air ignites injected fuel",
        "organises air motion before combustion",
        "several cylinders distribute firing"
      ],
      "optionsTe": [
        "ఒక పవర్ సిలిండర్",
        "వేడి కంప్రెస్డ్ వాయు ఇంజెక్ట్ ఇంధనాన్ని వెలిగిస్తుంది",
        "దహనం ముందు వాయు చలనాన్ని వ్యవస్థీకరిస్తుంది",
        "అనేక సిలిండర్లు జ్వలనను పంచుతాయి"
      ],
      "correctAnswer": 1,
      "explanationEn": "Compression ignition: hot compressed air ignites injected fuel",
      "explanationTe": "కంప్రెషన్ ఇగ్నిషన్: వేడి కంప్రెస్డ్ వాయు ఇంజెక్ట్ ఇంధనాన్ని వెలిగిస్తుంది",
      "coverage": "Compression ignition"
    },
    {
      "question": "what is true of Combustion chamber?",
      "questionTe": "దహన గదికు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "shape controls turbulence and flame travel",
        "several cylinders distribute firing",
        "organises air motion before combustion",
        "one power cylinder"
      ],
      "optionsTe": [
        "ఆకృతి తుఫాను మరియు జ్వాల ప్రయాణాన్ని నియంత్రిస్తుంది",
        "అనేక సిలిండర్లు జ్వలనను పంచుతాయి",
        "దహనం ముందు వాయు చలనాన్ని వ్యవస్థీకరిస్తుంది",
        "ఒక పవర్ సిలిండర్"
      ],
      "correctAnswer": 0,
      "explanationEn": "Combustion chamber: shape controls turbulence and flame travel",
      "explanationTe": "దహన గది: ఆకృతి తుఫాను మరియు జ్వాల ప్రయాణాన్ని నియంత్రిస్తుంది",
      "coverage": "Combustion chamber"
    },
    {
      "question": "Which operating property applies to Single-cylinder engine?",
      "questionTe": "ఏక-సిలిండర్ ఇంజిన్‌కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "several cylinders distribute firing",
        "organises air motion before combustion",
        "interval before detectable pressure rise",
        "one power cylinder"
      ],
      "optionsTe": [
        "అనేక సిలిండర్లు జ్వలనను పంచుతాయి",
        "దహనం ముందు వాయు చలనాన్ని వ్యవస్థీకరిస్తుంది",
        "గుర్తించదగిన పీడన పెరుగుదలకు ముందు కాలం",
        "ఒక పవర్ సిలిండర్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Single-cylinder engine: one power cylinder",
      "explanationTe": "ఏక-సిలిండర్ ఇంజిన్: ఒక పవర్ సిలిండర్",
      "coverage": "Single-cylinder engine"
    },
    {
      "question": "Choose the valid property statement for Multi-cylinder engine.",
      "questionTe": "బహు-సిలిండర్ ఇంజిన్‌కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "one power cylinder",
        "organises air motion before combustion",
        "several cylinders distribute firing",
        "interval before detectable pressure rise"
      ],
      "optionsTe": [
        "ఒక పవర్ సిలిండర్",
        "దహనం ముందు వాయు చలనాన్ని వ్యవస్థీకరిస్తుంది",
        "అనేక సిలిండర్లు జ్వలనను పంచుతాయి",
        "గుర్తించదగిన పీడన పెరుగుదలకు ముందు కాలం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Multi-cylinder engine: several cylinders distribute firing",
      "explanationTe": "బహు-సిలిండర్ ఇంజిన్: అనేక సిలిండర్లు జ్వలనను పంచుతాయి",
      "coverage": "Multi-cylinder engine"
    },
    {
      "question": "Select the correct property of Pre-whirl chamber.",
      "questionTe": "ప్రి-విరిల్ చాంబర్‌కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "interval before detectable pressure rise",
        "several cylinders distribute firing",
        "one power cylinder",
        "organises air motion before combustion"
      ],
      "optionsTe": [
        "గుర్తించదగిన పీడన పెరుగుదలకు ముందు కాలం",
        "అనేక సిలిండర్లు జ్వలనను పంచుతాయి",
        "ఒక పవర్ సిలిండర్",
        "దహనం ముందు వాయు చలనాన్ని వ్యవస్థీకరిస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Pre-whirl chamber: organises air motion before combustion",
      "explanationTe": "ప్రి-విరిల్ చాంబర్: దహనం ముందు వాయు చలనాన్ని వ్యవస్థీకరిస్తుంది",
      "coverage": "Pre-whirl chamber"
    },
    {
      "question": "Which fact applies to Ignition delay?",
      "questionTe": "జ్వలన ఆలస్యంకు వర్తించే సత్యం ఏది?",
      "options": [
        "interval before detectable pressure rise",
        "several cylinders distribute firing",
        "organises air motion before combustion",
        "one power cylinder"
      ],
      "optionsTe": [
        "గుర్తించదగిన పీడన పెరుగుదలకు ముందు కాలం",
        "అనేక సిలిండర్లు జ్వలనను పంచుతాయి",
        "దహనం ముందు వాయు చలనాన్ని వ్యవస్థీకరిస్తుంది",
        "ఒక పవర్ సిలిండర్"
      ],
      "correctAnswer": 0,
      "explanationEn": "Ignition delay: interval before detectable pressure rise",
      "explanationTe": "జ్వలన ఆలస్యం: గుర్తించదగిన పీడన పెరుగుదలకు ముందు కాలం",
      "coverage": "Ignition delay"
    },
    {
      "question": "In a maintenance check, which term matches physical preparation plus chemical delay?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో భౌతిక తయారీ మరియు రసాయన ఆలస్యం లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Detonation",
        "Combustion chamber",
        "Multi-cylinder engine",
        "Combustion delay"
      ],
      "optionsTe": [
        "డెటొనేషన్",
        "దహన గది",
        "బహు-సిలిండర్ ఇంజిన్",
        "దహన ఆలస్యం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Combustion delay is the term associated with physical preparation plus chemical delay. The other choices are different terms in this topic.",
      "explanationTe": "దహన ఆలస్యం అనేది భౌతిక తయారీ మరియు రసాయన ఆలస్యం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Combustion delay"
    },
    {
      "question": "Which term correctly expresses: abnormal rapid pressure oscillation?",
      "questionTe": "అసాధారణ వేగవంతమైన పీడన కంపనం అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Spark ignition",
        "Single-cylinder engine",
        "Knocking",
        "Pre-whirl chamber"
      ],
      "optionsTe": [
        "స్పార్క్ ఇగ్నిషన్",
        "ఏక-సిలిండర్ ఇంజిన్",
        "నాకింగ్",
        "ప్రి-విరిల్ చాంబర్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Knocking is the term associated with abnormal rapid pressure oscillation. The other choices are different terms in this topic.",
      "explanationTe": "నాకింగ్ అనేది అసాధారణ వేగవంతమైన పీడన కంపనం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Knocking"
    },
    {
      "question": "Bore is 80 mm and stroke is 85 mm. Find swept volume.",
      "questionTe": "బోర్ స్ట్రోక్ . స్వీప్ ఘనపరిమాణం ఎంత?",
      "options": [
        "341.81 cm³",
        "427.26 cm³",
        "527.26 cm³",
        "512.71 cm³"
      ],
      "optionsTe": [
        "సమాధానం: 341.81 cm³",
        "సమాధానం: 427.26 cm³",
        "సమాధానం: 527.26 cm³",
        "సమాధానం: 512.71 cm³"
      ],
      "correctAnswer": 1,
      "explanationEn": "Vs = πd²l/4 ≈ 427.26 cm³. Therefore, 427.26 cm³ is correct.",
      "explanationTe": "Vs = πd²l/4 ≈ 427.26 cm³. కాబట్టి సరైన సమాధానం 427.26 cm³.",
      "coverage": "swept volume"
    }
  ],
  "p2-u8-t0": [
    {
      "question": "Which statement about Firing order is correct?",
      "questionTe": "ఫైరింగ్ ఆర్డర్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "combustion-side piston face",
        "sequence of cylinder power strokes",
        "seals gas and conducts heat to wall",
        "guides piston and resists side thrust"
      ],
      "optionsTe": [
        "దహన వైపు పిస్టన్ ముఖం",
        "సిలిండర్ల పవర్ స్ట్రోక్ క్రమం",
        "వాయును ఆపి ఉష్ణాన్ని గోడకు పంపుతుంది",
        "పిస్టన్ మార్గదర్శకం మరియు సైడ్ త్రస్టు"
      ],
      "correctAnswer": 1,
      "explanationEn": "Firing order: sequence of cylinder power strokes",
      "explanationTe": "ఫైరింగ్ ఆర్డర్: సిలిండర్ల పవర్ స్ట్రోక్ క్రమం",
      "coverage": "Firing order"
    },
    {
      "question": "Which fact applies to Piston crown?",
      "questionTe": "పిస్టన్ క్రౌన్కు వర్తించే సత్యం ఏది?",
      "options": [
        "combustion-side piston face",
        "guides piston and resists side thrust",
        "seals gas and conducts heat to wall",
        "sequence of cylinder power strokes"
      ],
      "optionsTe": [
        "దహన వైపు పిస్టన్ ముఖం",
        "పిస్టన్ మార్గదర్శకం మరియు సైడ్ త్రస్టు",
        "వాయును ఆపి ఉష్ణాన్ని గోడకు పంపుతుంది",
        "సిలిండర్ల పవర్ స్ట్రోక్ క్రమం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Piston crown: combustion-side piston face",
      "explanationTe": "పిస్టన్ క్రౌన్: దహన వైపు పిస్టన్ ముఖం",
      "coverage": "Piston crown"
    },
    {
      "question": "Which statement about Piston skirt is correct?",
      "questionTe": "పిస్టన్ స్కర్ట్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "sequence of cylinder power strokes",
        "combustion-side piston face",
        "seals gas and conducts heat to wall",
        "guides piston and resists side thrust"
      ],
      "optionsTe": [
        "సిలిండర్ల పవర్ స్ట్రోక్ క్రమం",
        "దహన వైపు పిస్టన్ ముఖం",
        "వాయును ఆపి ఉష్ణాన్ని గోడకు పంపుతుంది",
        "పిస్టన్ మార్గదర్శకం మరియు సైడ్ త్రస్టు"
      ],
      "correctAnswer": 3,
      "explanationEn": "Piston skirt: guides piston and resists side thrust",
      "explanationTe": "పిస్టన్ స్కర్ట్: పిస్టన్ మార్గదర్శకం మరియు సైడ్ త్రస్టు",
      "coverage": "Piston skirt"
    },
    {
      "question": "what is true of Compression ring?",
      "questionTe": "కంప్రెషన్ రింగ్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "sequence of cylinder power strokes",
        "combustion-side piston face",
        "seals gas and conducts heat to wall",
        "guides piston and resists side thrust"
      ],
      "optionsTe": [
        "సిలిండర్ల పవర్ స్ట్రోక్ క్రమం",
        "దహన వైపు పిస్టన్ ముఖం",
        "వాయును ఆపి ఉష్ణాన్ని గోడకు పంపుతుంది",
        "పిస్టన్ మార్గదర్శకం మరియు సైడ్ త్రస్టు"
      ],
      "correctAnswer": 2,
      "explanationEn": "Compression ring: seals gas and conducts heat to wall",
      "explanationTe": "కంప్రెషన్ రింగ్: వాయును ఆపి ఉష్ణాన్ని గోడకు పంపుతుంది",
      "coverage": "Compression ring"
    },
    {
      "question": "Which operating property applies to Oil-control ring?",
      "questionTe": "ఆయిల్ కంట్రోల్ రింగ్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "sequence of cylinder power strokes",
        "meters oil and returns excess to క్రాంక్‌కేస్",
        "guides piston and resists side thrust",
        "combustion-side piston face"
      ],
      "optionsTe": [
        "సిలిండర్ల పవర్ స్ట్రోక్ క్రమం",
        "నూనెను కొలిచి అధికాన్ని క్రాంక్‌కేస్‌కు పంపుతుంది",
        "పిస్టన్ మార్గదర్శకం మరియు సైడ్ త్రస్టు",
        "దహన వైపు పిస్టన్ ముఖం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Oil-control ring: meters oil and returns excess to క్రాంక్‌కేస్",
      "explanationTe": "ఆయిల్ కంట్రోల్ రింగ్: నూనెను కొలిచి అధికాన్ని క్రాంక్‌కేస్‌కు పంపుతుంది",
      "coverage": "Oil-control ring"
    },
    {
      "question": "Choose the valid property statement for Ring end gap.",
      "questionTe": "రింగ్ ఎండ్ గ్యాప్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "permits ring expansion when hot",
        "combustion-side piston face",
        "guides piston and resists side thrust",
        "sequence of cylinder power strokes"
      ],
      "optionsTe": [
        "వేడి అయినప్పుడు విస్తరణకు చోటు",
        "దహన వైపు పిస్టన్ ముఖం",
        "పిస్టన్ మార్గదర్శకం మరియు సైడ్ త్రస్టు",
        "సిలిండర్ల పవర్ స్ట్రోక్ క్రమం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Ring end gap: permits ring expansion when hot",
      "explanationTe": "రింగ్ ఎండ్ గ్యాప్: వేడి అయినప్పుడు విస్తరణకు చోటు",
      "coverage": "Ring end gap"
    },
    {
      "question": "In a maintenance check, which term matches joins piston to connecting-rod small end?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో పిస్టన్‌ను రాడ్ చిన్న చివరితో కలుపుతుంది లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Ring groove",
        "Piston crown",
        "Compression ring",
        "Piston pin"
      ],
      "optionsTe": [
        "రింగ్ గ్రూవ్",
        "పిస్టన్ క్రౌన్",
        "కంప్రెషన్ రింగ్",
        "పిస్టన్ పిన్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Piston pin is the term associated with joins piston to connecting-rod small end. The other choices are different terms in this topic.",
      "explanationTe": "పిస్టన్ పిన్ అనేది పిస్టన్‌ను రాడ్ చిన్న చివరితో కలుపుతుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Piston pin"
    },
    {
      "question": "Which term correctly expresses: generally highest near crown?",
      "questionTe": "సాధారణంగా క్రౌన్ దగ్గర గరిష్టం అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Piston material",
        "Piston skirt",
        "Piston temperature profile",
        "Oil-control ring"
      ],
      "optionsTe": [
        "పిస్టన్ పదార్థం",
        "పిస్టన్ స్కర్ట్",
        "పిస్టన్ ఉష్ణోగ్రత ప్రొఫైల్",
        "ఆయిల్ కంట్రోల్ రింగ్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Piston temperature profile is the term associated with generally highest near crown. The other choices are different terms in this topic.",
      "explanationTe": "పిస్టన్ ఉష్ణోగ్రత ప్రొఫైల్ అనేది సాధారణంగా క్రౌన్ దగ్గర గరిష్టం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Piston temperature profile"
    },
    {
      "question": "Which statement about Ring groove is correct?",
      "questionTe": "రింగ్ గ్రూవ్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "sequence of cylinder power strokes",
        "locates and supports piston ring",
        "guides piston and resists side thrust",
        "combustion-side piston face"
      ],
      "optionsTe": [
        "సిలిండర్ల పవర్ స్ట్రోక్ క్రమం",
        "పిస్టన్ రింగ్ స్థాన మరియు ఆధారం",
        "పిస్టన్ మార్గదర్శకం మరియు సైడ్ త్రస్టు",
        "దహన వైపు పిస్టన్ ముఖం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Ring groove: locates and supports piston ring",
      "explanationTe": "రింగ్ గ్రూవ్: పిస్టన్ రింగ్ స్థాన మరియు ఆధారం",
      "coverage": "Ring groove"
    }
  ],
  "p2-u9-t0": [
    {
      "question": "Which statement about Venturi carburettor is correct?",
      "questionTe": "వెంట్యురి కార్బ్యురేటర్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "injectors meter petrol",
        "venturi pressure drop draws fuel",
        "atomises high-pressure fuel in hot air",
        "fuel sprayed upstream of inlet valve"
      ],
      "optionsTe": [
        "ఇంజెక్టర్లు పెట్రోల్ కొలుస్తాయి",
        "వెంట్యురి పీడన తగ్గుదల ఇంధనం పీలుస్తుంది",
        "వేడి గాల్లో అధిక పీడన ఇంధనం సూక్ష్మకణీభవనం",
        "ఇన్లెట్ వాల్వ్ ముందు ఇంధనం స్ప్రే"
      ],
      "correctAnswer": 1,
      "explanationEn": "Venturi carburettor: venturi pressure drop draws fuel",
      "explanationTe": "వెంట్యురి కార్బ్యురేటర్: వెంట్యురి పీడన తగ్గుదల ఇంధనం పీలుస్తుంది",
      "coverage": "Venturi carburettor"
    },
    {
      "question": "Which fact applies to Petrol injection?",
      "questionTe": "పెట్రోల్ ఇంజెక్షన్కు వర్తించే సత్యం ఏది?",
      "options": [
        "injectors meter petrol",
        "fuel sprayed upstream of inlet valve",
        "atomises high-pressure fuel in hot air",
        "venturi pressure drop draws fuel"
      ],
      "optionsTe": [
        "ఇంజెక్టర్లు పెట్రోల్ కొలుస్తాయి",
        "ఇన్లెట్ వాల్వ్ ముందు ఇంధనం స్ప్రే",
        "వేడి గాల్లో అధిక పీడన ఇంధనం సూక్ష్మకణీభవనం",
        "వెంట్యురి పీడన తగ్గుదల ఇంధనం పీలుస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Petrol injection: injectors meter petrol",
      "explanationTe": "పెట్రోల్ ఇంజెక్షన్: ఇంజెక్టర్లు పెట్రోల్ కొలుస్తాయి",
      "coverage": "Petrol injection"
    },
    {
      "question": "Which statement about Port injection is correct?",
      "questionTe": "పోర్ట్ ఇంజెక్షన్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "venturi pressure drop draws fuel",
        "injectors meter petrol",
        "atomises high-pressure fuel in hot air",
        "fuel sprayed upstream of inlet valve"
      ],
      "optionsTe": [
        "వెంట్యురి పీడన తగ్గుదల ఇంధనం పీలుస్తుంది",
        "ఇంజెక్టర్లు పెట్రోల్ కొలుస్తాయి",
        "వేడి గాల్లో అధిక పీడన ఇంధనం సూక్ష్మకణీభవనం",
        "ఇన్లెట్ వాల్వ్ ముందు ఇంధనం స్ప్రే"
      ],
      "correctAnswer": 3,
      "explanationEn": "Port injection: fuel sprayed upstream of inlet valve",
      "explanationTe": "పోర్ట్ ఇంజెక్షన్: ఇన్లెట్ వాల్వ్ ముందు ఇంధనం స్ప్రే",
      "coverage": "Port injection"
    },
    {
      "question": "what is true of Diesel injection?",
      "questionTe": "డీజిల్ ఇంజెక్షన్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "venturi pressure drop draws fuel",
        "injectors meter petrol",
        "atomises high-pressure fuel in hot air",
        "fuel sprayed upstream of inlet valve"
      ],
      "optionsTe": [
        "వెంట్యురి పీడన తగ్గుదల ఇంధనం పీలుస్తుంది",
        "ఇంజెక్టర్లు పెట్రోల్ కొలుస్తాయి",
        "వేడి గాల్లో అధిక పీడన ఇంధనం సూక్ష్మకణీభవనం",
        "ఇన్లెట్ వాల్వ్ ముందు ఇంధనం స్ప్రే"
      ],
      "correctAnswer": 2,
      "explanationEn": "Diesel injection: atomises high-pressure fuel in hot air",
      "explanationTe": "డీజిల్ ఇంజెక్షన్: వేడి గాల్లో అధిక పీడన ఇంధనం సూక్ష్మకణీభవనం",
      "coverage": "Diesel injection"
    },
    {
      "question": "Which operating property applies to Common rail?",
      "questionTe": "కామన్ రైల్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "venturi pressure drop draws fuel",
        "common high-pressure manifold feeds injectors",
        "fuel sprayed upstream of inlet valve",
        "injectors meter petrol"
      ],
      "optionsTe": [
        "వెంట్యురి పీడన తగ్గుదల ఇంధనం పీలుస్తుంది",
        "సాధారణ అధిక పీడన మానిఫోల్డ్ ఇంజెక్టర్లకు ఇంధనం",
        "ఇన్లెట్ వాల్వ్ ముందు ఇంధనం స్ప్రే",
        "ఇంజెక్టర్లు పెట్రోల్ కొలుస్తాయి"
      ],
      "correctAnswer": 1,
      "explanationEn": "Common rail: common high-pressure manifold feeds injectors",
      "explanationTe": "కామన్ రైల్: సాధారణ అధిక పీడన మానిఫోల్డ్ ఇంజెక్టర్లకు ఇంధనం",
      "coverage": "Common rail"
    },
    {
      "question": "Choose the valid property statement for Fuel injector.",
      "questionTe": "ఇంధన ఇంజెక్టర్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "controls timing, quantity and spray",
        "injectors meter petrol",
        "fuel sprayed upstream of inlet valve",
        "venturi pressure drop draws fuel"
      ],
      "optionsTe": [
        "సమయం, పరిమాణం మరియు స్ప్రే నియంత్రిస్తుంది",
        "ఇంజెక్టర్లు పెట్రోల్ కొలుస్తాయి",
        "ఇన్లెట్ వాల్వ్ ముందు ఇంధనం స్ప్రే",
        "వెంట్యురి పీడన తగ్గుదల ఇంధనం పీలుస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Fuel injector: controls timing, quantity and spray",
      "explanationTe": "ఇంధన ఇంజెక్టర్: సమయం, పరిమాణం మరియు స్ప్రే నియంత్రిస్తుంది",
      "coverage": "Fuel injector"
    },
    {
      "question": "In a maintenance check, which term matches maintains circuit flow and pressure?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో వలయంలో ప్రవాహం మరియు పీడనం నిర్వహిస్తుంది లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Fuel tank",
        "Petrol injection",
        "Diesel injection",
        "Fuel pump"
      ],
      "optionsTe": [
        "ఇంధన ట్యాంక్",
        "పెట్రోల్ ఇంజెక్షన్",
        "డీజిల్ ఇంజెక్షన్",
        "ఇంధన పంపు"
      ],
      "correctAnswer": 3,
      "explanationEn": "Fuel pump is the term associated with maintains circuit flow and pressure. The other choices are different terms in this topic.",
      "explanationTe": "ఇంధన పంపు అనేది వలయంలో ప్రవాహం మరియు పీడనం నిర్వహిస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Fuel pump"
    },
    {
      "question": "Which term correctly expresses: removes contaminants before injection?",
      "questionTe": "ఇంజెక్షన్ ముందు కల్మషాలు తొలగిస్తుంది అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Throttle",
        "Port injection",
        "Fuel filter",
        "Common rail"
      ],
      "optionsTe": [
        "థ్రోటిల్",
        "పోర్ట్ ఇంజెక్షన్",
        "ఇంధన ఫిల్టర్",
        "కామన్ రైల్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Fuel filter is the term associated with removes contaminants before injection. The other choices are different terms in this topic.",
      "explanationTe": "ఇంధన ఫిల్టర్ అనేది ఇంజెక్షన్ ముందు కల్మషాలు తొలగిస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Fuel filter"
    },
    {
      "question": "Which statement about Fuel tank is correct?",
      "questionTe": "ఇంధన ట్యాంక్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "venturi pressure drop draws fuel",
        "stores fuel and provides vent/outlet",
        "fuel sprayed upstream of inlet valve",
        "injectors meter petrol"
      ],
      "optionsTe": [
        "వెంట్యురి పీడన తగ్గుదల ఇంధనం పీలుస్తుంది",
        "ఇంధన నిల్వ, వెంటింగ్ మరియు అవుట్లెట్",
        "ఇన్లెట్ వాల్వ్ ముందు ఇంధనం స్ప్రే",
        "ఇంజెక్టర్లు పెట్రోల్ కొలుస్తాయి"
      ],
      "correctAnswer": 1,
      "explanationEn": "Fuel tank: stores fuel and provides vent/outlet",
      "explanationTe": "ఇంధన ట్యాంక్: ఇంధన నిల్వ, వెంటింగ్ మరియు అవుట్లెట్",
      "coverage": "Fuel tank"
    }
  ],
  "p2-u10-t0": [
    {
      "question": "Which statement about Primary reciprocating force is correct?",
      "questionTe": "ప్రాథమిక ప్రత్యావర్తన బలంకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "varies twice per crank revolution",
        "varies once per crank revolution",
        "affects mrω² force magnitude",
        "piston plus reciprocating rod portion"
      ],
      "optionsTe": [
        "ఒక్కో క్రాంక్ భ్రమణంలో రెండు సార్లు మారుతుంది",
        "ఒక్కో క్రాంక్ భ్రమణంలో ఒకసారి మారుతుంది",
        "mrω² బలం పరిమాణాన్ని ప్రభావితం చేస్తుంది",
        "పిస్టన్ మరియు రాడ్ ప్రత్యావర్తన భాగం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Primary reciprocating force: varies once per crank revolution",
      "explanationTe": "ప్రాథమిక ప్రత్యావర్తన బలం: ఒక్కో క్రాంక్ భ్రమణంలో ఒకసారి మారుతుంది",
      "coverage": "Primary reciprocating force"
    },
    {
      "question": "Which fact applies to Secondary reciprocating force?",
      "questionTe": "ద్వితీయ ప్రత్యావర్తన బలంకు వర్తించే సత్యం ఏది?",
      "options": [
        "varies twice per crank revolution",
        "piston plus reciprocating rod portion",
        "affects mrω² force magnitude",
        "varies once per crank revolution"
      ],
      "optionsTe": [
        "ఒక్కో క్రాంక్ భ్రమణంలో రెండు సార్లు మారుతుంది",
        "పిస్టన్ మరియు రాడ్ ప్రత్యావర్తన భాగం",
        "mrω² బలం పరిమాణాన్ని ప్రభావితం చేస్తుంది",
        "ఒక్కో క్రాంక్ భ్రమణంలో ఒకసారి మారుతుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Secondary reciprocating force: varies twice per crank revolution",
      "explanationTe": "ద్వితీయ ప్రత్యావర్తన బలం: ఒక్కో క్రాంక్ భ్రమణంలో రెండు సార్లు మారుతుంది",
      "coverage": "Secondary reciprocating force"
    },
    {
      "question": "Which statement about Reciprocating mass is correct?",
      "questionTe": "ప్రత్యావర్తన ద్రవ్యరాశికు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "varies once per crank revolution",
        "varies twice per crank revolution",
        "affects mrω² force magnitude",
        "piston plus reciprocating rod portion"
      ],
      "optionsTe": [
        "ఒక్కో క్రాంక్ భ్రమణంలో ఒకసారి మారుతుంది",
        "ఒక్కో క్రాంక్ భ్రమణంలో రెండు సార్లు మారుతుంది",
        "mrω² బలం పరిమాణాన్ని ప్రభావితం చేస్తుంది",
        "పిస్టన్ మరియు రాడ్ ప్రత్యావర్తన భాగం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Reciprocating mass: piston plus reciprocating rod portion",
      "explanationTe": "ప్రత్యావర్తన ద్రవ్యరాశి: పిస్టన్ మరియు రాడ్ ప్రత్యావర్తన భాగం",
      "coverage": "Reciprocating mass"
    },
    {
      "question": "what is true of Crank radius?",
      "questionTe": "క్రాంక్ వ్యాసార్థంకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "varies once per crank revolution",
        "varies twice per crank revolution",
        "affects mrω² force magnitude",
        "piston plus reciprocating rod portion"
      ],
      "optionsTe": [
        "ఒక్కో క్రాంక్ భ్రమణంలో ఒకసారి మారుతుంది",
        "ఒక్కో క్రాంక్ భ్రమణంలో రెండు సార్లు మారుతుంది",
        "mrω² బలం పరిమాణాన్ని ప్రభావితం చేస్తుంది",
        "పిస్టన్ మరియు రాడ్ ప్రత్యావర్తన భాగం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Crank radius: affects mrω² force magnitude",
      "explanationTe": "క్రాంక్ వ్యాసార్థం: mrω² బలం పరిమాణాన్ని ప్రభావితం చేస్తుంది",
      "coverage": "Crank radius"
    },
    {
      "question": "Which operating property applies to Angular speed?",
      "questionTe": "కోణీయ వేగంకు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "varies once per crank revolution",
        "force varies with ω²",
        "piston plus reciprocating rod portion",
        "varies twice per crank revolution"
      ],
      "optionsTe": [
        "ఒక్కో క్రాంక్ భ్రమణంలో ఒకసారి మారుతుంది",
        "బలం ω²తో మారుతుంది",
        "పిస్టన్ మరియు రాడ్ ప్రత్యావర్తన భాగం",
        "ఒక్కో క్రాంక్ భ్రమణంలో రెండు సార్లు మారుతుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Angular speed: force varies with ω²",
      "explanationTe": "కోణీయ వేగం: బలం ω²తో మారుతుంది",
      "coverage": "Angular speed"
    },
    {
      "question": "Reciprocating mass is 0.6 kg, radius 0.05 m, ω=160. Estimate mrω².",
      "questionTe": "ప్రత్యావర్తన ద్రవ్యరాశి 0., వ్యాసార్థం 0., ω=160. mrω² ఎంత?",
      "options": [
        "768.0 N",
        "998.4 N",
        "868.0 N",
        "537.6 N"
      ],
      "optionsTe": [
        "సమాధానం: 768.0 N",
        "సమాధానం: 998.4 N",
        "సమాధానం: 868.0 N",
        "సమాధానం: 537.6 N"
      ],
      "correctAnswer": 0,
      "explanationEn": "0.6×0.05×160² ≈ 768.0 N. Therefore, 768.0 N is correct.",
      "explanationTe": "0.6×0.05×160² ≈ 768.0 N. కాబట్టి సరైన సమాధానం 768.0 N.",
      "coverage": "primary inertia force"
    },
    {
      "question": "In a maintenance check, which term matches balance mass may cancel rotating unbalance?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో భ్రమణ అసమతుల్యతను ఒక భాగం తొలగిస్తుంది లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Crank angle",
        "Secondary reciprocating force",
        "Crank radius",
        "Rotating mass"
      ],
      "optionsTe": [
        "క్రాంక్ కోణం",
        "ద్వితీయ ప్రత్యావర్తన బలం",
        "క్రాంక్ వ్యాసార్థం",
        "భ్రమణ ద్రవ్యరాశి"
      ],
      "correctAnswer": 3,
      "explanationEn": "Rotating mass is the term associated with balance mass may cancel rotating unbalance. The other choices are different terms in this topic.",
      "explanationTe": "భ్రమణ ద్రవ్యరాశి అనేది భ్రమణ అసమతుల్యతను ఒక భాగం తొలగిస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Rotating mass"
    },
    {
      "question": "Which term correctly expresses: unbalance creates cyclic mounting loads?",
      "questionTe": "అసమతుల్యత చక్రీయ మౌంటింగ్ బరువులు సృష్టిస్తుంది అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Partial balancing",
        "Reciprocating mass",
        "Engine vibration",
        "Angular speed"
      ],
      "optionsTe": [
        "పాక్షిక సమతుల్యత",
        "ప్రత్యావర్తన ద్రవ్యరాశి",
        "ఇంజిన్ కంపనం",
        "కోణీయ వేగం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Engine vibration is the term associated with unbalance creates cyclic mounting loads. The other choices are different terms in this topic.",
      "explanationTe": "ఇంజిన్ కంపనం అనేది అసమతుల్యత చక్రీయ మౌంటింగ్ బరువులు సృష్టిస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Engine vibration"
    },
    {
      "question": "Which statement about Crank angle is correct?",
      "questionTe": "క్రాంక్ కోణంకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "varies once per crank revolution",
        "determines instantaneous force phase",
        "piston plus reciprocating rod portion",
        "varies twice per crank revolution"
      ],
      "optionsTe": [
        "ఒక్కో క్రాంక్ భ్రమణంలో ఒకసారి మారుతుంది",
        "తక్షణ బలం దశను నిర్ణయిస్తుంది",
        "పిస్టన్ మరియు రాడ్ ప్రత్యావర్తన భాగం",
        "ఒక్కో క్రాంక్ భ్రమణంలో రెండు సార్లు మారుతుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Crank angle: determines instantaneous force phase",
      "explanationTe": "క్రాంక్ కోణం: తక్షణ బలం దశను నిర్ణయిస్తుంది",
      "coverage": "Crank angle"
    },
    {
      "question": "what is true of Partial balancing?",
      "questionTe": "పాక్షిక సమతుల్యతకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "practical compromise for reciprocating engines",
        "varies twice per crank revolution",
        "piston plus reciprocating rod portion",
        "varies once per crank revolution"
      ],
      "optionsTe": [
        "ప్రత్యావర్తన ఇంజిన్‌లకు ప్రాక్టికల్ ఒప్పందం",
        "ఒక్కో క్రాంక్ భ్రమణంలో రెండు సార్లు మారుతుంది",
        "పిస్టన్ మరియు రాడ్ ప్రత్యావర్తన భాగం",
        "ఒక్కో క్రాంక్ భ్రమణంలో ఒకసారి మారుతుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Partial balancing: practical compromise for reciprocating engines",
      "explanationTe": "పాక్షిక సమతుల్యత: ప్రత్యావర్తన ఇంజిన్‌లకు ప్రాక్టికల్ ఒప్పందం",
      "coverage": "Partial balancing"
    }
  ],
  "p2-u11-t0": [
    {
      "question": "Which statement about Pressure lubrication is correct?",
      "questionTe": "పీడన లుబ్రికేషన్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "moving parts throw oil onto surfaces",
        "pump supplies pressurised oil to bearings",
        "removes contaminants from oil",
        "establishes lubricant flow"
      ],
      "optionsTe": [
        "కదిలే భాగాలు ఉపరితలంపై చమురు విసురుతాయి",
        "పంపు బేరింగ్లకు పీడన చమురు ఇస్తుంది",
        "చమురు కల్మషాలను తొలగిస్తుంది",
        "లుబ్రికెంట్ ప్రవాహాన్ని ఏర్పాటు చేస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Pressure lubrication: pump supplies pressurised oil to bearings",
      "explanationTe": "పీడన లుబ్రికేషన్: పంపు బేరింగ్లకు పీడన చమురు ఇస్తుంది",
      "coverage": "Pressure lubrication"
    },
    {
      "question": "Which fact applies to Splash lubrication?",
      "questionTe": "స్ప్లాష్ లుబ్రికేషన్కు వర్తించే సత్యం ఏది?",
      "options": [
        "moving parts throw oil onto surfaces",
        "establishes lubricant flow",
        "removes contaminants from oil",
        "pump supplies pressurised oil to bearings"
      ],
      "optionsTe": [
        "కదిలే భాగాలు ఉపరితలంపై చమురు విసురుతాయి",
        "లుబ్రికెంట్ ప్రవాహాన్ని ఏర్పాటు చేస్తుంది",
        "చమురు కల్మషాలను తొలగిస్తుంది",
        "పంపు బేరింగ్లకు పీడన చమురు ఇస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Splash lubrication: moving parts throw oil onto surfaces",
      "explanationTe": "స్ప్లాష్ లుబ్రికేషన్: కదిలే భాగాలు ఉపరితలంపై చమురు విసురుతాయి",
      "coverage": "Splash lubrication"
    },
    {
      "question": "Which statement about Oil pump is correct?",
      "questionTe": "ఆయిల్ పంపుకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "pump supplies pressurised oil to bearings",
        "moving parts throw oil onto surfaces",
        "removes contaminants from oil",
        "establishes lubricant flow"
      ],
      "optionsTe": [
        "పంపు బేరింగ్లకు పీడన చమురు ఇస్తుంది",
        "కదిలే భాగాలు ఉపరితలంపై చమురు విసురుతాయి",
        "చమురు కల్మషాలను తొలగిస్తుంది",
        "లుబ్రికెంట్ ప్రవాహాన్ని ఏర్పాటు చేస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Oil pump: establishes lubricant flow",
      "explanationTe": "ఆయిల్ పంపు: లుబ్రికెంట్ ప్రవాహాన్ని ఏర్పాటు చేస్తుంది",
      "coverage": "Oil pump"
    },
    {
      "question": "what is true of Oil filter?",
      "questionTe": "ఆయిల్ ఫిల్టర్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "pump supplies pressurised oil to bearings",
        "moving parts throw oil onto surfaces",
        "removes contaminants from oil",
        "establishes lubricant flow"
      ],
      "optionsTe": [
        "పంపు బేరింగ్లకు పీడన చమురు ఇస్తుంది",
        "కదిలే భాగాలు ఉపరితలంపై చమురు విసురుతాయి",
        "చమురు కల్మషాలను తొలగిస్తుంది",
        "లుబ్రికెంట్ ప్రవాహాన్ని ఏర్పాటు చేస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Oil filter: removes contaminants from oil",
      "explanationTe": "ఆయిల్ ఫిల్టర్: చమురు కల్మషాలను తొలగిస్తుంది",
      "coverage": "Oil filter"
    },
    {
      "question": "Which operating property applies to Radiator?",
      "questionTe": "రేడియేటర్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "pump supplies pressurised oil to bearings",
        "rejects coolant heat to air",
        "establishes lubricant flow",
        "moving parts throw oil onto surfaces"
      ],
      "optionsTe": [
        "పంపు బేరింగ్లకు పీడన చమురు ఇస్తుంది",
        "కూలెంట్ ఉష్ణాన్ని గాలికి వదిలిస్తుంది",
        "లుబ్రికెంట్ ప్రవాహాన్ని ఏర్పాటు చేస్తుంది",
        "కదిలే భాగాలు ఉపరితలంపై చమురు విసురుతాయి"
      ],
      "correctAnswer": 1,
      "explanationEn": "Radiator: rejects coolant heat to air",
      "explanationTe": "రేడియేటర్: కూలెంట్ ఉష్ణాన్ని గాలికి వదిలిస్తుంది",
      "coverage": "Radiator"
    },
    {
      "question": "12 kg coolant, cp=4.2 kJ/kg·K, is heated 16 K. Find heat.",
      "questionTe": "cp=4./kg·K; ఉష్ణం ఎంత?",
      "options": [
        "806.4000000000001 kJ",
        "1209.6000000000001 kJ",
        "906.4000000000001 kJ",
        "403.20000000000005 kJ"
      ],
      "optionsTe": [
        "సమాధానం: 806.4000000000001 kJ",
        "సమాధానం: 1209.6000000000001 kJ",
        "సమాధానం: 906.4000000000001 kJ",
        "సమాధానం: 403.20000000000005 kJ"
      ],
      "correctAnswer": 0,
      "explanationEn": "Q = mcΔT = 806.4000000000001 kJ. Therefore, 806.4000000000001 kJ is correct.",
      "explanationTe": "Q = mcΔT = 806.4000000000001 kJ. కాబట్టి సరైన సమాధానం 806.4000000000001 kJ.",
      "coverage": "coolant heat"
    },
    {
      "question": "In a maintenance check, which term matches circulates coolant through engine jacket?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో ఇంజిన్ జాకెట్ ద్వారా కూలెంట్ ప్రసరింపజేస్తుంది లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Lubricant function",
        "Splash lubrication",
        "Oil filter",
        "Water pump"
      ],
      "optionsTe": [
        "లుబ్రికెంట్ విధి",
        "స్ప్లాష్ లుబ్రికేషన్",
        "ఆయిల్ ఫిల్టర్",
        "వాటర్ పంపు"
      ],
      "correctAnswer": 3,
      "explanationEn": "Water pump is the term associated with circulates coolant through engine jacket. The other choices are different terms in this topic.",
      "explanationTe": "వాటర్ పంపు అనేది ఇంజిన్ జాకెట్ ద్వారా కూలెంట్ ప్రసరింపజేస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Water pump"
    },
    {
      "question": "Which term correctly expresses: assists radiator airflow?",
      "questionTe": "రేడియేటర్ గాలి ప్రవాహానికి సహాయపడుతుంది అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Oil cooler",
        "Oil pump",
        "Cooling fan",
        "Radiator"
      ],
      "optionsTe": [
        "ఆయిల్ కూలర్",
        "ఆయిల్ పంపు",
        "కూలింగ్ ఫ్యాన్",
        "రేడియేటర్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Cooling fan is the term associated with assists radiator airflow. The other choices are different terms in this topic.",
      "explanationTe": "కూలింగ్ ఫ్యాన్ అనేది రేడియేటర్ గాలి ప్రవాహానికి సహాయపడుతుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Cooling fan"
    }
  ],
  "p2-u12-t0": [
    {
      "question": "Which statement about Clash gearbox is correct?",
      "questionTe": "క్లాష్ గేర్‌బాక్స్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "friction cones equalise gear speed",
        "sliding gears engage after speed matching",
        "ratios selected hydraulically or electromechanically",
        "locks synchronised gear to hub"
      ],
      "optionsTe": [
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి",
        "హైడ్రోలిక్ లేదా ఎలెక్ట్రోమెకానికల్ నిష్పత్తి ఎంపిక",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Clash gearbox: sliding gears engage after speed matching",
      "explanationTe": "క్లాష్ గేర్‌బాక్స్: వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి",
      "coverage": "Clash gearbox"
    },
    {
      "question": "Which fact applies to Synchromesh?",
      "questionTe": "సింక్రోమెష్కు వర్తించే సత్యం ఏది?",
      "options": [
        "friction cones equalise gear speed",
        "locks synchronised gear to hub",
        "ratios selected hydraulically or electromechanically",
        "sliding gears engage after speed matching"
      ],
      "optionsTe": [
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది",
        "హైడ్రోలిక్ లేదా ఎలెక్ట్రోమెకానికల్ నిష్పత్తి ఎంపిక",
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి"
      ],
      "correctAnswer": 0,
      "explanationEn": "Synchromesh: friction cones equalise gear speed",
      "explanationTe": "సింక్రోమెష్: ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
      "coverage": "Synchromesh"
    },
    {
      "question": "Which statement about Synchromesh sleeve is correct?",
      "questionTe": "సింక్రోమెష్ స్లీవ్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "sliding gears engage after speed matching",
        "friction cones equalise gear speed",
        "ratios selected hydraulically or electromechanically",
        "locks synchronised gear to hub"
      ],
      "optionsTe": [
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి",
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
        "హైడ్రోలిక్ లేదా ఎలెక్ట్రోమెకానికల్ నిష్పత్తి ఎంపిక",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Synchromesh sleeve: locks synchronised gear to hub",
      "explanationTe": "సింక్రోమెష్ స్లీవ్: సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది",
      "coverage": "Synchromesh sleeve"
    },
    {
      "question": "what is true of Automatic transmission?",
      "questionTe": "ఆటోమేటిక్ ట్రాన్స్‌మిషన్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "sliding gears engage after speed matching",
        "friction cones equalise gear speed",
        "ratios selected hydraulically or electromechanically",
        "locks synchronised gear to hub"
      ],
      "optionsTe": [
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి",
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
        "హైడ్రోలిక్ లేదా ఎలెక్ట్రోమెకానికల్ నిష్పత్తి ఎంపిక",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Automatic transmission: ratios selected hydraulically or electromechanically",
      "explanationTe": "ఆటోమేటిక్ ట్రాన్స్‌మిషన్: హైడ్రోలిక్ లేదా ఎలెక్ట్రోమెకానికల్ నిష్పత్తి ఎంపిక",
      "coverage": "Automatic transmission"
    },
    {
      "question": "Which operating property applies to Torque converter?",
      "questionTe": "టార్క్ కన్వర్టర్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "sliding gears engage after speed matching",
        "fluid coupling transmits and may multiply torque",
        "locks synchronised gear to hub",
        "friction cones equalise gear speed"
      ],
      "optionsTe": [
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి",
        "ద్రవ సమ్మేళనం టార్క్ ప్రసారం మరియు గుణనం",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది",
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి"
      ],
      "correctAnswer": 1,
      "explanationEn": "Torque converter: fluid coupling transmits and may multiply torque",
      "explanationTe": "టార్క్ కన్వర్టర్: ద్రవ సమ్మేళనం టార్క్ ప్రసారం మరియు గుణనం",
      "coverage": "Torque converter"
    },
    {
      "question": "Input shaft 640 rpm and output shaft 110 rpm. Find ratio.",
      "questionTe": "ఇన్పుట్ . నిష్పత్తి ఎంత?",
      "options": [
        "5.82:1",
        "2.91:1",
        "6.82:1",
        "0.17:1"
      ],
      "optionsTe": [
        "సమాధానం: 5.82:1",
        "సమాధానం: 2.91:1",
        "సమాధానం: 6.82:1",
        "సమాధానం: 0.17:1"
      ],
      "correctAnswer": 0,
      "explanationEn": "640/110 = 5.82:1. Therefore, 5.82:1 is correct.",
      "explanationTe": "640/110 = 5.82:1. కాబట్టి సరైన సమాధానం 5.82:1.",
      "coverage": "speed ratio"
    },
    {
      "question": "In a maintenance check, which term matches hydraulically engages transmission members?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో హైడ్రోలిక్‌గా ట్రాన్స్‌మిషన్ సభ్యులను కలుపుతుంది లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Gear selector",
        "Synchromesh",
        "Automatic transmission",
        "Clutch pack"
      ],
      "optionsTe": [
        "గేర్ సెలెక్టర్",
        "సింక్రోమెష్",
        "ఆటోమేటిక్ ట్రాన్స్‌మిషన్",
        "క్లాచ్ ప్యాక్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Clutch pack is the term associated with hydraulically engages transmission members. The other choices are different terms in this topic.",
      "explanationTe": "క్లాచ్ ప్యాక్ అనేది హైడ్రోలిక్‌గా ట్రాన్స్‌మిషన్ సభ్యులను కలుపుతుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Clutch pack"
    },
    {
      "question": "Which term correctly expresses: output faster than input for cruising?",
      "questionTe": "క్రూయిజింగ్‌కు ఇన్‌పుట్ కంటే ఎక్కువ అవుట్పుట్ వేగం అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Shift control",
        "Synchromesh sleeve",
        "Overdrive",
        "Torque converter"
      ],
      "optionsTe": [
        "షిఫ్ట్ నియంత్రణ",
        "సింక్రోమెష్ స్లీవ్",
        "ఓవర్‌డ్రైవ్",
        "టార్క్ కన్వర్టర్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Overdrive is the term associated with output faster than input for cruising. The other choices are different terms in this topic.",
      "explanationTe": "ఓవర్‌డ్రైవ్ అనేది క్రూయిజింగ్‌కు ఇన్‌పుట్ కంటే ఎక్కువ అవుట్పుట్ వేగం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Overdrive"
    },
    {
      "question": "Which statement about Gear selector is correct?",
      "questionTe": "గేర్ సెలెక్టర్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "sliding gears engage after speed matching",
        "positions shifting mechanism",
        "locks synchronised gear to hub",
        "friction cones equalise gear speed"
      ],
      "optionsTe": [
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి",
        "షిఫ్టింగ్ మెకానిజాన్ని స్థానం చేస్తుంది",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది",
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి"
      ],
      "correctAnswer": 1,
      "explanationEn": "Gear selector: positions shifting mechanism",
      "explanationTe": "గేర్ సెలెక్టర్: షిఫ్టింగ్ మెకానిజాన్ని స్థానం చేస్తుంది",
      "coverage": "Gear selector"
    },
    {
      "question": "what is true of Shift control?",
      "questionTe": "షిఫ్ట్ నియంత్రణకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "selects ratio from speed and load",
        "friction cones equalise gear speed",
        "locks synchronised gear to hub",
        "sliding gears engage after speed matching"
      ],
      "optionsTe": [
        "వేగం మరియు బరువు ఆధారంగా నిష్పత్తి ఎంపిక",
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది",
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి"
      ],
      "correctAnswer": 0,
      "explanationEn": "Shift control: selects ratio from speed and load",
      "explanationTe": "షిఫ్ట్ నియంత్రణ: వేగం మరియు బరువు ఆధారంగా నిష్పత్తి ఎంపిక",
      "coverage": "Shift control"
    },
    {
      "question": "Which operating property applies to Clash gearbox?",
      "questionTe": "క్లాష్ గేర్‌బాక్స్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "friction cones equalise gear speed",
        "locks synchronised gear to hub",
        "ratios selected hydraulically or electromechanically",
        "sliding gears engage after speed matching"
      ],
      "optionsTe": [
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది",
        "హైడ్రోలిక్ లేదా ఎలెక్ట్రోమెకానికల్ నిష్పత్తి ఎంపిక",
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి"
      ],
      "correctAnswer": 3,
      "explanationEn": "Clash gearbox: sliding gears engage after speed matching",
      "explanationTe": "క్లాష్ గేర్‌బాక్స్: వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి",
      "coverage": "Clash gearbox"
    },
    {
      "question": "Choose the valid property statement for Synchromesh.",
      "questionTe": "సింక్రోమెష్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "sliding gears engage after speed matching",
        "locks synchronised gear to hub",
        "friction cones equalise gear speed",
        "ratios selected hydraulically or electromechanically"
      ],
      "optionsTe": [
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది",
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
        "హైడ్రోలిక్ లేదా ఎలెక్ట్రోమెకానికల్ నిష్పత్తి ఎంపిక"
      ],
      "correctAnswer": 2,
      "explanationEn": "Synchromesh: friction cones equalise gear speed",
      "explanationTe": "సింక్రోమెష్: ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
      "coverage": "Synchromesh"
    },
    {
      "question": "Select the correct property of Synchromesh sleeve.",
      "questionTe": "సింక్రోమెష్ స్లీవ్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "ratios selected hydraulically or electromechanically",
        "friction cones equalise gear speed",
        "sliding gears engage after speed matching",
        "locks synchronised gear to hub"
      ],
      "optionsTe": [
        "హైడ్రోలిక్ లేదా ఎలెక్ట్రోమెకానికల్ నిష్పత్తి ఎంపిక",
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Synchromesh sleeve: locks synchronised gear to hub",
      "explanationTe": "సింక్రోమెష్ స్లీవ్: సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది",
      "coverage": "Synchromesh sleeve"
    },
    {
      "question": "Which fact applies to Automatic transmission?",
      "questionTe": "ఆటోమేటిక్ ట్రాన్స్‌మిషన్కు వర్తించే సత్యం ఏది?",
      "options": [
        "ratios selected hydraulically or electromechanically",
        "friction cones equalise gear speed",
        "locks synchronised gear to hub",
        "sliding gears engage after speed matching"
      ],
      "optionsTe": [
        "హైడ్రోలిక్ లేదా ఎలెక్ట్రోమెకానికల్ నిష్పత్తి ఎంపిక",
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది",
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి"
      ],
      "correctAnswer": 0,
      "explanationEn": "Automatic transmission: ratios selected hydraulically or electromechanically",
      "explanationTe": "ఆటోమేటిక్ ట్రాన్స్‌మిషన్: హైడ్రోలిక్ లేదా ఎలెక్ట్రోమెకానికల్ నిష్పత్తి ఎంపిక",
      "coverage": "Automatic transmission"
    },
    {
      "question": "In a maintenance check, which term matches fluid coupling transmits and may multiply torque?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో ద్రవ సమ్మేళనం టార్క్ ప్రసారం మరియు గుణనం లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Clutch pack",
        "Shift control",
        "Synchromesh",
        "Torque converter"
      ],
      "optionsTe": [
        "క్లాచ్ ప్యాక్",
        "షిఫ్ట్ నియంత్రణ",
        "సింక్రోమెష్",
        "టార్క్ కన్వర్టర్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Torque converter is the term associated with fluid coupling transmits and may multiply torque. The other choices are different terms in this topic.",
      "explanationTe": "టార్క్ కన్వర్టర్ అనేది ద్రవ సమ్మేళనం టార్క్ ప్రసారం మరియు గుణనం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Torque converter"
    },
    {
      "question": "Which term correctly expresses: sun, ring and planet gears provide ratios?",
      "questionTe": "సన్, రింగ్ మరియు ప్లానెట్ గేర్లు నిష్పత్తులు ఇస్తాయి అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Overdrive",
        "Clash gearbox",
        "Planetary gearset",
        "Synchromesh sleeve"
      ],
      "optionsTe": [
        "ఓవర్‌డ్రైవ్",
        "క్లాష్ గేర్‌బాక్స్",
        "ప్లానెటరీ గేర్‌సెట్",
        "సింక్రోమెష్ స్లీవ్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Planetary gearset is the term associated with sun, ring and planet gears provide ratios. The other choices are different terms in this topic.",
      "explanationTe": "ప్లానెటరీ గేర్‌సెట్ అనేది సన్, రింగ్ మరియు ప్లానెట్ గేర్లు నిష్పత్తులు ఇస్తాయి అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Planetary gearset"
    },
    {
      "question": "Input shaft 600 rpm and output shaft 100 rpm. Find ratio.",
      "questionTe": "ఇన్పుట్ . నిష్పత్తి ఎంత?",
      "options": [
        "0.17:1",
        "6.00:1",
        "7.00:1",
        "3.00:1"
      ],
      "optionsTe": [
        "సమాధానం: 0.17:1",
        "సమాధానం: 6.00:1",
        "సమాధానం: 7.00:1",
        "సమాధానం: 3.00:1"
      ],
      "correctAnswer": 1,
      "explanationEn": "600/100 = 6.00:1. Therefore, 6.00:1 is correct.",
      "explanationTe": "600/100 = 6.00:1. కాబట్టి సరైన సమాధానం 6.00:1.",
      "coverage": "speed ratio"
    },
    {
      "question": "Choose the valid property statement for Overdrive.",
      "questionTe": "ఓవర్‌డ్రైవ్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "output faster than input for cruising",
        "friction cones equalise gear speed",
        "locks synchronised gear to hub",
        "sliding gears engage after speed matching"
      ],
      "optionsTe": [
        "క్రూయిజింగ్‌కు ఇన్‌పుట్ కంటే ఎక్కువ అవుట్పుట్ వేగం",
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది",
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి"
      ],
      "correctAnswer": 0,
      "explanationEn": "Overdrive: output faster than input for cruising",
      "explanationTe": "ఓవర్‌డ్రైవ్: క్రూయిజింగ్‌కు ఇన్‌పుట్ కంటే ఎక్కువ అవుట్పుట్ వేగం",
      "coverage": "Overdrive"
    },
    {
      "question": "Select the correct property of Gear selector.",
      "questionTe": "గేర్ సెలెక్టర్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "locks synchronised gear to hub",
        "positions shifting mechanism",
        "sliding gears engage after speed matching",
        "friction cones equalise gear speed"
      ],
      "optionsTe": [
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది",
        "షిఫ్టింగ్ మెకానిజాన్ని స్థానం చేస్తుంది",
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి",
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి"
      ],
      "correctAnswer": 1,
      "explanationEn": "Gear selector: positions shifting mechanism",
      "explanationTe": "గేర్ సెలెక్టర్: షిఫ్టింగ్ మెకానిజాన్ని స్థానం చేస్తుంది",
      "coverage": "Gear selector"
    },
    {
      "question": "Which fact applies to Shift control?",
      "questionTe": "షిఫ్ట్ నియంత్రణకు వర్తించే సత్యం ఏది?",
      "options": [
        "sliding gears engage after speed matching",
        "friction cones equalise gear speed",
        "selects ratio from speed and load",
        "locks synchronised gear to hub"
      ],
      "optionsTe": [
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి",
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
        "వేగం మరియు బరువు ఆధారంగా నిష్పత్తి ఎంపిక",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Shift control: selects ratio from speed and load",
      "explanationTe": "షిఫ్ట్ నియంత్రణ: వేగం మరియు బరువు ఆధారంగా నిష్పత్తి ఎంపిక",
      "coverage": "Shift control"
    },
    {
      "question": "Select the correct property of Clash gearbox.",
      "questionTe": "క్లాష్ గేర్‌బాక్స్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "ratios selected hydraulically or electromechanically",
        "locks synchronised gear to hub",
        "friction cones equalise gear speed",
        "sliding gears engage after speed matching"
      ],
      "optionsTe": [
        "హైడ్రోలిక్ లేదా ఎలెక్ట్రోమెకానికల్ నిష్పత్తి ఎంపిక",
        "సమకాలీకృత గేరును హబ్‌కు లాక్ చేస్తుంది",
        "ఘర్షణ కోన్లు గేర్ వేగాన్ని సమం చేస్తాయి",
        "వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి"
      ],
      "correctAnswer": 3,
      "explanationEn": "Clash gearbox: sliding gears engage after speed matching",
      "explanationTe": "క్లాష్ గేర్‌బాక్స్: వేగాలు సమానమైన తర్వాత స్లైడింగ్ గేర్లు కలుస్తాయి",
      "coverage": "Clash gearbox"
    }
  ],
  "p2-u13-t0": [
    {
      "question": "Which statement about Propeller shaft is correct?",
      "questionTe": "ప్రొపెల్లర్ షాఫ్ట్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "allows angular motion between shafts",
        "transmits torque to the axle",
        "allows wheel-speed difference in a turn",
        "allows axial length change"
      ],
      "optionsTe": [
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
        "వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Propeller shaft: transmits torque to the axle",
      "explanationTe": "ప్రొపెల్లర్ షాఫ్ట్: అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
      "coverage": "Propeller shaft"
    },
    {
      "question": "Which fact applies to Universal joint?",
      "questionTe": "యూనివర్సల్ జాయింట్కు వర్తించే సత్యం ఏది?",
      "options": [
        "allows angular motion between shafts",
        "allows axial length change",
        "allows wheel-speed difference in a turn",
        "transmits torque to the axle"
      ],
      "optionsTe": [
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది",
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Universal joint: allows angular motion between shafts",
      "explanationTe": "యూనివర్సల్ జాయింట్: షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
      "coverage": "Universal joint"
    },
    {
      "question": "Which statement about Slip joint is correct?",
      "questionTe": "స్లిప్ జాయింట్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "transmits torque to the axle",
        "allows angular motion between shafts",
        "allows wheel-speed difference in a turn",
        "allows axial length change"
      ],
      "optionsTe": [
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Slip joint: allows axial length change",
      "explanationTe": "స్లిప్ జాయింట్: అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
      "coverage": "Slip joint"
    },
    {
      "question": "what is true of Differential?",
      "questionTe": "డిఫరెన్షియల్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "transmits torque to the axle",
        "allows angular motion between shafts",
        "allows wheel-speed difference in a turn",
        "allows axial length change"
      ],
      "optionsTe": [
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Differential: allows wheel-speed difference in a turn",
      "explanationTe": "డిఫరెన్షియల్: వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది",
      "coverage": "Differential"
    },
    {
      "question": "Which operating property applies to Differential carrier?",
      "questionTe": "డిఫరెన్షియల్ క్యారియర్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "transmits torque to the axle",
        "houses and supports differential gears",
        "allows axial length change",
        "allows angular motion between shafts"
      ],
      "optionsTe": [
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
        "డిఫరెన్షియల్ గేర్లను కలిగి ఆధారం ఇస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Differential carrier: houses and supports differential gears",
      "explanationTe": "డిఫరెన్షియల్ క్యారియర్: డిఫరెన్షియల్ గేర్లను కలిగి ఆధారం ఇస్తుంది",
      "coverage": "Differential carrier"
    },
    {
      "question": "Choose the valid property statement for Side gear.",
      "questionTe": "సైడ్ గేర్‌కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "connects differential to axle shaft",
        "allows angular motion between shafts",
        "allows axial length change",
        "transmits torque to the axle"
      ],
      "optionsTe": [
        "డిఫరెన్షియల్‌ను అక్ష షాఫ్ట్‌కు కలుపుతుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Side gear: connects differential to axle shaft",
      "explanationTe": "సైడ్ గేర్: డిఫరెన్షియల్‌ను అక్ష షాఫ్ట్‌కు కలుపుతుంది",
      "coverage": "Side gear"
    },
    {
      "question": "In a maintenance check, which term matches axle shaft mainly carries torque, not wheel load?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో అక్ష షాఫ్ట్ ప్రధానంగా టార్క్, చక్ర బరువు కాదు లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Torque split",
        "Universal joint",
        "Differential",
        "Floating axle"
      ],
      "optionsTe": [
        "టార్క్ విభజన",
        "యూనివర్సల్ జాయింట్",
        "డిఫరెన్షియల్",
        "ఫ్లోటింగ్ అక్షం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Floating axle is the term associated with axle shaft mainly carries torque, not wheel load. The other choices are different terms in this topic.",
      "explanationTe": "ఫ్లోటింగ్ అక్షం అనేది అక్ష షాఫ్ట్ ప్రధానంగా టార్క్, చక్ర బరువు కాదు అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Floating axle"
    },
    {
      "question": "Which term correctly expresses: transmits torque to a driven wheel?",
      "questionTe": "డ్రైవెన్ చక్రానికి టార్క్ ప్రసారం అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Driveline balance",
        "Slip joint",
        "Half shaft",
        "Differential carrier"
      ],
      "optionsTe": [
        "డ్రైవ్లైన్ సమతుల్యం",
        "స్లిప్ జాయింట్",
        "హాఫ్ షాఫ్ట్",
        "డిఫరెన్షియల్ క్యారియర్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Half shaft is the term associated with transmits torque to a driven wheel. The other choices are different terms in this topic.",
      "explanationTe": "హాఫ్ షాఫ్ట్ అనేది డ్రైవెన్ చక్రానికి టార్క్ ప్రసారం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Half shaft"
    },
    {
      "question": "Which statement about Torque split is correct?",
      "questionTe": "టార్క్ విభజనకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "transmits torque to the axle",
        "open differential divides torque and permits speed difference",
        "allows axial length change",
        "allows angular motion between shafts"
      ],
      "optionsTe": [
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
        "ఓపెన్ డిఫరెన్షియల్ టార్క్ పంచి వేగ భేదం అనుమతిస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Torque split: open differential divides torque and permits speed difference",
      "explanationTe": "టార్క్ విభజన: ఓపెన్ డిఫరెన్షియల్ టార్క్ పంచి వేగ భేదం అనుమతిస్తుంది",
      "coverage": "Torque split"
    },
    {
      "question": "what is true of Driveline balance?",
      "questionTe": "డ్రైవ్లైన్ సమతుల్యంకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "correct angles minimise vibration",
        "allows angular motion between shafts",
        "allows axial length change",
        "transmits torque to the axle"
      ],
      "optionsTe": [
        "సరైన కోణాలు కంపనం తగ్గిస్తాయి",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Driveline balance: correct angles minimise vibration",
      "explanationTe": "డ్రైవ్లైన్ సమతుల్యం: సరైన కోణాలు కంపనం తగ్గిస్తాయి",
      "coverage": "Driveline balance"
    },
    {
      "question": "Which operating property applies to Propeller shaft?",
      "questionTe": "ప్రొపెల్లర్ షాఫ్ట్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "allows angular motion between shafts",
        "allows axial length change",
        "allows wheel-speed difference in a turn",
        "transmits torque to the axle"
      ],
      "optionsTe": [
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది",
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Propeller shaft: transmits torque to the axle",
      "explanationTe": "ప్రొపెల్లర్ షాఫ్ట్: అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
      "coverage": "Propeller shaft"
    },
    {
      "question": "Choose the valid property statement for Universal joint.",
      "questionTe": "యూనివర్సల్ జాయింట్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "transmits torque to the axle",
        "allows axial length change",
        "allows angular motion between shafts",
        "allows wheel-speed difference in a turn"
      ],
      "optionsTe": [
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Universal joint: allows angular motion between shafts",
      "explanationTe": "యూనివర్సల్ జాయింట్: షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
      "coverage": "Universal joint"
    },
    {
      "question": "Select the correct property of Slip joint.",
      "questionTe": "స్లిప్ జాయింట్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "allows wheel-speed difference in a turn",
        "allows angular motion between shafts",
        "transmits torque to the axle",
        "allows axial length change"
      ],
      "optionsTe": [
        "వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Slip joint: allows axial length change",
      "explanationTe": "స్లిప్ జాయింట్: అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
      "coverage": "Slip joint"
    },
    {
      "question": "Which fact applies to Differential?",
      "questionTe": "డిఫరెన్షియల్కు వర్తించే సత్యం ఏది?",
      "options": [
        "allows wheel-speed difference in a turn",
        "allows angular motion between shafts",
        "allows axial length change",
        "transmits torque to the axle"
      ],
      "optionsTe": [
        "వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Differential: allows wheel-speed difference in a turn",
      "explanationTe": "డిఫరెన్షియల్: వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది",
      "coverage": "Differential"
    },
    {
      "question": "In a maintenance check, which term matches houses and supports differential gears?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో డిఫరెన్షియల్ గేర్లను కలిగి ఆధారం ఇస్తుంది లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Floating axle",
        "Driveline balance",
        "Universal joint",
        "Differential carrier"
      ],
      "optionsTe": [
        "ఫ్లోటింగ్ అక్షం",
        "డ్రైవ్లైన్ సమతుల్యం",
        "యూనివర్సల్ జాయింట్",
        "డిఫరెన్షియల్ క్యారియర్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Differential carrier is the term associated with houses and supports differential gears. The other choices are different terms in this topic.",
      "explanationTe": "డిఫరెన్షియల్ క్యారియర్ అనేది డిఫరెన్షియల్ గేర్లను కలిగి ఆధారం ఇస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Differential carrier"
    },
    {
      "question": "Which term correctly expresses: connects differential to axle shaft?",
      "questionTe": "డిఫరెన్షియల్‌ను అక్ష షాఫ్ట్‌కు కలుపుతుంది అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Half shaft",
        "Propeller shaft",
        "Side gear",
        "Slip joint"
      ],
      "optionsTe": [
        "హాఫ్ షాఫ్ట్",
        "ప్రొపెల్లర్ షాఫ్ట్",
        "సైడ్ గేర్",
        "స్లిప్ జాయింట్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Side gear is the term associated with connects differential to axle shaft. The other choices are different terms in this topic.",
      "explanationTe": "సైడ్ గేర్ అనేది డిఫరెన్షియల్‌ను అక్ష షాఫ్ట్‌కు కలుపుతుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Side gear"
    },
    {
      "question": "Which operating property applies to Floating axle?",
      "questionTe": "ఫ్లోటింగ్ అక్షంకు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "transmits torque to the axle",
        "axle shaft mainly carries torque, not wheel load",
        "allows axial length change",
        "allows angular motion between shafts"
      ],
      "optionsTe": [
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
        "అక్ష షాఫ్ట్ ప్రధానంగా టార్క్, చక్ర బరువు కాదు",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Floating axle: axle shaft mainly carries torque, not wheel load",
      "explanationTe": "ఫ్లోటింగ్ అక్షం: అక్ష షాఫ్ట్ ప్రధానంగా టార్క్, చక్ర బరువు కాదు",
      "coverage": "Floating axle"
    },
    {
      "question": "Choose the valid property statement for Half shaft.",
      "questionTe": "హాఫ్ షాఫ్ట్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "transmits torque to a driven wheel",
        "allows angular motion between shafts",
        "allows axial length change",
        "transmits torque to the axle"
      ],
      "optionsTe": [
        "డ్రైవెన్ చక్రానికి టార్క్ ప్రసారం",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Half shaft: transmits torque to a driven wheel",
      "explanationTe": "హాఫ్ షాఫ్ట్: డ్రైవెన్ చక్రానికి టార్క్ ప్రసారం",
      "coverage": "Half shaft"
    },
    {
      "question": "Select the correct property of Torque split.",
      "questionTe": "టార్క్ విభజనకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "allows axial length change",
        "open differential divides torque and permits speed difference",
        "transmits torque to the axle",
        "allows angular motion between shafts"
      ],
      "optionsTe": [
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "ఓపెన్ డిఫరెన్షియల్ టార్క్ పంచి వేగ భేదం అనుమతిస్తుంది",
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Torque split: open differential divides torque and permits speed difference",
      "explanationTe": "టార్క్ విభజన: ఓపెన్ డిఫరెన్షియల్ టార్క్ పంచి వేగ భేదం అనుమతిస్తుంది",
      "coverage": "Torque split"
    },
    {
      "question": "Which fact applies to Driveline balance?",
      "questionTe": "డ్రైవ్లైన్ సమతుల్యంకు వర్తించే సత్యం ఏది?",
      "options": [
        "transmits torque to the axle",
        "allows angular motion between shafts",
        "correct angles minimise vibration",
        "allows axial length change"
      ],
      "optionsTe": [
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "సరైన కోణాలు కంపనం తగ్గిస్తాయి",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Driveline balance: correct angles minimise vibration",
      "explanationTe": "డ్రైవ్లైన్ సమతుల్యం: సరైన కోణాలు కంపనం తగ్గిస్తాయి",
      "coverage": "Driveline balance"
    },
    {
      "question": "Select the correct property of Propeller shaft.",
      "questionTe": "ప్రొపెల్లర్ షాఫ్ట్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "allows wheel-speed difference in a turn",
        "allows axial length change",
        "allows angular motion between shafts",
        "transmits torque to the axle"
      ],
      "optionsTe": [
        "వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Propeller shaft: transmits torque to the axle",
      "explanationTe": "ప్రొపెల్లర్ షాఫ్ట్: అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
      "coverage": "Propeller shaft"
    },
    {
      "question": "what is true of Universal joint?",
      "questionTe": "యూనివర్సల్ జాయింట్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "allows angular motion between shafts",
        "allows axial length change",
        "allows wheel-speed difference in a turn",
        "transmits torque to the axle"
      ],
      "optionsTe": [
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది",
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Universal joint: allows angular motion between shafts",
      "explanationTe": "యూనివర్సల్ జాయింట్: షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
      "coverage": "Universal joint"
    },
    {
      "question": "In a maintenance check, which term matches allows axial length change?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో అక్షీయ పొడవు మార్పును అనుమతిస్తుంది లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Differential carrier",
        "Half shaft",
        "Driveline balance",
        "Slip joint"
      ],
      "optionsTe": [
        "డిఫరెన్షియల్ క్యారియర్",
        "హాఫ్ షాఫ్ట్",
        "డ్రైవ్లైన్ సమతుల్యం",
        "స్లిప్ జాయింట్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Slip joint is the term associated with allows axial length change. The other choices are different terms in this topic.",
      "explanationTe": "స్లిప్ జాయింట్ అనేది అక్షీయ పొడవు మార్పును అనుమతిస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Slip joint"
    },
    {
      "question": "Which term correctly expresses: allows wheel-speed difference in a turn?",
      "questionTe": "వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Side gear",
        "Torque split",
        "Differential",
        "Propeller shaft"
      ],
      "optionsTe": [
        "సైడ్ గేర్",
        "టార్క్ విభజన",
        "డిఫరెన్షియల్",
        "ప్రొపెల్లర్ షాఫ్ట్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Differential is the term associated with allows wheel-speed difference in a turn. The other choices are different terms in this topic.",
      "explanationTe": "డిఫరెన్షియల్ అనేది వంపులో చక్ర వేగ భేదం అనుమతిస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Differential"
    },
    {
      "question": "Which statement about Differential carrier is correct?",
      "questionTe": "డిఫరెన్షియల్ క్యారియర్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "transmits torque to the axle",
        "houses and supports differential gears",
        "allows axial length change",
        "allows angular motion between shafts"
      ],
      "optionsTe": [
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది",
        "డిఫరెన్షియల్ గేర్లను కలిగి ఆధారం ఇస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Differential carrier: houses and supports differential gears",
      "explanationTe": "డిఫరెన్షియల్ క్యారియర్: డిఫరెన్షియల్ గేర్లను కలిగి ఆధారం ఇస్తుంది",
      "coverage": "Differential carrier"
    },
    {
      "question": "Which fact applies to Side gear?",
      "questionTe": "సైడ్ గేర్‌కు వర్తించే సత్యం ఏది?",
      "options": [
        "connects differential to axle shaft",
        "allows angular motion between shafts",
        "allows axial length change",
        "transmits torque to the axle"
      ],
      "optionsTe": [
        "డిఫరెన్షియల్‌ను అక్ష షాఫ్ట్‌కు కలుపుతుంది",
        "షాఫ్ట్ల మధ్య కోణీయ చలనం అనుమతిస్తుంది",
        "అక్షీయ పొడవు మార్పును అనుమతిస్తుంది",
        "అక్షానికి టార్క్ ప్రసారం చేస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Side gear: connects differential to axle shaft",
      "explanationTe": "సైడ్ గేర్: డిఫరెన్షియల్‌ను అక్ష షాఫ్ట్‌కు కలుపుతుంది",
      "coverage": "Side gear"
    }
  ],
  "p2-u14-t0": [
    {
      "question": "Which statement about Single-plate clutch is correct?",
      "questionTe": "సింగిల్-ప్లేట్ క్లచ్‌కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "several discs increase torque capacity",
        "one driven friction disc",
        "provides friction and wears in use",
        "applies axial clamp force"
      ],
      "optionsTe": [
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్",
        "ఘర్షణ ఇస్తుంది మరియు వాడుకలో తరుగుతుంది",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Single-plate clutch: one driven friction disc",
      "explanationTe": "సింగిల్-ప్లేట్ క్లచ్: ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్",
      "coverage": "Single-plate clutch"
    },
    {
      "question": "Which fact applies to Multi-plate clutch?",
      "questionTe": "మల్టీ-ప్లేట్ క్లచ్‌కు వర్తించే సత్యం ఏది?",
      "options": [
        "several discs increase torque capacity",
        "applies axial clamp force",
        "provides friction and wears in use",
        "one driven friction disc"
      ],
      "optionsTe": [
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది",
        "ఘర్షణ ఇస్తుంది మరియు వాడుకలో తరుగుతుంది",
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్"
      ],
      "correctAnswer": 0,
      "explanationEn": "Multi-plate clutch: several discs increase torque capacity",
      "explanationTe": "మల్టీ-ప్లేట్ క్లచ్: అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
      "coverage": "Multi-plate clutch"
    },
    {
      "question": "Which statement about Pressure plate is correct?",
      "questionTe": "ప్రెషర్ ప్లేట్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "one driven friction disc",
        "several discs increase torque capacity",
        "provides friction and wears in use",
        "applies axial clamp force"
      ],
      "optionsTe": [
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్",
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
        "ఘర్షణ ఇస్తుంది మరియు వాడుకలో తరుగుతుంది",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Pressure plate: applies axial clamp force",
      "explanationTe": "ప్రెషర్ ప్లేట్: అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది",
      "coverage": "Pressure plate"
    },
    {
      "question": "what is true of Clutch lining?",
      "questionTe": "క్లచ్ లైనింగ్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "one driven friction disc",
        "several discs increase torque capacity",
        "provides friction and wears in use",
        "applies axial clamp force"
      ],
      "optionsTe": [
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్",
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
        "ఘర్షణ ఇస్తుంది మరియు వాడుకలో తరుగుతుంది",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Clutch lining: provides friction and wears in use",
      "explanationTe": "క్లచ్ లైనింగ్: ఘర్షణ ఇస్తుంది మరియు వాడుకలో తరుగుతుంది",
      "coverage": "Clutch lining"
    },
    {
      "question": "Which operating property applies to Bearing pressure?",
      "questionTe": "బేరింగ్ పీడనంకు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "one driven friction disc",
        "axial force divided by friction area",
        "applies axial clamp force",
        "several discs increase torque capacity"
      ],
      "optionsTe": [
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్",
        "అక్షీయ బలం/ఘర్షణ వైశాల్యం",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది",
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి"
      ],
      "correctAnswer": 1,
      "explanationEn": "Bearing pressure: axial force divided by friction area",
      "explanationTe": "బేరింగ్ పీడనం: అక్షీయ బలం/ఘర్షణ వైశాల్యం",
      "coverage": "Bearing pressure"
    },
    {
      "question": "For μ=0.30, mean radius 600 mm and clamp force 300 N, find torque.",
      "questionTe": "μ=0.30, మధ్య వ్యాసార్థం బలం ; టార్క్ ఎంత?",
      "options": [
        "54000 N·mm",
        "70200 N·mm",
        "55000 N·mm",
        "37800 N·mm"
      ],
      "optionsTe": [
        "సమాధానం: 54000 N·mm",
        "సమాధానం: 70200 N·mm",
        "సమాధానం: 55000 N·mm",
        "సమాధానం: 37800 N·mm"
      ],
      "correctAnswer": 0,
      "explanationEn": "T = μRF = 54000 N·mm. Therefore, 54000 N·mm is correct.",
      "explanationTe": "T = μRF = 54000 N·mm. కాబట్టి సరైన సమాధానం 54000 N·mm.",
      "coverage": "clutch torque"
    },
    {
      "question": "In a maintenance check, which term matches transmits torque through circulating fluid?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో ప్రసరించే ద్రవం ద్వారా టార్క్ ప్రసారం లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Clutch engagement",
        "Multi-plate clutch",
        "Clutch lining",
        "Fluid clutch"
      ],
      "optionsTe": [
        "క్లచ్ ఎన్గేజ్‌మెంట్",
        "మల్టీ-ప్లేట్ క్లచ్",
        "క్లచ్ లైనింగ్",
        "ఫ్లూయిడ్ క్లచ్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Fluid clutch is the term associated with transmits torque through circulating fluid. The other choices are different terms in this topic.",
      "explanationTe": "ఫ్లూయిడ్ క్లచ్ అనేది ప్రసరించే ద్రవం ద్వారా టార్క్ ప్రసారం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Fluid clutch"
    },
    {
      "question": "Which term correctly expresses: μ times normal force and effective radius?",
      "questionTe": "μ × లంబ బలం × ప్రభావక వ్యాసార్థం అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Clutch release",
        "Pressure plate",
        "Friction torque",
        "Bearing pressure"
      ],
      "optionsTe": [
        "క్లచ్ విడుదల",
        "ప్రెషర్ ప్లేట్",
        "ఘర్షణ టార్క్",
        "బేరింగ్ పీడనం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Friction torque is the term associated with μ times normal force and effective radius. The other choices are different terms in this topic.",
      "explanationTe": "ఘర్షణ టార్క్ అనేది μ × లంబ బలం × ప్రభావక వ్యాసార్థం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Friction torque"
    },
    {
      "question": "Which statement about Clutch engagement is correct?",
      "questionTe": "క్లచ్ ఎన్గేజ్‌మెంట్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "one driven friction disc",
        "gradual connection of engine and gearbox",
        "applies axial clamp force",
        "several discs increase torque capacity"
      ],
      "optionsTe": [
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్",
        "ఇంజిన్-గేర్‌బాక్స్ క్రమంగా కలుపుతుంది",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది",
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి"
      ],
      "correctAnswer": 1,
      "explanationEn": "Clutch engagement: gradual connection of engine and gearbox",
      "explanationTe": "క్లచ్ ఎన్గేజ్‌మెంట్: ఇంజిన్-గేర్‌బాక్స్ క్రమంగా కలుపుతుంది",
      "coverage": "Clutch engagement"
    },
    {
      "question": "what is true of Clutch release?",
      "questionTe": "క్లచ్ విడుదలకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "separates friction surfaces",
        "several discs increase torque capacity",
        "applies axial clamp force",
        "one driven friction disc"
      ],
      "optionsTe": [
        "ఘర్షణ ఉపరితలాలను వేరు చేస్తుంది",
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది",
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్"
      ],
      "correctAnswer": 0,
      "explanationEn": "Clutch release: separates friction surfaces",
      "explanationTe": "క్లచ్ విడుదల: ఘర్షణ ఉపరితలాలను వేరు చేస్తుంది",
      "coverage": "Clutch release"
    },
    {
      "question": "Which operating property applies to Single-plate clutch?",
      "questionTe": "సింగిల్-ప్లేట్ క్లచ్‌కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "several discs increase torque capacity",
        "applies axial clamp force",
        "provides friction and wears in use",
        "one driven friction disc"
      ],
      "optionsTe": [
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది",
        "ఘర్షణ ఇస్తుంది మరియు వాడుకలో తరుగుతుంది",
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Single-plate clutch: one driven friction disc",
      "explanationTe": "సింగిల్-ప్లేట్ క్లచ్: ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్",
      "coverage": "Single-plate clutch"
    },
    {
      "question": "Choose the valid property statement for Multi-plate clutch.",
      "questionTe": "మల్టీ-ప్లేట్ క్లచ్‌కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "one driven friction disc",
        "applies axial clamp force",
        "several discs increase torque capacity",
        "provides friction and wears in use"
      ],
      "optionsTe": [
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది",
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
        "ఘర్షణ ఇస్తుంది మరియు వాడుకలో తరుగుతుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Multi-plate clutch: several discs increase torque capacity",
      "explanationTe": "మల్టీ-ప్లేట్ క్లచ్: అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
      "coverage": "Multi-plate clutch"
    },
    {
      "question": "Select the correct property of Pressure plate.",
      "questionTe": "ప్రెషర్ ప్లేట్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "provides friction and wears in use",
        "several discs increase torque capacity",
        "one driven friction disc",
        "applies axial clamp force"
      ],
      "optionsTe": [
        "ఘర్షణ ఇస్తుంది మరియు వాడుకలో తరుగుతుంది",
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Pressure plate: applies axial clamp force",
      "explanationTe": "ప్రెషర్ ప్లేట్: అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది",
      "coverage": "Pressure plate"
    },
    {
      "question": "Which fact applies to Clutch lining?",
      "questionTe": "క్లచ్ లైనింగ్కు వర్తించే సత్యం ఏది?",
      "options": [
        "provides friction and wears in use",
        "several discs increase torque capacity",
        "applies axial clamp force",
        "one driven friction disc"
      ],
      "optionsTe": [
        "ఘర్షణ ఇస్తుంది మరియు వాడుకలో తరుగుతుంది",
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది",
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్"
      ],
      "correctAnswer": 0,
      "explanationEn": "Clutch lining: provides friction and wears in use",
      "explanationTe": "క్లచ్ లైనింగ్: ఘర్షణ ఇస్తుంది మరియు వాడుకలో తరుగుతుంది",
      "coverage": "Clutch lining"
    },
    {
      "question": "In a maintenance check, which term matches axial force divided by friction area?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో అక్షీయ బలం/ఘర్షణ వైశాల్యం లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Fluid clutch",
        "Clutch release",
        "Multi-plate clutch",
        "Bearing pressure"
      ],
      "optionsTe": [
        "ఫ్లూయిడ్ క్లచ్",
        "క్లచ్ విడుదల",
        "మల్టీ-ప్లేట్ క్లచ్",
        "బేరింగ్ పీడనం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Bearing pressure is the term associated with axial force divided by friction area. The other choices are different terms in this topic.",
      "explanationTe": "బేరింగ్ పీడనం అనేది అక్షీయ బలం/ఘర్షణ వైశాల్యం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Bearing pressure"
    },
    {
      "question": "Which term correctly expresses: clamping force along clutch axis?",
      "questionTe": "క్లచ్ అక్షం వెంట క్లంపింగ్ బలం అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Friction torque",
        "Single-plate clutch",
        "Axial load",
        "Pressure plate"
      ],
      "optionsTe": [
        "ఘర్షణ టార్క్",
        "సింగిల్-ప్లేట్ క్లచ్",
        "అక్షీయ భారము",
        "ప్రెషర్ ప్లేట్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Axial load is the term associated with clamping force along clutch axis. The other choices are different terms in this topic.",
      "explanationTe": "అక్షీయ భారము అనేది క్లచ్ అక్షం వెంట క్లంపింగ్ బలం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Axial load"
    },
    {
      "question": "For μ=0.30, mean radius 500 mm and clamp force 250 N, find torque.",
      "questionTe": "μ=0.30, మధ్య వ్యాసార్థం బలం ; టార్క్ ఎంత?",
      "options": [
        "26250 N·mm",
        "37500 N·mm",
        "38500 N·mm",
        "48750 N·mm"
      ],
      "optionsTe": [
        "సమాధానం: 26250 N·mm",
        "సమాధానం: 37500 N·mm",
        "సమాధానం: 38500 N·mm",
        "సమాధానం: 48750 N·mm"
      ],
      "correctAnswer": 1,
      "explanationEn": "T = μRF = 37500 N·mm. Therefore, 37500 N·mm is correct.",
      "explanationTe": "T = μRF = 37500 N·mm. కాబట్టి సరైన సమాధానం 37500 N·mm.",
      "coverage": "clutch torque"
    },
    {
      "question": "Choose the valid property statement for Friction torque.",
      "questionTe": "ఘర్షణ టార్క్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "μ times normal force and effective radius",
        "several discs increase torque capacity",
        "applies axial clamp force",
        "one driven friction disc"
      ],
      "optionsTe": [
        "μ × లంబ బలం × ప్రభావక వ్యాసార్థం",
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది",
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్"
      ],
      "correctAnswer": 0,
      "explanationEn": "Friction torque: μ times normal force and effective radius",
      "explanationTe": "ఘర్షణ టార్క్: μ × లంబ బలం × ప్రభావక వ్యాసార్థం",
      "coverage": "Friction torque"
    },
    {
      "question": "Select the correct property of Clutch engagement.",
      "questionTe": "క్లచ్ ఎన్గేజ్‌మెంట్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "applies axial clamp force",
        "gradual connection of engine and gearbox",
        "one driven friction disc",
        "several discs increase torque capacity"
      ],
      "optionsTe": [
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది",
        "ఇంజిన్-గేర్‌బాక్స్ క్రమంగా కలుపుతుంది",
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్",
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి"
      ],
      "correctAnswer": 1,
      "explanationEn": "Clutch engagement: gradual connection of engine and gearbox",
      "explanationTe": "క్లచ్ ఎన్గేజ్‌మెంట్: ఇంజిన్-గేర్‌బాక్స్ క్రమంగా కలుపుతుంది",
      "coverage": "Clutch engagement"
    },
    {
      "question": "Which fact applies to Clutch release?",
      "questionTe": "క్లచ్ విడుదలకు వర్తించే సత్యం ఏది?",
      "options": [
        "one driven friction disc",
        "several discs increase torque capacity",
        "separates friction surfaces",
        "applies axial clamp force"
      ],
      "optionsTe": [
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్",
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
        "ఘర్షణ ఉపరితలాలను వేరు చేస్తుంది",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Clutch release: separates friction surfaces",
      "explanationTe": "క్లచ్ విడుదల: ఘర్షణ ఉపరితలాలను వేరు చేస్తుంది",
      "coverage": "Clutch release"
    },
    {
      "question": "Select the correct property of Single-plate clutch.",
      "questionTe": "సింగిల్-ప్లేట్ క్లచ్‌కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "provides friction and wears in use",
        "applies axial clamp force",
        "several discs increase torque capacity",
        "one driven friction disc"
      ],
      "optionsTe": [
        "ఘర్షణ ఇస్తుంది మరియు వాడుకలో తరుగుతుంది",
        "అక్షీయ క్లంప్ బలం ప్రయోగిస్తుంది",
        "అనేక డిస్క్లు టార్క్ సామర్థ్యం పెంచుతాయి",
        "ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Single-plate clutch: one driven friction disc",
      "explanationTe": "సింగిల్-ప్లేట్ క్లచ్: ఒక డ్రైవెన్ ఫ్రిక్షన్ డిస్క్",
      "coverage": "Single-plate clutch"
    }
  ],
  "p2-u15-t0": [
    {
      "question": "Which statement about Mechanical brake is correct?",
      "questionTe": "మెకానికల్ బ్రేక్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "brake fluid transmits pedal pressure",
        "cables, rods or levers transmit force",
        "pads clamp a rotating disc",
        "compressed air actuates brake chambers"
      ],
      "optionsTe": [
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
        "ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Mechanical brake: cables, rods or levers transmit force",
      "explanationTe": "మెకానికల్ బ్రేక్: కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
      "coverage": "Mechanical brake"
    },
    {
      "question": "Which fact applies to Hydraulic brake?",
      "questionTe": "హైడ్రాలిక్ బ్రేక్కు వర్తించే సత్యం ఏది?",
      "options": [
        "brake fluid transmits pedal pressure",
        "compressed air actuates brake chambers",
        "pads clamp a rotating disc",
        "cables, rods or levers transmit force"
      ],
      "optionsTe": [
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి",
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Hydraulic brake: brake fluid transmits pedal pressure",
      "explanationTe": "హైడ్రాలిక్ బ్రేక్: బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
      "coverage": "Hydraulic brake"
    },
    {
      "question": "Which statement about Air brake is correct?",
      "questionTe": "ఎయిర్ బ్రేక్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "cables, rods or levers transmit force",
        "brake fluid transmits pedal pressure",
        "pads clamp a rotating disc",
        "compressed air actuates brake chambers"
      ],
      "optionsTe": [
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Air brake: compressed air actuates brake chambers",
      "explanationTe": "ఎయిర్ బ్రేక్: కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
      "coverage": "Air brake"
    },
    {
      "question": "what is true of Disc brake?",
      "questionTe": "డిస్క్ బ్రేక్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "cables, rods or levers transmit force",
        "brake fluid transmits pedal pressure",
        "pads clamp a rotating disc",
        "compressed air actuates brake chambers"
      ],
      "optionsTe": [
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Disc brake: pads clamp a rotating disc",
      "explanationTe": "డిస్క్ బ్రేక్: ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి",
      "coverage": "Disc brake"
    },
    {
      "question": "Which operating property applies to Drum brake?",
      "questionTe": "డ్రమ్ బ్రేక్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "cables, rods or levers transmit force",
        "shoes press inside a rotating drum",
        "compressed air actuates brake chambers",
        "brake fluid transmits pedal pressure"
      ],
      "optionsTe": [
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
        "షూలు తిరిగే డ్రమ్ లోపలికి నొక్కుతాయి",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Drum brake: shoes press inside a rotating drum",
      "explanationTe": "డ్రమ్ బ్రేక్: షూలు తిరిగే డ్రమ్ లోపలికి నొక్కుతాయి",
      "coverage": "Drum brake"
    },
    {
      "question": "Choose the valid property statement for Master cylinder.",
      "questionTe": "మాస్టర్ సిలిండర్‌కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "converts pedal movement to hydraulic pressure",
        "brake fluid transmits pedal pressure",
        "compressed air actuates brake chambers",
        "cables, rods or levers transmit force"
      ],
      "optionsTe": [
        "పెడల్ కదలికను హైడ్రాలిక్ పీడనంగా మారుస్తుంది",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Master cylinder: converts pedal movement to hydraulic pressure",
      "explanationTe": "మాస్టర్ సిలిండర్: పెడల్ కదలికను హైడ్రాలిక్ పీడనంగా మారుస్తుంది",
      "coverage": "Master cylinder"
    },
    {
      "question": "In a maintenance check, which term matches converts hydraulic pressure to shoe movement?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో హైడ్రాలిక్ పీడనాన్ని షూ కదలికగా మారుస్తుంది లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Parking brake",
        "Hydraulic brake",
        "Disc brake",
        "Wheel cylinder"
      ],
      "optionsTe": [
        "పార్కింగ్ బ్రేక్",
        "హైడ్రాలిక్ బ్రేక్",
        "డిస్క్ బ్రేక్",
        "వీల్ సిలిండర్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Wheel cylinder is the term associated with converts hydraulic pressure to shoe movement. The other choices are different terms in this topic.",
      "explanationTe": "వీల్ సిలిండర్ అనేది హైడ్రాలిక్ పీడనాన్ని షూ కదలికగా మారుస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Wheel cylinder"
    },
    {
      "question": "Which term correctly expresses: heating reduces brake effectiveness?",
      "questionTe": "వేడి ప్రభావం తగ్గిస్తుంది అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "ABS",
        "Air brake",
        "Brake fade",
        "Drum brake"
      ],
      "optionsTe": [
        "ABS",
        "ఎయిర్ బ్రేక్",
        "బ్రేక్ ఫేడ్",
        "డ్రమ్ బ్రేక్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Brake fade is the term associated with heating reduces brake effectiveness. The other choices are different terms in this topic.",
      "explanationTe": "బ్రేక్ ఫేడ్ అనేది వేడి ప్రభావం తగ్గిస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Brake fade"
    },
    {
      "question": "Which statement about Parking brake is correct?",
      "questionTe": "పార్కింగ్ బ్రేక్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "cables, rods or levers transmit force",
        "holds a stationary vehicle",
        "compressed air actuates brake chambers",
        "brake fluid transmits pedal pressure"
      ],
      "optionsTe": [
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
        "స్థిర వాహనాన్ని పట్టుకుంటుంది",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Parking brake: holds a stationary vehicle",
      "explanationTe": "పార్కింగ్ బ్రేక్: స్థిర వాహనాన్ని పట్టుకుంటుంది",
      "coverage": "Parking brake"
    },
    {
      "question": "what is true of ABS?",
      "questionTe": "ABSకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "modulates braking to prevent sustained wheel lock",
        "brake fluid transmits pedal pressure",
        "compressed air actuates brake chambers",
        "cables, rods or levers transmit force"
      ],
      "optionsTe": [
        "చక్ర లాక్ నివారించేందుకు బ్రేకింగ్ నియంత్రిస్తుంది",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం"
      ],
      "correctAnswer": 0,
      "explanationEn": "ABS: modulates braking to prevent sustained wheel lock",
      "explanationTe": "ABS: చక్ర లాక్ నివారించేందుకు బ్రేకింగ్ నియంత్రిస్తుంది",
      "coverage": "ABS"
    },
    {
      "question": "Which operating property applies to Mechanical brake?",
      "questionTe": "మెకానికల్ బ్రేక్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "brake fluid transmits pedal pressure",
        "compressed air actuates brake chambers",
        "pads clamp a rotating disc",
        "cables, rods or levers transmit force"
      ],
      "optionsTe": [
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి",
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Mechanical brake: cables, rods or levers transmit force",
      "explanationTe": "మెకానికల్ బ్రేక్: కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
      "coverage": "Mechanical brake"
    },
    {
      "question": "Choose the valid property statement for Hydraulic brake.",
      "questionTe": "హైడ్రాలిక్ బ్రేక్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "cables, rods or levers transmit force",
        "compressed air actuates brake chambers",
        "brake fluid transmits pedal pressure",
        "pads clamp a rotating disc"
      ],
      "optionsTe": [
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి"
      ],
      "correctAnswer": 2,
      "explanationEn": "Hydraulic brake: brake fluid transmits pedal pressure",
      "explanationTe": "హైడ్రాలిక్ బ్రేక్: బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
      "coverage": "Hydraulic brake"
    },
    {
      "question": "Select the correct property of Air brake.",
      "questionTe": "ఎయిర్ బ్రేక్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "pads clamp a rotating disc",
        "brake fluid transmits pedal pressure",
        "cables, rods or levers transmit force",
        "compressed air actuates brake chambers"
      ],
      "optionsTe": [
        "ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Air brake: compressed air actuates brake chambers",
      "explanationTe": "ఎయిర్ బ్రేక్: కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
      "coverage": "Air brake"
    },
    {
      "question": "Which fact applies to Disc brake?",
      "questionTe": "డిస్క్ బ్రేక్కు వర్తించే సత్యం ఏది?",
      "options": [
        "pads clamp a rotating disc",
        "brake fluid transmits pedal pressure",
        "compressed air actuates brake chambers",
        "cables, rods or levers transmit force"
      ],
      "optionsTe": [
        "ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Disc brake: pads clamp a rotating disc",
      "explanationTe": "డిస్క్ బ్రేక్: ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి",
      "coverage": "Disc brake"
    },
    {
      "question": "In a maintenance check, which term matches shoes press inside a rotating drum?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో షూలు తిరిగే డ్రమ్ లోపలికి నొక్కుతాయి లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Wheel cylinder",
        "ABS",
        "Hydraulic brake",
        "Drum brake"
      ],
      "optionsTe": [
        "వీల్ సిలిండర్",
        "ABS",
        "హైడ్రాలిక్ బ్రేక్",
        "డ్రమ్ బ్రేక్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Drum brake is the term associated with shoes press inside a rotating drum. The other choices are different terms in this topic.",
      "explanationTe": "డ్రమ్ బ్రేక్ అనేది షూలు తిరిగే డ్రమ్ లోపలికి నొక్కుతాయి అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Drum brake"
    },
    {
      "question": "Which term correctly expresses: converts pedal movement to hydraulic pressure?",
      "questionTe": "పెడల్ కదలికను హైడ్రాలిక్ పీడనంగా మారుస్తుంది అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Brake fade",
        "Mechanical brake",
        "Master cylinder",
        "Air brake"
      ],
      "optionsTe": [
        "బ్రేక్ ఫేడ్",
        "మెకానికల్ బ్రేక్",
        "మాస్టర్ సిలిండర్",
        "ఎయిర్ బ్రేక్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Master cylinder is the term associated with converts pedal movement to hydraulic pressure. The other choices are different terms in this topic.",
      "explanationTe": "మాస్టర్ సిలిండర్ అనేది పెడల్ కదలికను హైడ్రాలిక్ పీడనంగా మారుస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Master cylinder"
    },
    {
      "question": "Which operating property applies to Wheel cylinder?",
      "questionTe": "వీల్ సిలిండర్‌కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "cables, rods or levers transmit force",
        "converts hydraulic pressure to shoe movement",
        "compressed air actuates brake chambers",
        "brake fluid transmits pedal pressure"
      ],
      "optionsTe": [
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
        "హైడ్రాలిక్ పీడనాన్ని షూ కదలికగా మారుస్తుంది",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Wheel cylinder: converts hydraulic pressure to shoe movement",
      "explanationTe": "వీల్ సిలిండర్: హైడ్రాలిక్ పీడనాన్ని షూ కదలికగా మారుస్తుంది",
      "coverage": "Wheel cylinder"
    },
    {
      "question": "Choose the valid property statement for Brake fade.",
      "questionTe": "బ్రేక్ ఫేడ్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "heating reduces brake effectiveness",
        "brake fluid transmits pedal pressure",
        "compressed air actuates brake chambers",
        "cables, rods or levers transmit force"
      ],
      "optionsTe": [
        "వేడి ప్రభావం తగ్గిస్తుంది",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Brake fade: heating reduces brake effectiveness",
      "explanationTe": "బ్రేక్ ఫేడ్: వేడి ప్రభావం తగ్గిస్తుంది",
      "coverage": "Brake fade"
    },
    {
      "question": "Select the correct property of Parking brake.",
      "questionTe": "పార్కింగ్ బ్రేక్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "compressed air actuates brake chambers",
        "holds a stationary vehicle",
        "cables, rods or levers transmit force",
        "brake fluid transmits pedal pressure"
      ],
      "optionsTe": [
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "స్థిర వాహనాన్ని పట్టుకుంటుంది",
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Parking brake: holds a stationary vehicle",
      "explanationTe": "పార్కింగ్ బ్రేక్: స్థిర వాహనాన్ని పట్టుకుంటుంది",
      "coverage": "Parking brake"
    },
    {
      "question": "Which fact applies to ABS?",
      "questionTe": "ABSకు వర్తించే సత్యం ఏది?",
      "options": [
        "cables, rods or levers transmit force",
        "brake fluid transmits pedal pressure",
        "modulates braking to prevent sustained wheel lock",
        "compressed air actuates brake chambers"
      ],
      "optionsTe": [
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "చక్ర లాక్ నివారించేందుకు బ్రేకింగ్ నియంత్రిస్తుంది",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "ABS: modulates braking to prevent sustained wheel lock",
      "explanationTe": "ABS: చక్ర లాక్ నివారించేందుకు బ్రేకింగ్ నియంత్రిస్తుంది",
      "coverage": "ABS"
    },
    {
      "question": "Select the correct property of Mechanical brake.",
      "questionTe": "మెకానికల్ బ్రేక్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "pads clamp a rotating disc",
        "compressed air actuates brake chambers",
        "brake fluid transmits pedal pressure",
        "cables, rods or levers transmit force"
      ],
      "optionsTe": [
        "ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Mechanical brake: cables, rods or levers transmit force",
      "explanationTe": "మెకానికల్ బ్రేక్: కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
      "coverage": "Mechanical brake"
    },
    {
      "question": "what is true of Hydraulic brake?",
      "questionTe": "హైడ్రాలిక్ బ్రేక్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "brake fluid transmits pedal pressure",
        "compressed air actuates brake chambers",
        "pads clamp a rotating disc",
        "cables, rods or levers transmit force"
      ],
      "optionsTe": [
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి",
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Hydraulic brake: brake fluid transmits pedal pressure",
      "explanationTe": "హైడ్రాలిక్ బ్రేక్: బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం",
      "coverage": "Hydraulic brake"
    },
    {
      "question": "In a maintenance check, which term matches compressed air actuates brake chambers?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Drum brake",
        "Brake fade",
        "ABS",
        "Air brake"
      ],
      "optionsTe": [
        "డ్రమ్ బ్రేక్",
        "బ్రేక్ ఫేడ్",
        "ABS",
        "ఎయిర్ బ్రేక్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Air brake is the term associated with compressed air actuates brake chambers. The other choices are different terms in this topic.",
      "explanationTe": "ఎయిర్ బ్రేక్ అనేది కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Air brake"
    },
    {
      "question": "Which term correctly expresses: pads clamp a rotating disc?",
      "questionTe": "ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Master cylinder",
        "Parking brake",
        "Disc brake",
        "Mechanical brake"
      ],
      "optionsTe": [
        "మాస్టర్ సిలిండర్",
        "పార్కింగ్ బ్రేక్",
        "డిస్క్ బ్రేక్",
        "మెకానికల్ బ్రేక్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Disc brake is the term associated with pads clamp a rotating disc. The other choices are different terms in this topic.",
      "explanationTe": "డిస్క్ బ్రేక్ అనేది ప్యాడ్లు తిరిగే డిస్క్‌ను బిగిస్తాయి అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Disc brake"
    },
    {
      "question": "Which statement about Drum brake is correct?",
      "questionTe": "డ్రమ్ బ్రేక్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "cables, rods or levers transmit force",
        "shoes press inside a rotating drum",
        "compressed air actuates brake chambers",
        "brake fluid transmits pedal pressure"
      ],
      "optionsTe": [
        "కేబుల్‌లు, రాడ్లు లేదా లివర్లు బలం ప్రసారం",
        "షూలు తిరిగే డ్రమ్ లోపలికి నొక్కుతాయి",
        "కంప్రెస్డ్ గాలి బ్రేక్ చాంబర్లను పనిచేస్తుంది",
        "బ్రేక్ ద్రవం పెడల్ పీడనం ప్రసారం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Drum brake: shoes press inside a rotating drum",
      "explanationTe": "డ్రమ్ బ్రేక్: షూలు తిరిగే డ్రమ్ లోపలికి నొక్కుతాయి",
      "coverage": "Drum brake"
    }
  ],
  "p2-u16-t0": [
    {
      "question": "Which statement about Ackermann steering is correct?",
      "questionTe": "ఆకర్మన్ స్టీరింగ్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "cotφ−cotθ = wheelbase/track",
        "inner and outer wheels rotate about a common centre",
        "smaller angle in a turn",
        "larger angle in a turn"
      ],
      "optionsTe": [
        "cotφ−cotθ = చక్రబేస్/ట్రాక్",
        "అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ",
        "వంపులో చిన్న కోణం",
        "వంపులో పెద్ద కోణం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Ackermann steering: inner and outer wheels rotate about a common centre",
      "explanationTe": "ఆకర్మన్ స్టీరింగ్: అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ",
      "coverage": "Ackermann steering"
    },
    {
      "question": "Which fact applies to Correct steering condition?",
      "questionTe": "సరైన స్టీరింగ్ నియమంకు వర్తించే సత్యం ఏది?",
      "options": [
        "cotφ−cotθ = wheelbase/track",
        "larger angle in a turn",
        "smaller angle in a turn",
        "inner and outer wheels rotate about a common centre"
      ],
      "optionsTe": [
        "cotφ−cotθ = చక్రబేస్/ట్రాక్",
        "వంపులో పెద్ద కోణం",
        "వంపులో చిన్న కోణం",
        "అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ"
      ],
      "correctAnswer": 0,
      "explanationEn": "Correct steering condition: cotφ−cotθ = wheelbase/track",
      "explanationTe": "సరైన స్టీరింగ్ నియమం: cotφ−cotθ = చక్రబేస్/ట్రాక్",
      "coverage": "Correct steering condition"
    },
    {
      "question": "Which statement about Inside wheel angle is correct?",
      "questionTe": "లోపలి చక్ర కోణంకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "inner and outer wheels rotate about a common centre",
        "cotφ−cotθ = wheelbase/track",
        "smaller angle in a turn",
        "larger angle in a turn"
      ],
      "optionsTe": [
        "అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ",
        "cotφ−cotθ = చక్రబేస్/ట్రాక్",
        "వంపులో చిన్న కోణం",
        "వంపులో పెద్ద కోణం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Inside wheel angle: larger angle in a turn",
      "explanationTe": "లోపలి చక్ర కోణం: వంపులో పెద్ద కోణం",
      "coverage": "Inside wheel angle"
    },
    {
      "question": "what is true of Outside wheel angle?",
      "questionTe": "బాహ్య చక్ర కోణంకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "inner and outer wheels rotate about a common centre",
        "cotφ−cotθ = wheelbase/track",
        "smaller angle in a turn",
        "larger angle in a turn"
      ],
      "optionsTe": [
        "అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ",
        "cotφ−cotθ = చక్రబేస్/ట్రాక్",
        "వంపులో చిన్న కోణం",
        "వంపులో పెద్ద కోణం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Outside wheel angle: smaller angle in a turn",
      "explanationTe": "బాహ్య చక్ర కోణం: వంపులో చిన్న కోణం",
      "coverage": "Outside wheel angle"
    },
    {
      "question": "Which operating property applies to Instantaneous centre?",
      "questionTe": "తక్షణ కేంద్రంకు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "inner and outer wheels rotate about a common centre",
        "common rotation centre for geometrically correct wheels",
        "larger angle in a turn",
        "cotφ−cotθ = wheelbase/track"
      ],
      "optionsTe": [
        "అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ",
        "జ్యామితిగా సరైన చక్రాల సాధారణ కేంద్రం",
        "వంపులో పెద్ద కోణం",
        "cotφ−cotθ = చక్రబేస్/ట్రాక్"
      ],
      "correctAnswer": 1,
      "explanationEn": "Instantaneous centre: common rotation centre for geometrically correct wheels",
      "explanationTe": "తక్షణ కేంద్రం: జ్యామితిగా సరైన చక్రాల సాధారణ కేంద్రం",
      "coverage": "Instantaneous centre"
    },
    {
      "question": "Choose the valid property statement for King-pin axis.",
      "questionTe": "కింగ్-పిన్ అక్షంకు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "steering pivot axis",
        "cotφ−cotθ = wheelbase/track",
        "larger angle in a turn",
        "inner and outer wheels rotate about a common centre"
      ],
      "optionsTe": [
        "స్టీరింగ్ పివట్ అక్షం",
        "cotφ−cotθ = చక్రబేస్/ట్రాక్",
        "వంపులో పెద్ద కోణం",
        "అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ"
      ],
      "correctAnswer": 0,
      "explanationEn": "King-pin axis: steering pivot axis",
      "explanationTe": "కింగ్-పిన్ అక్షం: స్టీరింగ్ పివట్ అక్షం",
      "coverage": "King-pin axis"
    },
    {
      "question": "In a maintenance check, which term matches front-view wheel tilt from vertical?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో ముందు దృశ్యంలో నిలువు నుంచి చక్ర వంపు లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Toe",
        "Correct steering condition",
        "Outside wheel angle",
        "Camber"
      ],
      "optionsTe": [
        "టో",
        "సరైన స్టీరింగ్ నియమం",
        "బాహ్య చక్ర కోణం",
        "కాంబర్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Camber is the term associated with front-view wheel tilt from vertical. The other choices are different terms in this topic.",
      "explanationTe": "కాంబర్ అనేది ముందు దృశ్యంలో నిలువు నుంచి చక్ర వంపు అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Camber"
    },
    {
      "question": "Which term correctly expresses: side-view steering-axis tilt?",
      "questionTe": "పక్క దృశ్యంలో స్టీరింగ్-అక్ష వంపు అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Toe-out",
        "Inside wheel angle",
        "Caster",
        "Instantaneous centre"
      ],
      "optionsTe": [
        "టో-అవుట్",
        "లోపలి చక్ర కోణం",
        "కాస్టర్",
        "తక్షణ కేంద్రం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Caster is the term associated with side-view steering-axis tilt. The other choices are different terms in this topic.",
      "explanationTe": "కాస్టర్ అనేది పక్క దృశ్యంలో స్టీరింగ్-అక్ష వంపు అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Caster"
    },
    {
      "question": "Which statement about Toe is correct?",
      "questionTe": "టోకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "inner and outer wheels rotate about a common centre",
        "inward or outward paired-wheel direction",
        "larger angle in a turn",
        "cotφ−cotθ = wheelbase/track"
      ],
      "optionsTe": [
        "అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ",
        "జత చక్రాల లోపలి/బయటి దిశ",
        "వంపులో పెద్ద కోణం",
        "cotφ−cotθ = చక్రబేస్/ట్రాక్"
      ],
      "correctAnswer": 1,
      "explanationEn": "Toe: inward or outward paired-wheel direction",
      "explanationTe": "టో: జత చక్రాల లోపలి/బయటి దిశ",
      "coverage": "Toe"
    },
    {
      "question": "what is true of Toe-out?",
      "questionTe": "టో-అవుట్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "front ends point outward",
        "cotφ−cotθ = wheelbase/track",
        "larger angle in a turn",
        "inner and outer wheels rotate about a common centre"
      ],
      "optionsTe": [
        "ముందు చివర్లు బయటికి",
        "cotφ−cotθ = చక్రబేస్/ట్రాక్",
        "వంపులో పెద్ద కోణం",
        "అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ"
      ],
      "correctAnswer": 0,
      "explanationEn": "Toe-out: front ends point outward",
      "explanationTe": "టో-అవుట్: ముందు చివర్లు బయటికి",
      "coverage": "Toe-out"
    },
    {
      "question": "Which operating property applies to Ackermann steering?",
      "questionTe": "ఆకర్మన్ స్టీరింగ్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "cotφ−cotθ = wheelbase/track",
        "larger angle in a turn",
        "smaller angle in a turn",
        "inner and outer wheels rotate about a common centre"
      ],
      "optionsTe": [
        "cotφ−cotθ = చక్రబేస్/ట్రాక్",
        "వంపులో పెద్ద కోణం",
        "వంపులో చిన్న కోణం",
        "అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ"
      ],
      "correctAnswer": 3,
      "explanationEn": "Ackermann steering: inner and outer wheels rotate about a common centre",
      "explanationTe": "ఆకర్మన్ స్టీరింగ్: అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ",
      "coverage": "Ackermann steering"
    },
    {
      "question": "Choose the valid property statement for Correct steering condition.",
      "questionTe": "సరైన స్టీరింగ్ నియమంకు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "inner and outer wheels rotate about a common centre",
        "larger angle in a turn",
        "cotφ−cotθ = wheelbase/track",
        "smaller angle in a turn"
      ],
      "optionsTe": [
        "అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ",
        "వంపులో పెద్ద కోణం",
        "cotφ−cotθ = చక్రబేస్/ట్రాక్",
        "వంపులో చిన్న కోణం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Correct steering condition: cotφ−cotθ = wheelbase/track",
      "explanationTe": "సరైన స్టీరింగ్ నియమం: cotφ−cotθ = చక్రబేస్/ట్రాక్",
      "coverage": "Correct steering condition"
    },
    {
      "question": "Select the correct property of Inside wheel angle.",
      "questionTe": "లోపలి చక్ర కోణంకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "smaller angle in a turn",
        "cotφ−cotθ = wheelbase/track",
        "inner and outer wheels rotate about a common centre",
        "larger angle in a turn"
      ],
      "optionsTe": [
        "వంపులో చిన్న కోణం",
        "cotφ−cotθ = చక్రబేస్/ట్రాక్",
        "అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ",
        "వంపులో పెద్ద కోణం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Inside wheel angle: larger angle in a turn",
      "explanationTe": "లోపలి చక్ర కోణం: వంపులో పెద్ద కోణం",
      "coverage": "Inside wheel angle"
    },
    {
      "question": "Which fact applies to Outside wheel angle?",
      "questionTe": "బాహ్య చక్ర కోణంకు వర్తించే సత్యం ఏది?",
      "options": [
        "smaller angle in a turn",
        "cotφ−cotθ = wheelbase/track",
        "larger angle in a turn",
        "inner and outer wheels rotate about a common centre"
      ],
      "optionsTe": [
        "వంపులో చిన్న కోణం",
        "cotφ−cotθ = చక్రబేస్/ట్రాక్",
        "వంపులో పెద్ద కోణం",
        "అంతర్గత మరియు బాహ్య చక్రాలు ఒకే కేంద్రం చుట్టూ"
      ],
      "correctAnswer": 0,
      "explanationEn": "Outside wheel angle: smaller angle in a turn",
      "explanationTe": "బాహ్య చక్ర కోణం: వంపులో చిన్న కోణం",
      "coverage": "Outside wheel angle"
    },
    {
      "question": "In a maintenance check, which term matches common rotation centre for geometrically correct wheels?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో జ్యామితిగా సరైన చక్రాల సాధారణ కేంద్రం లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Camber",
        "Toe-out",
        "Correct steering condition",
        "Instantaneous centre"
      ],
      "optionsTe": [
        "కాంబర్",
        "టో-అవుట్",
        "సరైన స్టీరింగ్ నియమం",
        "తక్షణ కేంద్రం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Instantaneous centre is the term associated with common rotation centre for geometrically correct wheels. The other choices are different terms in this topic.",
      "explanationTe": "తక్షణ కేంద్రం అనేది జ్యామితిగా సరైన చక్రాల సాధారణ కేంద్రం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Instantaneous centre"
    },
    {
      "question": "Which term correctly expresses: steering pivot axis?",
      "questionTe": "స్టీరింగ్ పివట్ అక్షం అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Caster",
        "Ackermann steering",
        "King-pin axis",
        "Inside wheel angle"
      ],
      "optionsTe": [
        "కాస్టర్",
        "ఆకర్మన్ స్టీరింగ్",
        "కింగ్-పిన్ అక్షం",
        "లోపలి చక్ర కోణం"
      ],
      "correctAnswer": 2,
      "explanationEn": "King-pin axis is the term associated with steering pivot axis. The other choices are different terms in this topic.",
      "explanationTe": "కింగ్-పిన్ అక్షం అనేది స్టీరింగ్ పివట్ అక్షం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "King-pin axis"
    }
  ],
  "p2-u17-t0": [
    {
      "question": "Which statement about Battery is correct?",
      "questionTe": "బ్యాటరీకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "converts mechanical power to rectified DC",
        "stores chemical energy and supplies DC",
        "connects start and accessory circuits",
        "cranks engine with high starting torque"
      ],
      "optionsTe": [
        "యాంత్రిక శక్తిని దిద్దిన DCగా మారుస్తుంది",
        "రసాయన శక్తి నిల్వ చేసి DC ఇస్తుంది",
        "స్టార్ట్ మరియు పరికర వలయాలు కలుపుతుంది",
        "ఇంజిన్‌ను క్రాంక్ చేయడానికి అధిక టార్క్ ఇస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Battery: stores chemical energy and supplies DC",
      "explanationTe": "బ్యాటరీ: రసాయన శక్తి నిల్వ చేసి DC ఇస్తుంది",
      "coverage": "Battery"
    },
    {
      "question": "Which fact applies to Alternator?",
      "questionTe": "ఆల్టర్నేటర్‌కు వర్తించే సత్యం ఏది?",
      "options": [
        "converts mechanical power to rectified DC",
        "cranks engine with high starting torque",
        "connects start and accessory circuits",
        "stores chemical energy and supplies DC"
      ],
      "optionsTe": [
        "యాంత్రిక శక్తిని దిద్దిన DCగా మారుస్తుంది",
        "ఇంజిన్‌ను క్రాంక్ చేయడానికి అధిక టార్క్ ఇస్తుంది",
        "స్టార్ట్ మరియు పరికర వలయాలు కలుపుతుంది",
        "రసాయన శక్తి నిల్వ చేసి DC ఇస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Alternator: converts mechanical power to rectified DC",
      "explanationTe": "ఆల్టర్నేటర్: యాంత్రిక శక్తిని దిద్దిన DCగా మారుస్తుంది",
      "coverage": "Alternator"
    },
    {
      "question": "Which statement about Starter motor is correct?",
      "questionTe": "స్టార్టర్ మోటార్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "stores chemical energy and supplies DC",
        "converts mechanical power to rectified DC",
        "connects start and accessory circuits",
        "cranks engine with high starting torque"
      ],
      "optionsTe": [
        "రసాయన శక్తి నిల్వ చేసి DC ఇస్తుంది",
        "యాంత్రిక శక్తిని దిద్దిన DCగా మారుస్తుంది",
        "స్టార్ట్ మరియు పరికర వలయాలు కలుపుతుంది",
        "ఇంజిన్‌ను క్రాంక్ చేయడానికి అధిక టార్క్ ఇస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Starter motor: cranks engine with high starting torque",
      "explanationTe": "స్టార్టర్ మోటార్: ఇంజిన్‌ను క్రాంక్ చేయడానికి అధిక టార్క్ ఇస్తుంది",
      "coverage": "Starter motor"
    },
    {
      "question": "what is true of Ignition switch?",
      "questionTe": "ఇగ్నిషన్ స్విచ్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "stores chemical energy and supplies DC",
        "converts mechanical power to rectified DC",
        "connects start and accessory circuits",
        "cranks engine with high starting torque"
      ],
      "optionsTe": [
        "రసాయన శక్తి నిల్వ చేసి DC ఇస్తుంది",
        "యాంత్రిక శక్తిని దిద్దిన DCగా మారుస్తుంది",
        "స్టార్ట్ మరియు పరికర వలయాలు కలుపుతుంది",
        "ఇంజిన్‌ను క్రాంక్ చేయడానికి అధిక టార్క్ ఇస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Ignition switch: connects start and accessory circuits",
      "explanationTe": "ఇగ్నిషన్ స్విచ్: స్టార్ట్ మరియు పరికర వలయాలు కలుపుతుంది",
      "coverage": "Ignition switch"
    },
    {
      "question": "Which operating property applies to Wiring circuit?",
      "questionTe": "వైరింగ్ వలయంకు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "stores chemical energy and supplies DC",
        "source, conductors, load and protection",
        "cranks engine with high starting torque",
        "converts mechanical power to rectified DC"
      ],
      "optionsTe": [
        "రసాయన శక్తి నిల్వ చేసి DC ఇస్తుంది",
        "మూలం, కండక్టర్, భారము మరియు రక్షణ",
        "ఇంజిన్‌ను క్రాంక్ చేయడానికి అధిక టార్క్ ఇస్తుంది",
        "యాంత్రిక శక్తిని దిద్దిన DCగా మారుస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Wiring circuit: source, conductors, load and protection",
      "explanationTe": "వైరింగ్ వలయం: మూలం, కండక్టర్, భారము మరియు రక్షణ",
      "coverage": "Wiring circuit"
    }
  ],
  "p2-u18-t0": [
    {
      "question": "Which statement about SI HC is correct?",
      "questionTe": "SI HCకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "rich mixture and incomplete carbon oxidation",
        "crevice trapping and flame quenching",
        "combustion or lubricant condition indicator",
        "high temperature with oxygen availability"
      ],
      "optionsTe": [
        "రిచ్ మిశ్రమం మరియు అసంపూర్ణ కార్బన్ ఆక్సీకరణ",
        "క్రీవ్ పట్టుకోవడం మరియు జ్వాల కుళ్ళిపోవడం",
        "దహన లేదా లుబ్రికెంట్ పరిస్థితి సూచిస్తుంది",
        "ఆక్సిజన్‌తో అధిక ఉష్ణోగ్రత"
      ],
      "correctAnswer": 1,
      "explanationEn": "SI HC: crevice trapping and flame quenching",
      "explanationTe": "SI HC: క్రీవ్ పట్టుకోవడం మరియు జ్వాల కుళ్ళిపోవడం",
      "coverage": "SI HC"
    },
    {
      "question": "Which fact applies to SI CO?",
      "questionTe": "SI COకు వర్తించే సత్యం ఏది?",
      "options": [
        "rich mixture and incomplete carbon oxidation",
        "high temperature with oxygen availability",
        "combustion or lubricant condition indicator",
        "crevice trapping and flame quenching"
      ],
      "optionsTe": [
        "రిచ్ మిశ్రమం మరియు అసంపూర్ణ కార్బన్ ఆక్సీకరణ",
        "ఆక్సిజన్‌తో అధిక ఉష్ణోగ్రత",
        "దహన లేదా లుబ్రికెంట్ పరిస్థితి సూచిస్తుంది",
        "క్రీవ్ పట్టుకోవడం మరియు జ్వాల కుళ్ళిపోవడం"
      ],
      "correctAnswer": 0,
      "explanationEn": "SI CO: rich mixture and incomplete carbon oxidation",
      "explanationTe": "SI CO: రిచ్ మిశ్రమం మరియు అసంపూర్ణ కార్బన్ ఆక్సీకరణ",
      "coverage": "SI CO"
    },
    {
      "question": "Which statement about SI NOx is correct?",
      "questionTe": "SI NOxకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "crevice trapping and flame quenching",
        "rich mixture and incomplete carbon oxidation",
        "combustion or lubricant condition indicator",
        "high temperature with oxygen availability"
      ],
      "optionsTe": [
        "క్రీవ్ పట్టుకోవడం మరియు జ్వాల కుళ్ళిపోవడం",
        "రిచ్ మిశ్రమం మరియు అసంపూర్ణ కార్బన్ ఆక్సీకరణ",
        "దహన లేదా లుబ్రికెంట్ పరిస్థితి సూచిస్తుంది",
        "ఆక్సిజన్‌తో అధిక ఉష్ణోగ్రత"
      ],
      "correctAnswer": 3,
      "explanationEn": "SI NOx: high temperature with oxygen availability",
      "explanationTe": "SI NOx: ఆక్సిజన్‌తో అధిక ఉష్ణోగ్రత",
      "coverage": "SI NOx"
    },
    {
      "question": "what is true of Diesel smoke?",
      "questionTe": "డీజిల్ స్మోక్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "crevice trapping and flame quenching",
        "rich mixture and incomplete carbon oxidation",
        "combustion or lubricant condition indicator",
        "high temperature with oxygen availability"
      ],
      "optionsTe": [
        "క్రీవ్ పట్టుకోవడం మరియు జ్వాల కుళ్ళిపోవడం",
        "రిచ్ మిశ్రమం మరియు అసంపూర్ణ కార్బన్ ఆక్సీకరణ",
        "దహన లేదా లుబ్రికెంట్ పరిస్థితి సూచిస్తుంది",
        "ఆక్సిజన్‌తో అధిక ఉష్ణోగ్రత"
      ],
      "correctAnswer": 2,
      "explanationEn": "Diesel smoke: combustion or lubricant condition indicator",
      "explanationTe": "డీజిల్ స్మోక్: దహన లేదా లుబ్రికెంట్ పరిస్థితి సూచిస్తుంది",
      "coverage": "Diesel smoke"
    },
    {
      "question": "Which operating property applies to Particulates?",
      "questionTe": "పార్టిక్యులేట్లుకు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "crevice trapping and flame quenching",
        "soot and condensed exhaust fractions",
        "high temperature with oxygen availability",
        "rich mixture and incomplete carbon oxidation"
      ],
      "optionsTe": [
        "క్రీవ్ పట్టుకోవడం మరియు జ్వాల కుళ్ళిపోవడం",
        "సూట్ మరియు ఘనీభవించిన ఎగ్జాస్ట్ భాగాలు",
        "ఆక్సిజన్‌తో అధిక ఉష్ణోగ్రత",
        "రిచ్ మిశ్రమం మరియు అసంపూర్ణ కార్బన్ ఆక్సీకరణ"
      ],
      "correctAnswer": 1,
      "explanationEn": "Particulates: soot and condensed exhaust fractions",
      "explanationTe": "పార్టిక్యులేట్లు: సూట్ మరియు ఘనీభవించిన ఎగ్జాస్ట్ భాగాలు",
      "coverage": "Particulates"
    },
    {
      "question": "Choose the valid property statement for Three-way catalyst.",
      "questionTe": "త్రివిధ ఉత్ప్రేరకంకు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "HC, CO and NOx reduction near stoichiometry",
        "rich mixture and incomplete carbon oxidation",
        "high temperature with oxygen availability",
        "crevice trapping and flame quenching"
      ],
      "optionsTe": [
        "స్టోయికియోమెట్రీ సమీపంలో HC, CO, NOx తగ్గింపు",
        "రిచ్ మిశ్రమం మరియు అసంపూర్ణ కార్బన్ ఆక్సీకరణ",
        "ఆక్సిజన్‌తో అధిక ఉష్ణోగ్రత",
        "క్రీవ్ పట్టుకోవడం మరియు జ్వాల కుళ్ళిపోవడం"
      ],
      "correctAnswer": 0,
      "explanationEn": "Three-way catalyst: HC, CO and NOx reduction near stoichiometry",
      "explanationTe": "త్రివిధ ఉత్ప్రేరకం: స్టోయికియోమెట్రీ సమీపంలో HC, CO, NOx తగ్గింపు",
      "coverage": "Three-way catalyst"
    }
  ],
  "p2-u19-t0": [
    {
      "question": "Which statement about Compressor is correct?",
      "questionTe": "కంప్రెసర్‌కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "rejects heat and condenses refrigerant",
        "raises refrigerant pressure and temperature",
        "absorbs heat as refrigerant evaporates",
        "drops pressure and controls evaporator flow"
      ],
      "optionsTe": [
        "ఉష్ణం వదిలి రిఫ్రిజరెంట్ను ద్రవం చేస్తుంది",
        "రిఫ్రిజరెంట్ పీడనం మరియు ఉష్ణోగ్రత పెంచుతుంది",
        "రిఫ్రిజరెంట్ ఆవిరవుతూ ఉష్ణం గ్రహిస్తుంది",
        "పీడనం తగ్గించి ఎవాపొరేటర్ ప్రవాహం నియంత్రిస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Compressor: raises refrigerant pressure and temperature",
      "explanationTe": "కంప్రెసర్: రిఫ్రిజరెంట్ పీడనం మరియు ఉష్ణోగ్రత పెంచుతుంది",
      "coverage": "Compressor"
    },
    {
      "question": "Which fact applies to Condenser?",
      "questionTe": "కండెన్సర్కు వర్తించే సత్యం ఏది?",
      "options": [
        "rejects heat and condenses refrigerant",
        "drops pressure and controls evaporator flow",
        "absorbs heat as refrigerant evaporates",
        "raises refrigerant pressure and temperature"
      ],
      "optionsTe": [
        "ఉష్ణం వదిలి రిఫ్రిజరెంట్ను ద్రవం చేస్తుంది",
        "పీడనం తగ్గించి ఎవాపొరేటర్ ప్రవాహం నియంత్రిస్తుంది",
        "రిఫ్రిజరెంట్ ఆవిరవుతూ ఉష్ణం గ్రహిస్తుంది",
        "రిఫ్రిజరెంట్ పీడనం మరియు ఉష్ణోగ్రత పెంచుతుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Condenser: rejects heat and condenses refrigerant",
      "explanationTe": "కండెన్సర్: ఉష్ణం వదిలి రిఫ్రిజరెంట్ను ద్రవం చేస్తుంది",
      "coverage": "Condenser"
    },
    {
      "question": "Which statement about Expansion valve is correct?",
      "questionTe": "విస్తరణ వాల్వ్‌కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "raises refrigerant pressure and temperature",
        "rejects heat and condenses refrigerant",
        "absorbs heat as refrigerant evaporates",
        "drops pressure and controls evaporator flow"
      ],
      "optionsTe": [
        "రిఫ్రిజరెంట్ పీడనం మరియు ఉష్ణోగ్రత పెంచుతుంది",
        "ఉష్ణం వదిలి రిఫ్రిజరెంట్ను ద్రవం చేస్తుంది",
        "రిఫ్రిజరెంట్ ఆవిరవుతూ ఉష్ణం గ్రహిస్తుంది",
        "పీడనం తగ్గించి ఎవాపొరేటర్ ప్రవాహం నియంత్రిస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Expansion valve: drops pressure and controls evaporator flow",
      "explanationTe": "విస్తరణ వాల్వ్: పీడనం తగ్గించి ఎవాపొరేటర్ ప్రవాహం నియంత్రిస్తుంది",
      "coverage": "Expansion valve"
    },
    {
      "question": "what is true of Evaporator?",
      "questionTe": "ఎవాపొరేటర్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "raises refrigerant pressure and temperature",
        "rejects heat and condenses refrigerant",
        "absorbs heat as refrigerant evaporates",
        "drops pressure and controls evaporator flow"
      ],
      "optionsTe": [
        "రిఫ్రిజరెంట్ పీడనం మరియు ఉష్ణోగ్రత పెంచుతుంది",
        "ఉష్ణం వదిలి రిఫ్రిజరెంట్ను ద్రవం చేస్తుంది",
        "రిఫ్రిజరెంట్ ఆవిరవుతూ ఉష్ణం గ్రహిస్తుంది",
        "పీడనం తగ్గించి ఎవాపొరేటర్ ప్రవాహం నియంత్రిస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Evaporator: absorbs heat as refrigerant evaporates",
      "explanationTe": "ఎవాపొరేటర్: రిఫ్రిజరెంట్ ఆవిరవుతూ ఉష్ణం గ్రహిస్తుంది",
      "coverage": "Evaporator"
    }
  ],
  "p2-u20-t0": [
    {
      "question": "Which statement about Camber is correct?",
      "questionTe": "కాంబర్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "side-view steering-axis tilt",
        "front-view wheel tilt from vertical",
        "front ends point inward",
        "front-view tilt of steering axis"
      ],
      "optionsTe": [
        "పక్క దృశ్యంలో స్టీరింగ్-అక్ష వంపు",
        "ముందు దృశ్యంలో చక్ర వంపు",
        "ముందు చివర్లు లోపలికి",
        "ముందు దృశ్యంలో స్టీరింగ్-అక్ష వంపు"
      ],
      "correctAnswer": 1,
      "explanationEn": "Camber: front-view wheel tilt from vertical",
      "explanationTe": "కాంబర్: ముందు దృశ్యంలో చక్ర వంపు",
      "coverage": "Camber"
    },
    {
      "question": "Which fact applies to Caster?",
      "questionTe": "కాస్టర్కు వర్తించే సత్యం ఏది?",
      "options": [
        "side-view steering-axis tilt",
        "front-view tilt of steering axis",
        "front ends point inward",
        "front-view wheel tilt from vertical"
      ],
      "optionsTe": [
        "పక్క దృశ్యంలో స్టీరింగ్-అక్ష వంపు",
        "ముందు దృశ్యంలో స్టీరింగ్-అక్ష వంపు",
        "ముందు చివర్లు లోపలికి",
        "ముందు దృశ్యంలో చక్ర వంపు"
      ],
      "correctAnswer": 0,
      "explanationEn": "Caster: side-view steering-axis tilt",
      "explanationTe": "కాస్టర్: పక్క దృశ్యంలో స్టీరింగ్-అక్ష వంపు",
      "coverage": "Caster"
    },
    {
      "question": "Which statement about King-pin inclination is correct?",
      "questionTe": "కింగ్-పిన్ వంపుకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "front-view wheel tilt from vertical",
        "side-view steering-axis tilt",
        "front ends point inward",
        "front-view tilt of steering axis"
      ],
      "optionsTe": [
        "ముందు దృశ్యంలో చక్ర వంపు",
        "పక్క దృశ్యంలో స్టీరింగ్-అక్ష వంపు",
        "ముందు చివర్లు లోపలికి",
        "ముందు దృశ్యంలో స్టీరింగ్-అక్ష వంపు"
      ],
      "correctAnswer": 3,
      "explanationEn": "King-pin inclination: front-view tilt of steering axis",
      "explanationTe": "కింగ్-పిన్ వంపు: ముందు దృశ్యంలో స్టీరింగ్-అక్ష వంపు",
      "coverage": "King-pin inclination"
    },
    {
      "question": "what is true of Toe-in?",
      "questionTe": "టో-ఇన్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "front-view wheel tilt from vertical",
        "side-view steering-axis tilt",
        "front ends point inward",
        "front-view tilt of steering axis"
      ],
      "optionsTe": [
        "ముందు దృశ్యంలో చక్ర వంపు",
        "పక్క దృశ్యంలో స్టీరింగ్-అక్ష వంపు",
        "ముందు చివర్లు లోపలికి",
        "ముందు దృశ్యంలో స్టీరింగ్-అక్ష వంపు"
      ],
      "correctAnswer": 2,
      "explanationEn": "Toe-in: front ends point inward",
      "explanationTe": "టో-ఇన్: ముందు చివర్లు లోపలికి",
      "coverage": "Toe-in"
    },
    {
      "question": "Which operating property applies to Toe-out?",
      "questionTe": "టో-అవుట్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "front-view wheel tilt from vertical",
        "front ends point outward",
        "front-view tilt of steering axis",
        "side-view steering-axis tilt"
      ],
      "optionsTe": [
        "ముందు దృశ్యంలో చక్ర వంపు",
        "ముందు చివర్లు బయటికి",
        "ముందు దృశ్యంలో స్టీరింగ్-అక్ష వంపు",
        "పక్క దృశ్యంలో స్టీరింగ్-అక్ష వంపు"
      ],
      "correctAnswer": 1,
      "explanationEn": "Toe-out: front ends point outward",
      "explanationTe": "టో-అవుట్: ముందు చివర్లు బయటికి",
      "coverage": "Toe-out"
    },
    {
      "question": "Toe difference is 12 mm across 1620 mm track. Express per metre.",
      "questionTe": "ట్రాక్ టో తేడా . ప్రతి మీటరుకు ఎంత?",
      "options": [
        "7.4 mm/m",
        "9.6 mm/m",
        "12.4 mm/m",
        "5.2 mm/m"
      ],
      "optionsTe": [
        "సమాధానం: 7.4 mm/m",
        "సమాధానం: 9.6 mm/m",
        "సమాధానం: 12.4 mm/m",
        "సమాధానం: 5.2 mm/m"
      ],
      "correctAnswer": 0,
      "explanationEn": "12/(1620/1000) = 7.4 mm/m. Therefore, 7.4 mm/m is correct.",
      "explanationTe": "12/(1620/1000) = 7.4 mm/m. కాబట్టి సరైన సమాధానం 7.4 mm/m.",
      "coverage": "toe per metre"
    },
    {
      "question": "In a maintenance check, which term matches measures toe or tracking geometry?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో టో లేదా ట్రాకింగ్ జ్యామితి కొలుస్తుంది లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Directional stability",
        "Caster",
        "Toe-in",
        "Alignment gauge"
      ],
      "optionsTe": [
        "దిశా స్థిరత్వం",
        "కాస్టర్",
        "టో-ఇన్",
        "అమరిక గేజ్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Alignment gauge is the term associated with measures toe or tracking geometry. The other choices are different terms in this topic.",
      "explanationTe": "అమరిక గేజ్ అనేది టో లేదా ట్రాకింగ్ జ్యామితి కొలుస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Alignment gauge"
    },
    {
      "question": "Which term correctly expresses: may result from incorrect camber or toe?",
      "questionTe": "తప్పు కాంబర్ లేదా టో వల్ల కావచ్చు అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Turning effort",
        "King-pin inclination",
        "Uneven tyre wear",
        "Toe-out"
      ],
      "optionsTe": [
        "వంపు ప్రయత్నం",
        "కింగ్-పిన్ వంపు",
        "అసమాన టైర్ తరుగుదల",
        "టో-అవుట్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Uneven tyre wear is the term associated with may result from incorrect camber or toe. The other choices are different terms in this topic.",
      "explanationTe": "అసమాన టైర్ తరుగుదల అనేది తప్పు కాంబర్ లేదా టో వల్ల కావచ్చు అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Uneven tyre wear"
    },
    {
      "question": "Which statement about Directional stability is correct?",
      "questionTe": "దిశా స్థిరత్వంకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "front-view wheel tilt from vertical",
        "caster and geometry improve straight-line control",
        "front-view tilt of steering axis",
        "side-view steering-axis tilt"
      ],
      "optionsTe": [
        "ముందు దృశ్యంలో చక్ర వంపు",
        "కాస్టర్ మరియు జ్యామితి దిశ నియంత్రణ మెరుగుపరుస్తాయి",
        "ముందు దృశ్యంలో స్టీరింగ్-అక్ష వంపు",
        "పక్క దృశ్యంలో స్టీరింగ్-అక్ష వంపు"
      ],
      "correctAnswer": 1,
      "explanationEn": "Directional stability: caster and geometry improve straight-line control",
      "explanationTe": "దిశా స్థిరత్వం: కాస్టర్ మరియు జ్యామితి దిశ నియంత్రణ మెరుగుపరుస్తాయి",
      "coverage": "Directional stability"
    },
    {
      "question": "what is true of Turning effort?",
      "questionTe": "వంపు ప్రయత్నంకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "excessive toe or inclination may increase steering effort",
        "side-view steering-axis tilt",
        "front-view tilt of steering axis",
        "front-view wheel tilt from vertical"
      ],
      "optionsTe": [
        "అధిక టో లేదా వంపు స్టీరింగ్ ప్రయత్నం పెంచవచ్చు",
        "పక్క దృశ్యంలో స్టీరింగ్-అక్ష వంపు",
        "ముందు దృశ్యంలో స్టీరింగ్-అక్ష వంపు",
        "ముందు దృశ్యంలో చక్ర వంపు"
      ],
      "correctAnswer": 0,
      "explanationEn": "Turning effort: excessive toe or inclination may increase steering effort",
      "explanationTe": "వంపు ప్రయత్నం: అధిక టో లేదా వంపు స్టీరింగ్ ప్రయత్నం పెంచవచ్చు",
      "coverage": "Turning effort"
    }
  ],
  "p2-u21-t0": [
    {
      "question": "Which statement about Tyre tread is correct?",
      "questionTe": "టైర్ ట్రెడ్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "controls wear, heat and handling",
        "provides grip and channels water",
        "reduces vibration and uneven wear",
        "low value reduces wet-road grip"
      ],
      "optionsTe": [
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
        "కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Tyre tread: provides grip and channels water",
      "explanationTe": "టైర్ ట్రెడ్: గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
      "coverage": "Tyre tread"
    },
    {
      "question": "Which fact applies to Tyre pressure?",
      "questionTe": "టైర్ పీడనంకు వర్తించే సత్యం ఏది?",
      "options": [
        "controls wear, heat and handling",
        "low value reduces wet-road grip",
        "reduces vibration and uneven wear",
        "provides grip and channels water"
      ],
      "optionsTe": [
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది",
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Tyre pressure: controls wear, heat and handling",
      "explanationTe": "టైర్ పీడనం: తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
      "coverage": "Tyre pressure"
    },
    {
      "question": "Which statement about Tread depth is correct?",
      "questionTe": "ట్రెడ్ లోతుకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "provides grip and channels water",
        "controls wear, heat and handling",
        "reduces vibration and uneven wear",
        "low value reduces wet-road grip"
      ],
      "optionsTe": [
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Tread depth: low value reduces wet-road grip",
      "explanationTe": "ట్రెడ్ లోతు: తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
      "coverage": "Tread depth"
    },
    {
      "question": "what is true of Wheel balancing?",
      "questionTe": "వీల్ బ్యాలెన్సింగ్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "provides grip and channels water",
        "controls wear, heat and handling",
        "reduces vibration and uneven wear",
        "low value reduces wet-road grip"
      ],
      "optionsTe": [
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Wheel balancing: reduces vibration and uneven wear",
      "explanationTe": "వీల్ బ్యాలెన్సింగ్: కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది",
      "coverage": "Wheel balancing"
    },
    {
      "question": "Which operating property applies to Wheel alignment?",
      "questionTe": "వీల్ అలైన్‌మెంట్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "provides grip and channels water",
        "controls toe, camber and tracking",
        "low value reduces wet-road grip",
        "controls wear, heat and handling"
      ],
      "optionsTe": [
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
        "టో, కాంబర్ మరియు ట్రాకింగ్ నియంత్రిస్తుంది",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Wheel alignment: controls toe, camber and tracking",
      "explanationTe": "వీల్ అలైన్‌మెంట్: టో, కాంబర్ మరియు ట్రాకింగ్ నియంత్రిస్తుంది",
      "coverage": "Wheel alignment"
    },
    {
      "question": "A tyre diameter is 760 mm. Find circumference.",
      "questionTe": "టైర్ వ్యాసం ఎంత?",
      "options": [
        "2.39 m",
        "2.87 m",
        "3.39 m",
        "1.91 m"
      ],
      "optionsTe": [
        "సమాధానం: 2.39 m",
        "సమాధానం: 2.87 m",
        "సమాధానం: 3.39 m",
        "సమాధానం: 1.91 m"
      ],
      "correctAnswer": 0,
      "explanationEn": "C = π×760/1000 ≈ 2.39 m. Therefore, 2.39 m is correct.",
      "explanationTe": "C = π×760/1000 ≈ 2.39 m. కాబట్టి సరైన సమాధానం 2.39 m.",
      "coverage": "tyre circumference"
    },
    {
      "question": "In a maintenance check, which term matches requires priority to conflicting traffic?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో విరుద్ధ ట్రాఫిక్‌కు హక్కు ఇవ్వాలి లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Safe following distance",
        "Tyre pressure",
        "Wheel balancing",
        "Give-way sign"
      ],
      "optionsTe": [
        "భద్రమైన దూరం",
        "టైర్ పీడనం",
        "వీల్ బ్యాలెన్సింగ్",
        "గివ్-వే గుర్తు"
      ],
      "correctAnswer": 3,
      "explanationEn": "Give-way sign is the term associated with requires priority to conflicting traffic. The other choices are different terms in this topic.",
      "explanationTe": "గివ్-వే గుర్తు అనేది విరుద్ధ ట్రాఫిక్‌కు హక్కు ఇవ్వాలి అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Give-way sign"
    },
    {
      "question": "Which term correctly expresses: allocates right of way by phase?",
      "questionTe": "దశ ఆధారంగా మార్గ హక్కు కేటాయిస్తుంది అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Tyre rotation",
        "Tread depth",
        "Traffic signal",
        "Wheel alignment"
      ],
      "optionsTe": [
        "టైర్ రోటేషన్",
        "ట్రెడ్ లోతు",
        "ట్రాఫిక్ సిగ్నల్",
        "వీల్ అలైన్‌మెంట్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Traffic signal is the term associated with allocates right of way by phase. The other choices are different terms in this topic.",
      "explanationTe": "ట్రాఫిక్ సిగ్నల్ అనేది దశ ఆధారంగా మార్గ హక్కు కేటాయిస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Traffic signal"
    },
    {
      "question": "Which statement about Safe following distance is correct?",
      "questionTe": "భద్రమైన దూరంకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "provides grip and channels water",
        "allows reaction and braking distance",
        "low value reduces wet-road grip",
        "controls wear, heat and handling"
      ],
      "optionsTe": [
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
        "స్పందన మరియు బ్రేకింగ్ దూరం అనుమతిస్తుంది",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Safe following distance: allows reaction and braking distance",
      "explanationTe": "భద్రమైన దూరం: స్పందన మరియు బ్రేకింగ్ దూరం అనుమతిస్తుంది",
      "coverage": "Safe following distance"
    },
    {
      "question": "what is true of Tyre rotation?",
      "questionTe": "టైర్ రోటేషన్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "promotes even wear when vehicle design permits",
        "controls wear, heat and handling",
        "low value reduces wet-road grip",
        "provides grip and channels water"
      ],
      "optionsTe": [
        "వాహన రూపకల్పన అనుమతిస్తే సమాన తరుగుదల",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Tyre rotation: promotes even wear when vehicle design permits",
      "explanationTe": "టైర్ రోటేషన్: వాహన రూపకల్పన అనుమతిస్తే సమాన తరుగుదల",
      "coverage": "Tyre rotation"
    },
    {
      "question": "Which operating property applies to Tyre tread?",
      "questionTe": "టైర్ ట్రెడ్కు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "controls wear, heat and handling",
        "low value reduces wet-road grip",
        "reduces vibration and uneven wear",
        "provides grip and channels water"
      ],
      "optionsTe": [
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది",
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Tyre tread: provides grip and channels water",
      "explanationTe": "టైర్ ట్రెడ్: గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
      "coverage": "Tyre tread"
    },
    {
      "question": "Choose the valid property statement for Tyre pressure.",
      "questionTe": "టైర్ పీడనంకు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "provides grip and channels water",
        "low value reduces wet-road grip",
        "controls wear, heat and handling",
        "reduces vibration and uneven wear"
      ],
      "optionsTe": [
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Tyre pressure: controls wear, heat and handling",
      "explanationTe": "టైర్ పీడనం: తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
      "coverage": "Tyre pressure"
    },
    {
      "question": "Select the correct property of Tread depth.",
      "questionTe": "ట్రెడ్ లోతుకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "reduces vibration and uneven wear",
        "controls wear, heat and handling",
        "provides grip and channels water",
        "low value reduces wet-road grip"
      ],
      "optionsTe": [
        "కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Tread depth: low value reduces wet-road grip",
      "explanationTe": "ట్రెడ్ లోతు: తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
      "coverage": "Tread depth"
    },
    {
      "question": "Which fact applies to Wheel balancing?",
      "questionTe": "వీల్ బ్యాలెన్సింగ్కు వర్తించే సత్యం ఏది?",
      "options": [
        "reduces vibration and uneven wear",
        "controls wear, heat and handling",
        "low value reduces wet-road grip",
        "provides grip and channels water"
      ],
      "optionsTe": [
        "కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Wheel balancing: reduces vibration and uneven wear",
      "explanationTe": "వీల్ బ్యాలెన్సింగ్: కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది",
      "coverage": "Wheel balancing"
    },
    {
      "question": "In a maintenance check, which term matches controls toe, camber and tracking?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో టో, కాంబర్ మరియు ట్రాకింగ్ నియంత్రిస్తుంది లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Give-way sign",
        "Tyre rotation",
        "Tyre pressure",
        "Wheel alignment"
      ],
      "optionsTe": [
        "గివ్-వే గుర్తు",
        "టైర్ రోటేషన్",
        "టైర్ పీడనం",
        "వీల్ అలైన్‌మెంట్"
      ],
      "correctAnswer": 3,
      "explanationEn": "Wheel alignment is the term associated with controls toe, camber and tracking. The other choices are different terms in this topic.",
      "explanationTe": "వీల్ అలైన్‌మెంట్ అనేది టో, కాంబర్ మరియు ట్రాకింగ్ నియంత్రిస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Wheel alignment"
    },
    {
      "question": "Which term correctly expresses: posted legal maximum for a road section?",
      "questionTe": "రోడ్ విభాగానికి ప్రకటించిన చట్టబద్ధ గరిష్టం అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Traffic signal",
        "Tyre tread",
        "Speed limit",
        "Tread depth"
      ],
      "optionsTe": [
        "ట్రాఫిక్ సిగ్నల్",
        "టైర్ ట్రెడ్",
        "వేగ పరిమితి",
        "ట్రెడ్ లోతు"
      ],
      "correctAnswer": 2,
      "explanationEn": "Speed limit is the term associated with posted legal maximum for a road section. The other choices are different terms in this topic.",
      "explanationTe": "వేగ పరిమితి అనేది రోడ్ విభాగానికి ప్రకటించిన చట్టబద్ధ గరిష్టం అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Speed limit"
    },
    {
      "question": "A tyre diameter is 750 mm. Find circumference.",
      "questionTe": "టైర్ వ్యాసం ఎంత?",
      "options": [
        "1.88 m",
        "2.36 m",
        "3.36 m",
        "2.83 m"
      ],
      "optionsTe": [
        "సమాధానం: 1.88 m",
        "సమాధానం: 2.36 m",
        "సమాధానం: 3.36 m",
        "సమాధానం: 2.83 m"
      ],
      "correctAnswer": 1,
      "explanationEn": "C = π×750/1000 ≈ 2.36 m. Therefore, 2.36 m is correct.",
      "explanationTe": "C = π×750/1000 ≈ 2.36 m. కాబట్టి సరైన సమాధానం 2.36 m.",
      "coverage": "tyre circumference"
    },
    {
      "question": "Choose the valid property statement for Traffic signal.",
      "questionTe": "ట్రాఫిక్ సిగ్నల్కు ఏ సరైన లక్షణ ప్రకటనను ఎంచుకోవాలి?",
      "options": [
        "allocates right of way by phase",
        "controls wear, heat and handling",
        "low value reduces wet-road grip",
        "provides grip and channels water"
      ],
      "optionsTe": [
        "దశ ఆధారంగా మార్గ హక్కు కేటాయిస్తుంది",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Traffic signal: allocates right of way by phase",
      "explanationTe": "ట్రాఫిక్ సిగ్నల్: దశ ఆధారంగా మార్గ హక్కు కేటాయిస్తుంది",
      "coverage": "Traffic signal"
    },
    {
      "question": "Select the correct property of Safe following distance.",
      "questionTe": "భద్రమైన దూరంకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "low value reduces wet-road grip",
        "allows reaction and braking distance",
        "provides grip and channels water",
        "controls wear, heat and handling"
      ],
      "optionsTe": [
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "స్పందన మరియు బ్రేకింగ్ దూరం అనుమతిస్తుంది",
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Safe following distance: allows reaction and braking distance",
      "explanationTe": "భద్రమైన దూరం: స్పందన మరియు బ్రేకింగ్ దూరం అనుమతిస్తుంది",
      "coverage": "Safe following distance"
    },
    {
      "question": "Which fact applies to Tyre rotation?",
      "questionTe": "టైర్ రోటేషన్కు వర్తించే సత్యం ఏది?",
      "options": [
        "provides grip and channels water",
        "controls wear, heat and handling",
        "promotes even wear when vehicle design permits",
        "low value reduces wet-road grip"
      ],
      "optionsTe": [
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "వాహన రూపకల్పన అనుమతిస్తే సమాన తరుగుదల",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Tyre rotation: promotes even wear when vehicle design permits",
      "explanationTe": "టైర్ రోటేషన్: వాహన రూపకల్పన అనుమతిస్తే సమాన తరుగుదల",
      "coverage": "Tyre rotation"
    },
    {
      "question": "Select the correct property of Tyre tread.",
      "questionTe": "టైర్ ట్రెడ్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "reduces vibration and uneven wear",
        "low value reduces wet-road grip",
        "controls wear, heat and handling",
        "provides grip and channels water"
      ],
      "optionsTe": [
        "కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Tyre tread: provides grip and channels water",
      "explanationTe": "టైర్ ట్రెడ్: గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
      "coverage": "Tyre tread"
    },
    {
      "question": "what is true of Tyre pressure?",
      "questionTe": "టైర్ పీడనంకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "controls wear, heat and handling",
        "low value reduces wet-road grip",
        "reduces vibration and uneven wear",
        "provides grip and channels water"
      ],
      "optionsTe": [
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది",
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Tyre pressure: controls wear, heat and handling",
      "explanationTe": "టైర్ పీడనం: తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
      "coverage": "Tyre pressure"
    },
    {
      "question": "In a maintenance check, which term matches low value reduces wet-road grip?",
      "questionTe": "మెయింటెనెన్స్ పరీక్షలో తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది లక్షణానికి ఏ పదం సరిపోతుంది?",
      "options": [
        "Wheel alignment",
        "Traffic signal",
        "Tyre rotation",
        "Tread depth"
      ],
      "optionsTe": [
        "వీల్ అలైన్‌మెంట్",
        "ట్రాఫిక్ సిగ్నల్",
        "టైర్ రోటేషన్",
        "ట్రెడ్ లోతు"
      ],
      "correctAnswer": 3,
      "explanationEn": "Tread depth is the term associated with low value reduces wet-road grip. The other choices are different terms in this topic.",
      "explanationTe": "ట్రెడ్ లోతు అనేది తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Tread depth"
    },
    {
      "question": "Which term correctly expresses: reduces vibration and uneven wear?",
      "questionTe": "కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది అనే భావాన్ని ఏ పదం సరిగ్గా వ్యక్తపరుస్తుంది?",
      "options": [
        "Speed limit",
        "Safe following distance",
        "Wheel balancing",
        "Tyre tread"
      ],
      "optionsTe": [
        "వేగ పరిమితి",
        "భద్రమైన దూరం",
        "వీల్ బ్యాలెన్సింగ్",
        "టైర్ ట్రెడ్"
      ],
      "correctAnswer": 2,
      "explanationEn": "Wheel balancing is the term associated with reduces vibration and uneven wear. The other choices are different terms in this topic.",
      "explanationTe": "వీల్ బ్యాలెన్సింగ్ అనేది కంపనం మరియు అసమాన తరుగుదల తగ్గిస్తుంది అనే లక్షణంతో సంబంధం ఉన్న పదం. మిగతా ఎంపికలు ఈ అంశంలోని వేరే పదాలు.",
      "coverage": "Wheel balancing"
    },
    {
      "question": "Which statement about Wheel alignment is correct?",
      "questionTe": "వీల్ అలైన్‌మెంట్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "provides grip and channels water",
        "controls toe, camber and tracking",
        "low value reduces wet-road grip",
        "controls wear, heat and handling"
      ],
      "optionsTe": [
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
        "టో, కాంబర్ మరియు ట్రాకింగ్ నియంత్రిస్తుంది",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Wheel alignment: controls toe, camber and tracking",
      "explanationTe": "వీల్ అలైన్‌మెంట్: టో, కాంబర్ మరియు ట్రాకింగ్ నియంత్రిస్తుంది",
      "coverage": "Wheel alignment"
    },
    {
      "question": "Which fact applies to Speed limit?",
      "questionTe": "వేగ పరిమితికు వర్తించే సత్యం ఏది?",
      "options": [
        "posted legal maximum for a road section",
        "controls wear, heat and handling",
        "low value reduces wet-road grip",
        "provides grip and channels water"
      ],
      "optionsTe": [
        "రోడ్ విభాగానికి ప్రకటించిన చట్టబద్ధ గరిష్టం",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Speed limit: posted legal maximum for a road section",
      "explanationTe": "వేగ పరిమితి: రోడ్ విభాగానికి ప్రకటించిన చట్టబద్ధ గరిష్టం",
      "coverage": "Speed limit"
    },
    {
      "question": "Which statement about Give-way sign is correct?",
      "questionTe": "గివ్-వే గుర్తుకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "provides grip and channels water",
        "controls wear, heat and handling",
        "low value reduces wet-road grip",
        "requires priority to conflicting traffic"
      ],
      "optionsTe": [
        "గ్రిప్ ఇస్తుంది మరియు నీరు వదిలిస్తుంది",
        "తరుగుదల, వేడి మరియు నియంత్రణ ప్రభావితం",
        "తక్కువ విలువ తడి రోడ్డు గ్రిప్ తగ్గిస్తుంది",
        "విరుద్ధ ట్రాఫిక్‌కు హక్కు ఇవ్వాలి"
      ],
      "correctAnswer": 3,
      "explanationEn": "Give-way sign: requires priority to conflicting traffic",
      "explanationTe": "గివ్-వే గుర్తు: విరుద్ధ ట్రాఫిక్‌కు హక్కు ఇవ్వాలి",
      "coverage": "Give-way sign"
    }
  ],
  "p2-u22-t0": [
    {
      "question": "Which statement about Crystal lattice is correct?",
      "questionTe": "స్ఫటిక జాలకంకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "line defect influencing plastic deformation",
        "ordered atomic arrangement",
        "primarily iron based",
        "unoccupied atomic lattice site"
      ],
      "optionsTe": [
        "ప్లాస్టిక్ వికృతిపై ప్రభావం చూపే రేఖ దోషం",
        "క్రమబద్ధ పరమాణు అమరిక",
        "ప్రధానంగా ఇనుము ఆధారితం",
        "పరమాణువు లేని జాలక స్థానం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Crystal lattice: ordered atomic arrangement",
      "explanationTe": "స్ఫటిక జాలకం: క్రమబద్ధ పరమాణు అమరిక",
      "coverage": "Crystal lattice"
    },
    {
      "question": "Which fact applies to Dislocation?",
      "questionTe": "విస్థాపనకు వర్తించే సత్యం ఏది?",
      "options": [
        "line defect influencing plastic deformation",
        "unoccupied atomic lattice site",
        "primarily iron based",
        "ordered atomic arrangement"
      ],
      "optionsTe": [
        "ప్లాస్టిక్ వికృతిపై ప్రభావం చూపే రేఖ దోషం",
        "పరమాణువు లేని జాలక స్థానం",
        "ప్రధానంగా ఇనుము ఆధారితం",
        "క్రమబద్ధ పరమాణు అమరిక"
      ],
      "correctAnswer": 0,
      "explanationEn": "Dislocation: line defect influencing plastic deformation",
      "explanationTe": "విస్థాపన: ప్లాస్టిక్ వికృతిపై ప్రభావం చూపే రేఖ దోషం",
      "coverage": "Dislocation"
    },
    {
      "question": "Which statement about Vacancy is correct?",
      "questionTe": "ఖాళీ స్థానంకు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "ordered atomic arrangement",
        "line defect influencing plastic deformation",
        "primarily iron based",
        "unoccupied atomic lattice site"
      ],
      "optionsTe": [
        "క్రమబద్ధ పరమాణు అమరిక",
        "ప్లాస్టిక్ వికృతిపై ప్రభావం చూపే రేఖ దోషం",
        "ప్రధానంగా ఇనుము ఆధారితం",
        "పరమాణువు లేని జాలక స్థానం"
      ],
      "correctAnswer": 3,
      "explanationEn": "Vacancy: unoccupied atomic lattice site",
      "explanationTe": "ఖాళీ స్థానం: పరమాణువు లేని జాలక స్థానం",
      "coverage": "Vacancy"
    },
    {
      "question": "what is true of Ferrous metal?",
      "questionTe": "ఫెరస్ లోహంకు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "ordered atomic arrangement",
        "line defect influencing plastic deformation",
        "primarily iron based",
        "unoccupied atomic lattice site"
      ],
      "optionsTe": [
        "క్రమబద్ధ పరమాణు అమరిక",
        "ప్లాస్టిక్ వికృతిపై ప్రభావం చూపే రేఖ దోషం",
        "ప్రధానంగా ఇనుము ఆధారితం",
        "పరమాణువు లేని జాలక స్థానం"
      ],
      "correctAnswer": 2,
      "explanationEn": "Ferrous metal: primarily iron based",
      "explanationTe": "ఫెరస్ లోహం: ప్రధానంగా ఇనుము ఆధారితం",
      "coverage": "Ferrous metal"
    },
    {
      "question": "Which operating property applies to Non-ferrous metal?",
      "questionTe": "నాన్-ఫెరస్ లోహంకు ఏ ఆపరేటింగ్ లక్షణం వర్తిస్తుంది?",
      "options": [
        "ordered atomic arrangement",
        "contains no significant iron",
        "unoccupied atomic lattice site",
        "line defect influencing plastic deformation"
      ],
      "optionsTe": [
        "క్రమబద్ధ పరమాణు అమరిక",
        "ముఖ్య ఇనుము లేదు",
        "పరమాణువు లేని జాలక స్థానం",
        "ప్లాస్టిక్ వికృతిపై ప్రభావం చూపే రేఖ దోషం"
      ],
      "correctAnswer": 1,
      "explanationEn": "Non-ferrous metal: contains no significant iron",
      "explanationTe": "నాన్-ఫెరస్ లోహం: ముఖ్య ఇనుము లేదు",
      "coverage": "Non-ferrous metal"
    },
    {
      "question": "Steel volume is 60 cm³ and density is 8.4 g/cm³. Find mass.",
      "questionTe": "స్టీల్ ఘనపరిమాణం 8./cm³. ద్రవ్యరాశి ఎంత?",
      "options": [
        "0.50 kg",
        "0.66 kg",
        "2.50 kg",
        "0.35 kg"
      ],
      "optionsTe": [
        "సమాధానం: 0.50 kg",
        "సమాధానం: 0.66 kg",
        "సమాధానం: 2.50 kg",
        "సమాధానం: 0.35 kg"
      ],
      "correctAnswer": 0,
      "explanationEn": "8.4×60/1000 = 0.50 kg. Therefore, 0.50 kg is correct.",
      "explanationTe": "8.4×60/1000 = 0.50 kg. కాబట్టి సరైన సమాధానం 0.50 kg.",
      "coverage": "steel mass"
    }
  ],
  "p2-u23-t0": [
    {
      "question": "Which statement about Motion transducer is correct?",
      "questionTe": "చలన ట్రాన్స్‌డ్యూసర్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "measures height or volume of a material",
        "converts displacement or velocity to a signal",
        "converts temperature to voltage or resistance",
        "converts force to measurable electrical output"
      ],
      "optionsTe": [
        "పదార్థ ఎత్తు లేదా ఘనపరిమాణం కొలుస్తుంది",
        "స్థానభ్రంశం లేదా వేగాన్ని సంకేతంగా మారుస్తుంది",
        "ఉష్ణోగ్రతను వోల్టేజ్ లేదా నిరోధంగా మారుస్తుంది",
        "బలాన్ని విద్యుత్ అవుట్పుట్‌గా మారుస్తుంది"
      ],
      "correctAnswer": 1,
      "explanationEn": "Motion transducer: converts displacement or velocity to a signal",
      "explanationTe": "చలన ట్రాన్స్‌డ్యూసర్: స్థానభ్రంశం లేదా వేగాన్ని సంకేతంగా మారుస్తుంది",
      "coverage": "Motion transducer"
    },
    {
      "question": "Which fact applies to Level transducer?",
      "questionTe": "స్థాయి ట్రాన్స్‌డ్యూసర్కు వర్తించే సత్యం ఏది?",
      "options": [
        "measures height or volume of a material",
        "converts force to measurable electrical output",
        "converts temperature to voltage or resistance",
        "converts displacement or velocity to a signal"
      ],
      "optionsTe": [
        "పదార్థ ఎత్తు లేదా ఘనపరిమాణం కొలుస్తుంది",
        "బలాన్ని విద్యుత్ అవుట్పుట్‌గా మారుస్తుంది",
        "ఉష్ణోగ్రతను వోల్టేజ్ లేదా నిరోధంగా మారుస్తుంది",
        "స్థానభ్రంశం లేదా వేగాన్ని సంకేతంగా మారుస్తుంది"
      ],
      "correctAnswer": 0,
      "explanationEn": "Level transducer: measures height or volume of a material",
      "explanationTe": "స్థాయి ట్రాన్స్‌డ్యూసర్: పదార్థ ఎత్తు లేదా ఘనపరిమాణం కొలుస్తుంది",
      "coverage": "Level transducer"
    },
    {
      "question": "Which statement about Force transducer is correct?",
      "questionTe": "బల ట్రాన్స్‌డ్యూసర్కు సంబంధించిన ఏ ప్రకటన సరైనది?",
      "options": [
        "converts displacement or velocity to a signal",
        "measures height or volume of a material",
        "converts temperature to voltage or resistance",
        "converts force to measurable electrical output"
      ],
      "optionsTe": [
        "స్థానభ్రంశం లేదా వేగాన్ని సంకేతంగా మారుస్తుంది",
        "పదార్థ ఎత్తు లేదా ఘనపరిమాణం కొలుస్తుంది",
        "ఉష్ణోగ్రతను వోల్టేజ్ లేదా నిరోధంగా మారుస్తుంది",
        "బలాన్ని విద్యుత్ అవుట్పుట్‌గా మారుస్తుంది"
      ],
      "correctAnswer": 3,
      "explanationEn": "Force transducer: converts force to measurable electrical output",
      "explanationTe": "బల ట్రాన్స్‌డ్యూసర్: బలాన్ని విద్యుత్ అవుట్పుట్‌గా మారుస్తుంది",
      "coverage": "Force transducer"
    },
    {
      "question": "what is true of Temperature transducer?",
      "questionTe": "ఉష్ణోగ్రత ట్రాన్స్‌డ్యూసర్కు సంబంధించిన పరిస్థితిలో ఏది నిజం?",
      "options": [
        "converts displacement or velocity to a signal",
        "measures height or volume of a material",
        "converts temperature to voltage or resistance",
        "converts force to measurable electrical output"
      ],
      "optionsTe": [
        "స్థానభ్రంశం లేదా వేగాన్ని సంకేతంగా మారుస్తుంది",
        "పదార్థ ఎత్తు లేదా ఘనపరిమాణం కొలుస్తుంది",
        "ఉష్ణోగ్రతను వోల్టేజ్ లేదా నిరోధంగా మారుస్తుంది",
        "బలాన్ని విద్యుత్ అవుట్పుట్‌గా మారుస్తుంది"
      ],
      "correctAnswer": 2,
      "explanationEn": "Temperature transducer: converts temperature to voltage or resistance",
      "explanationTe": "ఉష్ణోగ్రత ట్రాన్స్‌డ్యూసర్: ఉష్ణోగ్రతను వోల్టేజ్ లేదా నిరోధంగా మారుస్తుంది",
      "coverage": "Temperature transducer"
    }
  ]
});
