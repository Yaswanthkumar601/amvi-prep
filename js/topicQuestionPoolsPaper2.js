// APPSC AMVI Paper-II topic question pools
// Source scope: officialSyllabus.js, Paper-II, 23 official topic units.

(function () {
  "use strict";

  const topicData = {
    "p2-u1": ["Closed system|A closed system has fixed mass and may exchange energy, not mass, across its boundary",
      "Open system|An open system exchanges both mass and energy across a control-volume boundary",
      "Thermodynamic properties|Pressure, temperature and specific volume define an equilibrium state",
      "Thermodynamic equilibrium|Mechanical, thermal and chemical equilibrium exist together",
      "Zeroth law|The Zeroth law provides the basis of temperature comparison",
      "First law|Heat minus work equals the change in internal energy for a closed-system process",
      "Second law|The Second law limits heat-to-work conversion and process direction",
      "Pure substance|A pure substance has uniform composition and may have one or more phases",
      "Mollier diagram|The h-s Mollier chart is used for steam expansion and state analysis",
      "Rankine cycle|Rankine uses pump, boiler, turbine and condenser"],
    "p2-u2": ["Otto cycle|Otto has constant-volume heat addition and is the air-standard SI model",
      "Diesel cycle|Diesel has constant-pressure heat addition and represents CI ideal operation",
      "Dual cycle|Dual cycle combines constant-volume and constant-pressure heat addition",
      "Mean effective pressure|MEP is indicated work divided by swept volume",
      "Diagram factor|Diagram factor compares actual indicated area with ideal area",
      "Thermal efficiency|Thermal efficiency is net work divided by heat supplied",
      "Air-standard analysis|It uses ideal-gas air and idealized cycle processes",
      "Stirling engine|Stirling is an external-heat closed regenerative engine",
      "Compression ratio|Compression ratio is total cylinder volume divided by clearance volume",
      "Cut-off ratio|Cut-off ratio is volume at end of Diesel heat addition divided by clearance volume"],
    "p2-u3": ["Gear nomenclature|Pitch circle, pitch, module and teeth are basic gear parameters",
      "Simple gear train|A simple train has one gear on each shaft",
      "Compound gear train|Compound gears share intermediate shafts",
      "Epicyclic gear train|A gear axis rotates with an arm around another axis",
      "Pitch circle|Pitch circles roll together without ideal slip",
      "Module|Module is pitch diameter divided by tooth number",
      "Gear ratio|Ideal ratio equals driven teeth divided by driver teeth",
      "Idler gear|An idler reverses direction without changing ideal ratio",
      "Train value|Train value is the tooth-number product relation",
      "Torque transmission|Ideal output torque is proportional to inverse speed ratio"],
    "p2-u4": ["Solid shaft|A solid shaft carries torque through a circular section",
      "Hollow shaft|A hollow shaft gives high torque capacity per unit weight",
      "Torsional shear stress|Torsional shear rises from zero at centre to maximum at surface",
      "Angular deflection|Uniform shaft twist is TL divided by GJ",
      "Bending moment|Transverse loading produces shaft bending moments",
      "Combined loading|Combined bending and torsion requires principal or shear stress analysis",
      "Polar moment|Polar moment J is πd4/32 for a solid circular shaft",
      "Principal stress|Principal stress combines normal and torsional stress components",
      "Keyways|Keyways reduce shaft section and require stress consideration",
      "Shaft coupling|A coupling transmits torque and can accommodate limited misalignment"],
    "p2-u5": ["Inclined plane|Limiting friction equals coefficient of friction times normal reaction",
      "Limiting friction|Limiting friction is the maximum friction before impending motion",
      "Angle of friction|The tangent of angle of friction equals the coefficient of friction",
      "Screw and nut friction|Thread torque includes load, mean radius and friction angle",
      "Square thread|Square-thread faces are normal to the screw axis",
      "Screw jack|A screw jack converts rotation to axial lifting",
      "Raising torque|Raising torque includes thread friction",
      "Lowering torque|A load may tend to unwind a screw unless braked",
      "Self-locking screw|A screw is self-locking if friction angle exceeds helix angle",
      "Screw efficiency|Efficiency is ideal work divided by actual work"],
    "p2-u6": ["Fire point|Fire point is the sustained-fuel-burning temperature",
      "Flash point|Flash point is the lowest temperature for brief vapor flash",
      "Calorific value|Calorific value is heat released per unit mass or volume",
      "Bomb calorimeter|A bomb calorimeter finds gross calorific value",
      "Octane number|Octane number expresses petrol knock resistance",
      "Cetane number|Cetane number expresses diesel ignition quality",
      "Stoichiometric ratio|Stoichiometric air supplies exactly complete-combustion oxygen",
      "Fuel volatility|Volatility affects vapor formation and cold starting",
      "Fuel viscosity|Viscosity affects flow and atomization",
      "Fuel density|Density converts volume flow to mass and energy"],
    "p2-u7": ["Single-cylinder engine|A single-cylinder engine has one power cylinder",
      "Multi-cylinder engine|Multiple cylinders distribute firing and smooth torque",
      "Pre-whirl chamber|A pre-whirl chamber controls air motion",
      "Combustion delay|Combustion delay includes physical and chemical delay",
      "Ignition delay|Ignition delay precedes detectable pressure rise",
      "Engine knocking|Knocking is abnormal rapid pressure rise",
      "Detonation|Detonation is end-gas autoignition in an SI engine",
      "Compression ignition|CI combustion starts after high-temperature compression",
      "Spark ignition|SI combustion starts with a timed spark",
      "Combustion chamber|Chamber shape controls mixing, turbulence and flame travel"],
    "p2-u8": ["Firing order|Firing order is the cylinder power-stroke sequence",
      "Piston crown|The piston crown faces combustion heat",
      "Piston skirt|The skirt guides the piston and resists thrust",
      "Compression ring|Compression rings seal gas and transfer heat",
      "Oil control ring|Oil rings meter lubricant and return excess oil",
      "Ring end gap|End gap permits thermal expansion",
      "Piston pin|The piston pin joins piston and connecting rod",
      "Piston temperature|Piston temperature is highest near the crown",
      "Ring groove|Ring grooves support and locate piston rings",
      "Piston material|Piston alloys balance strength, expansion and weight"],
    "p2-u9": ["Carburetor|A carburetor meters petrol and air",
      "Venturi metering|Venturi pressure lowers and draws fuel",
      "Petrol injection|Petrol injection uses injectors instead of a carburetor",
      "Port fuel injection|Port injection sprays fuel in the intake port",
      "Diesel injection|Diesel injection atomizes fuel into compressed air",
      "Fuel injector|The injector controls start, duration and spray",
      "Common rail|Common rail stores high-pressure fuel for injectors",
      "Fuel pump|The pump supplies fuel flow and pressure",
      "Fuel filter|The filter removes injector and pump contaminants",
      "Fuel tank|The tank stores fuel with venting and outlet provisions"],
    "p2-u10": ["Primary reciprocating force|Primary force varies once per crank revolution",
      "Secondary reciprocating force|Secondary force varies twice per crank revolution",
      "Reciprocating mass|Reciprocating mass includes piston and reciprocating rod parts",
      "Rotating mass|Rotating mass includes crank and rotating rod parts",
      "Counterweight|A counterweight offsets part of rotating and reciprocating imbalance",
      "Crankshaft balancing|Crankshaft mass is arranged for dynamic balance",
      "Balance factor|Balance factor sets the externally balanced reciprocating fraction",
      "Piston acceleration|Piston acceleration depends on crank angle and crank radius",
      "Inertia force|Inertia force is mass times piston acceleration",
      "Vibration control|Mounts and counterweights reduce transmitted engine vibration"],
    "p2-u11": ["Splash lubrication|Splash lubrication throws oil onto moving parts",
      "Pressure lubrication|Pressure lubrication sends oil through galleries",
      "Oil pump|The oil pump supplies lubricant flow and pressure",
      "Oil filter|The filter removes contaminants",
      "Oil cooler|The oil cooler limits lubricant temperature",
      "Radiator|The radiator rejects coolant heat",
      "Thermostat|The thermostat regulates coolant flow",
      "Water pump|The water pump circulates coolant",
      "Cooling fan|The fan increases radiator airflow at low vehicle speed",
      "Antifreeze coolant|Antifreeze protects coolant from freezing and corrosion"],
    "p2-u12": ["Clash gearbox|A clash gearbox engages gears with axial dog engagement",
      "Sliding mesh gearbox|Sliding-mesh gears move axially to select ratios",
      "Constant-mesh gearbox|Constant-mesh gears remain engaged and dog clutches select ratios",
      "Synchromesh unit|Synchromesh matches gear speed before engagement",
      "Synchronizer cone|A cone friction surface matches rotating speed",
      "Automatic transmission|Automatic transmission changes ratios without a clutch pedal",
      "Torque converter|A torque converter hydraulically transmits and multiplies torque",
      "Planetary gearset|Planetary elements provide compact ratios",
      "Hydraulic control|Hydraulic pressure operates transmission clutches and brakes",
      "Gear selector|The selector commands the desired ratio or mode"],
    "p2-u13": ["Propeller shaft|The propeller shaft transmits axle torque",
      "Universal joint|A universal joint permits angular shaft motion",
      "Slip joint|A slip joint permits axial driveline length change",
      "Differential housing|The housing contains final-drive and differential gears",
      "Bevel gears|Bevel gears change direction in the final drive",
      "Crown wheel|The crown wheel is the differential large bevel gear",
      "Pinion gear|The pinion meshes with the crown wheel",
      "Floating half-shaft|A floating shaft carries torque, not vehicle weight",
      "Axle bearing|Axle bearings support shaft and wheel loads",
      "Driveline alignment|Alignment minimizes vibration and universal-joint binding"],
    "p2-u14": ["Single-plate clutch|A single-plate clutch has one driven friction disc",
      "Multi-plate clutch|A multi-plate clutch uses several friction pairs",
      "Pressure plate|The pressure plate clamps the lining",
      "Clutch friction lining|Lining provides the torque interface",
      "Clutch pedal|The pedal operates the clutch release system",
      "Clutch bearing|The bearing relieves release pressure and load",
      "Axial clamping force|Axial clamp force sets normal friction force",
      "Bearing pressure|Bearing pressure is axial force divided by effective area",
      "Fluid clutch|A fluid clutch transmits torque hydrodynamically",
      "Release mechanism|Release mechanism disengages the clutch"],
    "p2-u15": ["Mechanical brake|Mechanical brakes use cables, levers or rods",
      "Hydraulic brake|Hydraulic brakes transmit pedal pressure through fluid",
      "Air brake|Air brakes use compressed air on heavy vehicles",
      "Brake drum|The drum is the rotating shoe rubbing surface",
      "Brake lining|Lining converts kinetic energy to heat",
      "Brake shoe|A shoe carries lining and is actuated against the drum",
      "Master cylinder|The master cylinder makes hydraulic pressure",
      "Brake valve|The valve directs and regulates brake pressure",
      "Brake adjustment|Adjustment maintains shoe clearance and pedal reserve",
      "ABS|ABS modulates brake pressure to prevent lockup"],
    "p2-u16": ["Ackermann steering|Ackermann steering gives common instantaneous-centre geometry",
      "Correct steering condition|Correct steering has wheel perpendiculars meeting near the same centre",
      "Steering arm|A steering arm transfers rack or pitman motion",
      "Steering linkage|Linkage connects steering gear to steering arms",
      "King pin|The king pin is the steering pivot axis",
      "Turning radius|Turning radius depends on wheelbase and maximum steering angle",
      "Inner wheel angle|The inner wheel turns through the larger angle",
      "Outer wheel angle|The outer wheel turns through the smaller angle",
      "Steering geometry|Camber, caster and toe interact with steering",
      "Steering lock|Lock limits wheel angle against interference"],
    "p2-u17": ["Battery|The battery stores and supplies DC",
      "Starter motor|The starter motor cranks the engine",
      "Delco electrical system|Delco-type systems integrate vehicle DC charging and starting",
      "Alternator|The alternator generates AC and rectifies it for charging",
      "Voltage regulator|The regulator controls alternator voltage",
      "Ignition coil|The coil steps low voltage to spark voltage",
      "Spark plug|The plug creates a timed electrode spark",
      "Wiring harness|The harness protects and organizes conductors",
      "Fuses|A fuse opens at excessive current",
      "Earth return circuit|The chassis or negative conductor completes the circuit"],
    "p2-u18": ["SI HC formation|SI HC comes from crevice, quench and incomplete oxidation",
      "SI CO formation|SI CO rises with rich mixture and incomplete oxidation",
      "SI NO formation|SI NO rises with high temperature and oxygen",
      "Diesel smoke|Diesel smoke is mainly soot under poor mixing or overload",
      "Diesel NOx|Diesel NOx rises with high temperature and oxygen",
      "Particulates|Particulates contain soot and adsorbed material",
      "Aldehydes|Aldehydes indicate incomplete oxidation",
      "Sulphur emissions|Sulphur in fuel contributes sulphate and odour emissions",
      "Transient operation|Rapid load or speed changes can raise emissions",
      "Emission standards|Standards set pollutant limits and test procedures"],
    "p2-u19": ["Vehicle compressor|The compressor raises refrigerant pressure and temperature",
      "Refrigerant|Refrigerant absorbs and rejects heat through phase change",
      "Expansion device|The expansion device lowers pressure before evaporation",
      "Evaporator|The evaporator absorbs cabin heat",
      "Condenser|The condenser rejects heat to ambient air",
      "Receiver-drier|The receiver-drier stores liquid and removes moisture",
      "Blower|The blower moves cabin air over the evaporator",
      "Cabin thermostat|The thermostat controls cooling at set temperature",
      "Refrigerant leak|A refrigerant leak reduces charge and cooling",
      "AC maintenance|Maintenance checks pressure, leaks and airflow"],
    "p2-u20": ["Camber|Camber is wheel tilt from vertical viewed frontally",
      "Caster|Caster is steering-axis fore-aft tilt viewed sideways",
      "King-pin inclination|King-pin inclination is inward tilt of the steering axis",
      "Toe-in|Toe-in makes the front wheel edges closer",
      "Toe-out|Toe-out makes rear wheel edges closer",
      "Included angle|Included angle combines camber and king-pin inclination",
      "Thrust angle|Thrust angle compares wheel thrust with vehicle centreline",
      "Alignment gauge|An alignment gauge measures wheel angles",
      "Turning geometry|Steering angles determine scrub and turn centre",
      "Tyre wear pattern|Toe or camber error causes feathered or edge wear"],
    "p2-u21": ["Tyre tread|Tread provides grip and channels water",
      "Tyre pressure|Correct pressure controls load, wear and rolling resistance",
      "Tyre rotation|Rotation promotes even tread wear",
      "Wheel balance|Balance prevents centrifugal vibration",
      "Puncture repair|A repair must stay within repairable tyre limits",
      "Retreading|Retreading requires a sound casing",
      "Traffic stop sign|A stop sign requires stop and give way",
      "Traffic speed limit|A speed limit sets the maximum permitted speed",
      "Seat-belt rule|Required occupants must wear restraints",
      "Right-of-way rule|Right-of-way rules decide priority"],
    "p2-u22": ["Crystal structure|Metal atoms occupy an ordered lattice",
      "Point imperfection|Vacancies and interstitial atoms disrupt a lattice",
      "Line dislocation|Dislocations control much crystal plastic deformation",
      "Ferrous metal|Ferrous metals have iron as principal constituent",
      "Non-ferrous metal|Non-ferrous metals do not have iron as principal constituent",
      "Carbon steel|Carbon steel controls iron and carbon composition",
      "Alloy steel|Alloy steel includes deliberate alloying elements",
      "Annealing|Annealing softens steel and relieves stress",
      "Quenching|Quenching rapidly hardens austenitized steel",
      "Tempering|Tempering reduces quench brittleness"],
    "p2-u23": ["Motion transducer|A motion transducer converts displacement or velocity",
      "Level transducer|A level transducer converts height to a signal",
      "Force transducer|A force transducer converts force or load",
      "Temperature transducer|A temperature transducer converts temperature",
      "Strain gauge|A strain gauge converts deformation to resistance change",
      "Open-loop control|An open-loop system acts without feedback",
      "Closed-loop control|A closed-loop system compares feedback with reference",
      "Sensor|A sensor measures the process variable",
      "Controller|A controller calculates corrective action",
      "Feedback element|A feedback element measures controlled output"]
  };

  const stems = [
    (name, partner) => `Which option correctly matches ${name} with the related ${partner} principle?`,
    (name, partner) => `A trainee is explaining ${name} and ${partner}. Which paired explanation is technically sound?`,
    (name, partner) => `During operation, which statement correctly relates ${name} to ${partner}?`,
    (name, partner) => `A technician is tracing a ${name} complaint. Which paired facts are useful and correct?`,
    (name, partner) => `When inspecting ${name}, which statement also correctly describes ${partner}?`,
    (name, partner) => `Which comparison accurately distinguishes the roles of ${name} and ${partner}?`,
    (name, partner) => `A measured condition concerns ${name}. Which option correctly interprets it alongside ${partner}?`,
    (name, partner) => `For a practical case involving ${name}, which paired statement should guide the decision?`,
    (name, partner) => `Which outcome and related principle correctly describe ${name} and ${partner}?`,
    (name) => `Choose the numerical result for the applied ${name} calculation.`
  ];
  const numericalTags = {
    "p2-u1": [5], "p2-u2": [5, 8], "p2-u3": [6], "p2-u4": [2],
    "p2-u5": [1], "p2-u6": [2], "p2-u7": [0], "p2-u10": [0, 8],
    "p2-u11": [5], "p2-u12": [5], "p2-u13": [0], "p2-u14": [0],
    "p2-u17": [0, 3], "p2-u19": [3], "p2-u20": [3, 4], "p2-u23": [2]
  };

  function numerical(key, tagIndex, repeat, name) {
    const n = repeat + 1;
    let value, unit, text, question;
    switch (key) {
      case "p2-u1": {
        const heat = n * 8, work = n * 3;
        value = heat - work; unit = "kJ";
        question = `A closed system receives ${heat} kJ of heat and performs ${work} kJ of work. Find its change in internal energy.`;
        text = `ΔU = Q - W = ${heat} - ${work} = ${value} kJ.`;
        break;
      }
      case "p2-u2": {
        if (tagIndex === 8) {
          const swept = 600 + n * 10, clearance = 50;
          value = (swept + clearance) / clearance;
          unit = ":1";
          question = `An engine has swept volume ${swept} cm³ and clearance volume ${clearance} cm³. Calculate its compression ratio.`;
          text = `Compression ratio = (Vs + Vc)/Vc = (${swept} + ${clearance})/${clearance} = ${value}:1.`;
        } else {
          const r = 6 + tagIndex + repeat;
          value = Math.round((1 - Math.pow(r, -0.4)) * 1000) / 10;
          unit = "%";
          question = `For an Otto cycle with compression ratio ${r} and γ = 1.4, calculate the air-standard efficiency.`;
          text = `For an Otto cycle with r = ${r} and γ = 1.4, η = 1 - r^(1-γ) ≈ ${value}%.`;
        }
        break;
      }
      case "p2-u3": {
        const a = 20 + tagIndex * 4, b = 40 + tagIndex * 5 + n;
        value = Math.round(b / a * 100) / 100; unit = "";
        question = `A driver gear has ${a} teeth and the driven gear has ${b} teeth. Find the driven-to-driver gear ratio.`;
        text = `Gear ratio = driven teeth/driver teeth = ${b}/${a} = ${value}.`;
        break;
      }
      case "p2-u4": {
        const d = 20 + tagIndex * 2, torque = n * 20, t = torque * 1000;
        value = Math.round(16 * t / (Math.PI * d ** 3) * 100) / 100; unit = "MPa";
        question = `A solid circular shaft of diameter ${d} mm transmits ${torque} N·m. Find its maximum torsional shear stress.`;
        text = `For torque ${torque} N·m = ${t} N·mm, τ = 16T/(πd³) ≈ ${value} MPa.`;
        break;
      }
      case "p2-u5": {
        const load = n * 100, mu = 0.1 + tagIndex * 0.01;
        value = Math.round(load * mu * 10) / 10; unit = "N";
        question = `A ${load} N block rests on a horizontal surface with coefficient of friction ${mu.toFixed(2)}. Find the limiting friction.`;
        text = `F = μN = ${mu.toFixed(2)} × ${load} = ${value} N.`;
        break;
      }
      case "p2-u6": {
        const mass = n * 10, heat = n * 440;
        value = heat / mass; unit = "kJ/g";
        question = `A ${mass} g fuel sample releases ${heat} kJ of heat. Calculate its calorific value.`;
        text = `Calorific value = heat/mass = ${heat}/${mass} = ${value} kJ/g.`;
        break;
      }
      case "p2-u7": {
        const d = 70 + tagIndex * 2 + n, l = 80 + tagIndex * 2;
        value = Math.round(Math.PI * d * d * l / 4000 * 100) / 100; unit = "cm³";
        question = `An engine cylinder has a bore of ${d} mm and a stroke of ${l} mm. Calculate its swept volume.`;
        text = `Vs = πd²l/4 = π × ${d}² × ${l}/4 = ${value} cm³.`;
        break;
      }
      case "p2-u8": { const stroke = 80 + tagIndex * 5, rpm = n * 100; value = Math.round(2 * stroke * rpm / 60 * 100) / 100; unit = "mm/s"; text = `Mean piston speed = 2LN/60 = 2 × ${stroke} × ${rpm}/60 = ${value} mm/s.`; break; }
      case "p2-u9": value = n * 2 * 4 / (n * 2); unit = "h"; text = `Time = tank volume/supply rate = ${n * 8}/${n * 2} = ${value} h.`; break;
      case "p2-u10": {
        const mass = Number((n * 0.1).toFixed(1)), radius = 0.05, omega = 100 + tagIndex * 10;
        value = Math.round(mass * radius * omega * omega * 10) / 10; unit = "N";
        question = `A reciprocating mass of ${mass} kg moves with crank radius ${radius} m and angular speed ${omega} rad/s. Estimate the primary inertia force using mrω².`;
        text = `F = mrω² = ${mass} × ${radius} × ${omega}² ≈ ${value} N.`;
        break;
      }
      case "p2-u11": {
        const mass = n * 2, dt = 10 + tagIndex;
        value = Math.round(mass * 4.2 * dt * 100) / 100; unit = "kJ";
        question = `${mass} kg of coolant (cp = 4.2 kJ/kg·K) is heated by ${dt} K. Find the heat absorbed.`;
        text = `Q = mcΔT = ${mass} × 4.2 × ${dt} = ${value} kJ.`;
        break;
      }
      case "p2-u12": {
        const inputRpm = 40 + tagIndex * 10, outputRpm = 5 + n * 5;
        value = Math.round(inputRpm / outputRpm * 100) / 100; unit = ":1";
        question = `A transmission input shaft turns at ${inputRpm} rpm and its output at ${outputRpm} rpm. Find the input-to-output speed ratio.`;
        text = `Ratio = input/output = ${inputRpm}/${outputRpm} = ${value}:1.`;
        break;
      }
      case "p2-u13": {
        const inputTorque = n * 50;
        value = inputTorque * 0.95; unit = "N·m";
        question = `A driveline transmits ${inputTorque} N·m with 95% torque efficiency. Find the output torque.`;
        text = `Output torque = ${inputTorque} × 0.95 = ${value} N·m.`;
        break;
      }
      case "p2-u14": {
        const radius = n * 100, clampForce = n * 50;
        value = 0.3 * radius * clampForce; unit = "N·mm";
        question = `A single-plate clutch has one friction surface, μ = 0.30, mean radius ${radius} mm, and clamp force ${clampForce} N. Find torque capacity.`;
        text = `T = μRF = 0.30 × ${radius} × ${clampForce} = ${value} N·mm.`;
        break;
      }
      case "p2-u15": value = n * 20 * n * 2; unit = "N"; text = `Applied force = pedal force × ratio = ${n * 20} × ${n * 2} = ${value} N.`; break;
      case "p2-u16": { const wb = 2600 + tagIndex * 100, tr = 1400 + tagIndex * 50; value = Math.round(wb / tr * 100) / 100; unit = ""; text = `The basic wheelbase-to-track ratio is ${wb}/${tr} = ${value}; this ratio alone does not replace Ackermann angle calculation.`; break; }
      case "p2-u17": {
        const voltage = 12, current = n * 2;
        value = voltage * current; unit = "W";
        const article = /^[aeiou]/i.test(name) ? "An" : "A";
        question = `${article} ${name.toLowerCase()} circuit operates at ${voltage} V and draws ${current} A. Find its electrical power.`;
        text = `P = VI = ${voltage} × ${current} = ${value} W.`;
        break;
      }
      case "p2-u18": value = Math.round(n * 0.5 * 10) / 10; unit = "% CO"; text = `The reported carbon-monoxide concentration is ${value}% CO.`; break;
      case "p2-u19": {
        const massFlow = n * 2, enthalpyChange = 250;
        value = massFlow * enthalpyChange; unit = "kJ/min";
        question = `An automotive AC system circulates ${massFlow} kg/min of refrigerant with an enthalpy change of ${enthalpyChange} kJ/kg. Find the cooling load.`;
        text = `Cooling load = ${massFlow} × ${enthalpyChange} = ${value} kJ/min.`;
        break;
      }
      case "p2-u20": {
        const track = 1500 + tagIndex * 20, toe = n * 2;
        value = Math.round(toe / (track / 1000) * 10) / 10; unit = "mm/m";
        question = `A vehicle has ${toe} mm toe difference across a ${track} mm track. Express toe per metre of track.`;
        text = `Toe per metre = ${toe}/(${track}/1000) = ${value} mm/m.`;
        break;
      }
      case "p2-u21": { const d = 700 + tagIndex * 10; value = Math.round(Math.PI * d / 1000 * 100) / 100; unit = "m"; text = `C = πD = π × ${d}/1000 ≈ ${value} m.`; break; }
      case "p2-u22": { const density = 7.8 + n * 0.1, volume = n * 10; value = Math.round(density * volume / 1000 * 100) / 100; unit = "kg"; text = `m = ρV = ${density.toFixed(1)} × ${volume}/1000 = ${value} kg.`; break; }
      default: {
        const input = 0.5 + n * 0.5, sensitivity = n * 2;
        value = input * sensitivity; unit = "mV";
        question = `A force transducer has sensitivity ${sensitivity} mV/V and receives ${input} V input. Find its output.`;
        text = `Output = sensitivity × input = ${sensitivity} × ${input} = ${value} mV.`;
      }
    }
    return { value, unit, text, question };
  }

  const pools = {};
  for (const [key, entries] of Object.entries(topicData)) {
    const pool = [];
    const tags = entries.map((entry) => entry.split("|"));

    for (let half = 0; half < 2; half += 1) {
      for (let j = 0; j < tags.length; j += 1) {
        for (let repeat = 0; repeat < 5; repeat += 1) {
          const style = half * 5 + repeat;
          const [name, fact] = tags[j];
          const partnerIndex = (j + repeat + 1 + half * 4) % tags.length;
          const [partner, partnerFact] = tags[partnerIndex];
          const pos = (j + style + half) % 4;
          let question, options, correctAnswer, explanationEn, explanationTe;

          const isNumerical =
            (style === 9 || style === 4) &&
            numericalTags[key] && numericalTags[key].includes(j);
          if (isNumerical) {
            const calc = numerical(key, j, repeat + half, name);
            const format = (v) =>
              `${Number.isInteger(v) ? v : Math.round(v * 100) / 100}${calc.unit === ":1" ? ":1" : calc.unit ? " " + calc.unit : ""}`;
            const correct = format(calc.value);
            const increment = Math.abs(calc.value) < 1 ? 0.1 : 10;
            const distractors = new Set([
              calc.value * 0.85,
              calc.value * 1.15,
              calc.value + increment,
              calc.value - increment,
              calc.value * 0.7,
              calc.value * 1.3,
              calc.value + increment * 2,
              calc.value - increment * 2
            ].map(format).filter(value => value !== correct));
            let offset = 1;
            while (distractors.size < 3) {
              const candidate = format(calc.value + increment * offset);
              if (candidate !== correct) {
                distractors.add(candidate);
              }
              offset++;
            }
            options = [...distractors].slice(0, 3);
            options.splice(pos, 0, correct);
            correctAnswer = pos;
            question = calc.question;
            explanationEn = `${calc.text} Therefore, ${options[pos]} is correct.`;
            explanationTe = `సరైన సమాధానం ${options[pos]}. లెక్క వివరంగా: ${calc.text}`;
          } else {
            question = stems[style === 9 ? 8 : style](name, partner);
            const distractorIndices = tags
              .map((_, index) => index)
              .filter((index) => index !== j && index !== partnerIndex);
            const wrongIndex = distractorIndices[(style + j) % distractorIndices.length];
            const otherIndex = distractorIndices[(style + j + 3) % distractorIndices.length];
            const [wrongName, wrongFact] = tags[wrongIndex];
            const [otherName, otherFact] = tags[otherIndex];
            const correct = `${name}: ${fact}. ${partner}: ${partnerFact}.`;
            options = [
              `${name}: ${fact}. ${partner}: ${wrongFact}.`,
              `${name}: ${otherFact}. ${partner}: ${partnerFact}.`,
              `${name}: ${wrongFact}. ${partner}: ${otherFact}.`
            ];
            options.splice(pos, 0, correct);
            correctAnswer = pos;
            explanationEn = `${name}: ${fact}. ${partner}: ${partnerFact} The other options assign a true topic fact to the wrong concept.`;
            explanationTe = `సరైన జత: ${name} — ${fact}; ${partner} — ${partnerFact} ఇతర ఎంపికల్లో సరైన విషయాలను తప్పు అంశాలకు జతచేశారు.`;
          }
          pool.push({
            question,
            options,
            correctAnswer,
            explanationEn,
            explanationTe,
            coverage: name
          });
        }
      }
    }
    pools[key + "-t0"] = pool;
  }

  globalThis.AMVI_TOPIC_QUESTION_POOLS =
    globalThis.AMVI_TOPIC_QUESTION_POOLS || {};
  Object.assign(globalThis.AMVI_TOPIC_QUESTION_POOLS, pools);
})();
