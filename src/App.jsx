import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Wrench, Cpu, ShieldAlert, Search, Upload, CheckCircle2, AlertTriangle,
  Zap, Tv, Wind, Flame, Battery, Laptop, Smartphone, Fan, Droplets,
  ChevronRight, ChevronDown, ArrowRight, ArrowLeft, FileText, Printer,
  MessageSquare, Send, Sparkles, Eye, BookOpen, ShieldCheck, History,
  Info, X, Plus, Trash2, Globe, Sliders, AlertOctagon, RefreshCw,
  Image as ImageIcon, Check, Menu, Layers, Terminal, Activity, Sun, Moon,
  HelpCircle, Compass, Lock
} from 'lucide-react';

// ============================================================================
// 1. BILINGUAL DICTIONARY (ENGLISH & BANGLA)
// ============================================================================

const TRANSLATIONS = {
  en: {
    brand: "FixMate AI",
    title: "Universal AI Device Troubleshooting & Repair Assistant",
    tagline: "Your Universal AI Repair Assistant.",
    slogan: "Describe the Problem. Discover the Fault. Find the Solution.",
    navHome: "Home",
    navDiagnose: "Diagnose Device",
    navGuides: "Repair Guides",
    navErrorCode: "Error Codes",
    navHistory: "History",
    navAbout: "About",
    navTechnicians: "Find Technicians",
    getStarted: "Get Started",
    heroHeadline: "Your Device Deserves a Second Chance.",
    heroSupport: "Find out what's wrong with your device. Get AI-powered troubleshooting guidance and discover the next step.",
    primaryCta: "Diagnose My Device",
    secondaryCta: "Explore Repair Guides",
    quickPanelTitle: "What device do you need help with?",
    quickPanelSub: "Select a device below to start a guided, beginner-friendly AI diagnosis in seconds.",
    safetyBanner: "Safety First: If you see smoke, sparks, burning smell, electric shock, or gas leakage—stop using the device immediately and disconnect power only if safe.",
    footerCopy: "© 2026 FixMate AI. All rights reserved.",
    teamCredit: "Developed by Team ELITE"
  },
  bn: {
    brand: "FixMate AI",
    title: "সর্বজনীন এআই ডিভাইস ট্রাবলশুটিং ও রিপেয়ার অ্যাসিস্ট্যান্ট",
    tagline: "আপনার সর্বজনীন এআই রিপেয়ার অ্যাসিস্ট্যান্ট।",
    slogan: "সমস্যা বর্ণনা করুন। ত্রুটি খুঁজুন। সমাধান পান।",
    navHome: "হোম",
    navDiagnose: "ডিভাইস ডায়াগনোসিস",
    navGuides: "রিপেয়ার গাইড",
    navErrorCode: "এরর কোড",
    navHistory: "হিস্ট্রি",
    navAbout: "সম্পর্কে",
    navTechnicians: "টেকনিশিয়ান খুঁজুন",
    getStarted: "শুরু করুন",
    heroHeadline: "আপনার ডিভাইসটি একটি দ্বিতীয় সুযোগ পাওয়ার যোগ্য।",
    heroSupport: "আপনার ডিভাইসে কী সমস্যা হয়েছে তা জানুন। এআই-চালিত ট্রাবলশুটিং নির্দেশনা পান এবং নিরাপদ পরবর্তী পদক্ষেপ খুঁজুন।",
    primaryCta: "আমার ডিভাইস ডায়াগনোসিস করুন",
    secondaryCta: "রিপেয়ার গাইড দেখুন",
    quickPanelTitle: "কোন ডিভাইসটির জন্য আপনার সাহায্য প্রয়োজন?",
    quickPanelSub: "কয়েক সেকেন্ডের মধ্যে সহজ এআই ডায়াগনোসিস শুরু করতে নিচের যেকোনো ডিভাইস বেছে নিন।",
    safetyBanner: "সুরক্ষা প্রথম: ধোঁয়া, স্পার্ক, পোড়া গন্ধ, বৈদ্যুতিক শক বা গ্যাস লিক হলে অবিলম্বে ডিভাইস ব্যবহার বন্ধ করুন এবং নিরাপদ হলে পাওয়ার সংযোগ বিচ্ছিন্ন করুন।",
    footerCopy: "© 2026 FixMate AI. সর্বস্বত্ব সংরক্ষিত।",
    teamCredit: "Developed by Team ELITE"
  }
};
// 2. DEVICE CATEGORIES, SYMPTOM PRESETS, ERROR CODES & REPAIR GUIDES
// ============================================================================

const QUICK_DEVICES = [
  { id: 'tv', name: 'Television', bn: 'à¦Ÿà§‡à¦²à¦¿à¦­à¦¿à¦¶à¦¨', icon: Tv, brands: ['Samsung', 'LG', 'Sony', 'Walton', 'TCL', 'Hisense', 'Xiaomi', 'Other'] },
  { id: 'fridge', name: 'Refrigerator', bn: 'à¦°à§‡à¦«à§à¦°à¦¿à¦œà¦¾à¦°à§‡à¦Ÿà¦° (à¦«à§à¦°à¦¿à¦œ)', icon: Wind, brands: ['Samsung', 'LG', 'Walton', 'Singer', 'Whirlpool', 'Hitachi', 'Sharp', 'Other'] },
  { id: 'ac', name: 'Air Conditioner', bn: 'à¦à¦¯à¦¼à¦¾à¦° à¦•à¦¨à§à¦¡à¦¿à¦¶à¦¨à¦¾à¦° (à¦à¦¸à¦¿)', icon: Wind, brands: ['Daikin', 'Gree', 'LG', 'Samsung', 'General', 'Carrier', 'Midea', 'Walton', 'Other'] },
  { id: 'washing', name: 'Washing Machine', bn: 'à¦“à¦¯à¦¼à¦¾à¦¶à¦¿à¦‚ à¦®à§‡à¦¶à¦¿à¦¨', icon: RefreshCw, brands: ['Samsung', 'LG', 'Whirlpool', 'Bosch', 'Haier', 'Walton', 'Sharp', 'Other'] },
  { id: 'laptop', name: 'Laptop / Computer', bn: 'à¦²à§à¦¯à¦¾à¦ªà¦Ÿà¦ª / à¦•à¦®à§à¦ªà¦¿à¦‰à¦Ÿà¦¾à¦°', icon: Laptop, brands: ['Dell', 'HP', 'Lenovo', 'Apple', 'Asus', 'Acer', 'MSI', 'Custom PC', 'Other'] },
  { id: 'mobile', name: 'Mobile Phone', bn: 'à¦®à§‹à¦¬à¦¾à¦‡à¦² à¦«à§‹à¦¨', icon: Smartphone, brands: ['Samsung', 'Apple iPhone', 'Xiaomi', 'Realme', 'Oppo', 'Vivo', 'Google Pixel', 'Other'] },
  { id: 'fan', name: 'Fan', bn: 'à¦«à§à¦¯à¦¾à¦¨', icon: Fan, brands: ['BRB', 'Walton', 'Click', 'Super Star', 'Havells', 'Orient', 'Panasonic', 'Other'] },
  { id: 'pump', name: 'Water Pump', bn: 'à¦“à¦¯à¦¼à¦¾à¦Ÿà¦¾à¦° à¦ªà¦¾à¦®à§à¦ª', icon: Droplets, brands: ['Pedrollo', 'Gazi', 'RFL', 'Crompton', 'KSB', 'Marquis', 'Other'] },
  { id: 'microwave', name: 'Microwave / Oven', bn: 'à¦®à¦¾à¦‡à¦•à§à¦°à§‹à¦“à¦¯à¦¼à§‡à¦­ / à¦“à¦­à§‡à¦¨', icon: Flame, brands: ['Samsung', 'LG', 'Panasonic', 'Sharp', 'Miyako', 'Walton', 'Philips', 'Other'] },
  { id: 'ups', name: 'UPS / Inverter', bn: 'à¦‡à¦‰à¦ªà¦¿à¦à¦¸ / à¦‡à¦¨à¦­à¦¾à¦°à§à¦Ÿà¦¾à¦°', icon: Battery, brands: ['APC', 'Rahimafrooz', 'Luminous', 'Microtek', 'Walton', 'Prolink', 'Other'] },
  { id: 'other', name: 'Other Devices', bn: 'à¦…à¦¨à§à¦¯à¦¾à¦¨à§à¦¯ à¦¡à¦¿à¦­à¦¾à¦‡à¦¸', icon: Cpu, brands: ['Custom / Unlisted'] }
];

const SYMPTOM_CHIPS = [
  { id: 'no_power', en: 'Device does not turn on.', bn: 'à¦¡à¦¿à¦­à¦¾à¦‡à¦¸ à¦šà¦¾à¦²à§ à¦¹à¦šà§à¦›à§‡ à¦¨à¦¾à¥¤' },
  { id: 'not_working', en: 'Device turns on but does not work.', bn: 'à¦¡à¦¿à¦­à¦¾à¦‡à¦¸ à¦šà¦¾à¦²à§ à¦¹à¦¯à¦¼ à¦•à¦¿à¦¨à§à¦¤à§ à¦•à¦¾à¦œ à¦•à¦°à§‡ à¦¨à¦¾à¥¤' },
  { id: 'noise', en: 'Unusual noise.', bn: 'à¦…à¦¸à§à¦¬à¦¾à¦­à¦¾à¦¬à¦¿à¦• à¦¶à¦¬à§à¦¦ à¦¹à¦šà§à¦›à§‡à¥¤' },
  { id: 'overheating', en: 'Overheating.', bn: 'à¦…à¦¤à¦¿à¦°à¦¿à¦•à§à¦¤ à¦—à¦°à¦® à¦¹à¦¯à¦¼à§‡ à¦¯à¦¾à¦šà§à¦›à§‡à¥¤' },
  { id: 'leakage', en: 'Water leakage.', bn: 'à¦ªà¦¾à¦¨à¦¿ à¦šà§à¦à¦‡à¦¯à¦¼à§‡ à¦ªà¦¡à¦¼à¦›à§‡à¥¤' },
  { id: 'display', en: 'Display problem.', bn: 'à¦¡à¦¿à¦¸à¦ªà§à¦²à§‡ à¦¬à¦¾ à¦¸à§à¦•à§à¦°à¦¿à¦¨à§‡ à¦¸à¦®à¦¸à§à¦¯à¦¾à¥¤' },
  { id: 'error_code', en: 'Error code.', bn: 'à¦à¦°à¦° à¦•à§‹à¦¡ à¦¦à§‡à¦–à¦¾à¦šà§à¦›à§‡à¥¤' },
  { id: 'intermittent', en: 'Intermittent operation.', bn: 'à¦®à¦¾à¦à§‡ à¦®à¦¾à¦à§‡ à¦¬à¦¨à§à¦§ à¦¹à¦¯à¦¼à§‡ à¦¯à¦¾à¦¯à¦¼à¥¤' },
  { id: 'other', en: 'Other problem.', bn: 'à¦…à¦¨à§à¦¯à¦¾à¦¨à§à¦¯ à¦¸à¦®à¦¸à§à¦¯à¦¾à¥¤' }
];

const FOLLOWUP_QUESTIONS = {
  fridge: [
    { q: 'Is the interior light turning on when you open the door?', options: ['Yes, light works', 'No, light is off', 'Not sure'] },
    { q: 'Can you hear a gentle hum or periodic clicking from the back?', options: ['Steady humming', 'Clicks every few minutes', 'Completely silent', 'Not sure'] },
    { q: 'Is the freezer compartment still cold or freezing?', options: ['Yes, freezer is cold', 'Slightly cool only', 'Completely warm'] }
  ],
  ac: [
    { q: 'Is the indoor unit blowing air?', options: ['Yes, blowing room-temp air', 'Weak airflow', 'Not running at all'] },
    { q: 'Is the outdoor unit fan/compressor running outside?', options: ['Yes, running', 'Outdoor unit is off', 'Cannot check safely'] },
    { q: 'Is there any water dripping indoors or a blinking light?', options: ['Dripping water', 'Blinking code/LED', 'Neither'] }
  ],
  washing: [
    { q: 'Does water fill into the drum when starting a cycle?', options: ['Yes, fills normally', 'Fills very slowly', 'No water enters'] },
    { q: 'Does water stay trapped inside the drum at the end?', options: ['No, drains fine', 'Yes, standing water', 'Not sure'] }
  ],
  tv: [
    { q: 'What is the power indicator light doing?', options: ['Solid red/white', 'Blinking', 'Completely off'] },
    { q: 'Can you hear sound even though the screen is dark?', options: ['Yes, sound works', 'No sound either', 'Not sure'] }
  ],
  default: [
    { q: 'Have you tested the wall outlet or charger with another working device?', options: ['Yes, power source works', 'Not tested yet', 'Battery powered'] },
    { q: 'How did the problem begin?', options: ['Suddenly after power surge/outage', 'Gradually over time', 'After a drop or moisture exposure', 'Unsure'] }
  ]
};

const ERROR_CODE_DATABASE = [
  {
    code: '4E',
    brand: 'Samsung',
    category: 'Washing Machine',
    meaning: 'Water Supply Error â€” The washer did not detect sufficient water entering the drum within the expected time window.',
    causes: [
      'Water supply faucet is turned off or water pressure is very low.',
      'Kinked or bent rubber water inlet hose behind the machine.',
      'Debris or sediment clogging the small mesh filter at the water inlet valve.',
      'Faulty water inlet valve or water level sensor (requires technician testing).'
    ],
    safeChecks: [
      'Confirm the water tap connected to the washing machine is fully open.',
      'Check behind the machine for any pinched or sharply bent hoses.',
      'Turn off the tap, unscrew the inlet hose at the back, and gently rinse the small mesh screen.'
    ],
    nextStep: 'If water pressure is good and the mesh filter is clear, contact a qualified appliance technician to test the inlet valve.'
  },
  {
    code: 'CH05',
    brand: 'LG',
    category: 'Air Conditioner',
    meaning: 'Indoor-to-Outdoor Communication Error â€” The indoor control unit is not receiving a valid signal from the outdoor inverter unit.',
    causes: [
      'Loose, corroded, or damaged communication wire between indoor and outdoor units.',
      'Outdoor unit power supply interruption or tripped breaker.',
      'Outdoor inverter PCB power or communication circuit fault.'
    ],
    safeChecks: [
      'Turn off the AC with the remote and switch off the dedicated AC breaker for 5 minutes to reset.',
      'Look visually (without touching wires) for loose conduit or rodent damage along external cables.'
    ],
    nextStep: 'Requires a certified HVAC technician to safely test communication voltages and inspect the outdoor PCB.'
  },
  {
    code: 'U4',
    brand: 'Daikin',
    category: 'Air Conditioner',
    meaning: 'Transmission Error Between Indoor and Outdoor Units â€” Interruption on the F1/F2 control signal line.',
    causes: [
      'Disconnected or damaged F1/F2 transmission wiring.',
      'Outdoor unit power disconnected.',
      'Defective indoor or outdoor control board.'
    ],
    safeChecks: [
      'Check whether the outdoor unit circuit breaker has tripped.',
      'Perform a 5-minute power reset at the main AC isolator switch.'
    ],
    nextStep: 'Have a qualified HVAC technician measure continuity on the transmission line and inspect control boards.'
  },
  {
    code: 'E0',
    brand: 'Philips / Midea',
    category: 'Microwave / Oven',
    meaning: 'Incompatible or Missing Cookware (Induction Cooktop) â€” No magnetic pan detected over the heating zone.',
    causes: [
      'Using aluminum, glass, ceramic, or non-magnetic stainless steel cookware.',
      'Pan base diameter is too small or placed off-center.',
      'Internal pan-sensing circuit fault.'
    ],
    safeChecks: [
      'Verify a magnet sticks firmly to the flat bottom of your cookware.',
      'Center the pot directly inside the marked cooking ring.'
    ],
    nextStep: 'If verified magnetic cookware still shows E0, internal high-voltage electronics require technician inspection.'
  }
];

const REPAIR_GUIDES = [
  {
    slug: 'fridge-running-not-cooling',
    category: 'Refrigerator',
    title: 'Refrigerator Running But Not Cooling Properly',
    symptoms: ['Interior light works, but fridge compartment feels warm', 'Compressor hums or clicks periodically', 'Frost buildup on back freezer wall'],
    causes: [
      'Dust-clogged condenser coils restricting heat release',
      'Temperature dial accidentally set to minimum or Demo mode',
      'Evaporator fan obstruction or defrost system failure',
      'Compressor start relay or sealed refrigerant system fault'
    ],
    safeChecks: [
      'Check temperature controls to make sure Demo/Showroom mode is off.',
      'Leave at least 2â€“3 inches of air space behind and beside the fridge.',
      'Unplug the fridge and gently vacuum dust from accessible rear or bottom vents.'
    ],
    tools: ['Digital Thermometer', 'Soft Brush / Vacuum', 'Multimeter & Clamp Meter (Technician)'],
    proNeeded: 'If the compressor clicks repeatedly without starting, or runs hot with zero cooling, call a certified refrigeration technician.'
  },
  {
    slug: 'led-tv-sound-no-picture',
    category: 'Television',
    title: 'LED TV Has Sound But Black Screen',
    symptoms: ['Audio plays normally from speakers', 'Remote changes channels/volume', 'Screen remains dark or dimly lit'],
    causes: [
      'Failed LED backlight strip inside the panel assembly',
      'Backlight LED driver circuit fault on the power board',
      'T-Con board or loose internal display ribbon cable'
    ],
    safeChecks: [
      'Turn on the TV in a dim room and hold a phone flashlight close to the screen at an angle.',
      'If you see faint moving silhouettes, the LCD image works and the backlight system has likely failed.'
    ],
    tools: ['Phone Flashlight', 'LED Backlight Tester (Technician)', 'ESD Mat & Suction Cups (Technician)'],
    proNeeded: 'Opening a TV exposes high-voltage power supply capacitors and fragile LCD glass. Always use a qualified TV technician.'
  },
  {
    slug: 'laptop-not-charging-or-booting',
    category: 'Laptop / Computer',
    title: 'Laptop Plugged In But Not Charging or Turning On',
    symptoms: ['Charging LED off or blinking', 'Power button shows no response', 'Adapter brick feels completely cold'],
    causes: [
      'Faulty wall outlet, loose AC power cord, or failed charger adapter',
      'Lint or debris inside the USB-C / barrel charging port',
      'Embedded controller (EC) static lockup or degraded battery',
      'Motherboard charging IC fault'
    ],
    safeChecks: [
      'Test the wall outlet with another device and firmly reseat the charger cables.',
      'Inspect the charging port with a flashlight for dust or bent pins (power disconnected).',
      'Hold the power button for 20 seconds with charger unplugged to perform a hard static discharge, then reconnect.'
    ],
    tools: ['Flashlight', 'Known-Good Compatible Charger', 'USB-C Power Meter / Multimeter (Technician)'],
    proNeeded: 'If a verified working charger produces no power or signs of life, seek motherboard-level repair service.'
  },
  {
    slug: 'ups-inverter-short-backup',
    category: 'UPS / Inverter',
    title: 'UPS / Inverter Beeps Continuously or Shuts Off Immediately',
    symptoms: ['Continuous alarm tone during power cuts', 'Connected devices turn off instantly when mains power fails', 'Battery bar drops rapidly'],
    causes: [
      'Aged battery with high internal resistance (sulfation)',
      'Connected appliance load exceeds the UPS wattage rating',
      'Loose or corroded external battery terminal clamps',
      'Internal inverter charging circuit fault'
    ],
    safeChecks: [
      'Unplug high-wattage appliances (heaters, irons, laser printers) from backup outlets.',
      'Check that cooling vents are clear of dust and walls.',
      'Visually inspect battery terminals for corrosion without touching bare metal with wet hands.'
    ],
    tools: ['Digital Multimeter', 'Battery Load Tester (Technician)'],
    proNeeded: 'If the battery fails to hold charge after 12 hours of charging with light load, have a technician test battery health and charging voltage.'
  }
];

const SAMPLE_INITIAL_REPORT = {
  id: 'rep-sample-01',
  date: '2026-11-27',
  isDemo: true,
  device: 'Samsung Refrigerator',
  brand: 'Samsung',
  model: 'RT34',
  problemSummary: 'Refrigerator interior light turns on and compressor hums briefly, but neither the freezer nor the fresh food compartment is cooling.',
  observations: [
    'Interior light illuminates normally when door opens.',
    'Periodic clicking or humming heard near the lower rear compartment.',
    'Warm air inside both compartments.'
  ],
  possibleFaults: [
    {
      name: 'Compressor Start Relay / Overload Protector Fault',
      uncertainty: 'High possibility',
      whyPossible: 'When a start relay fails or overheats, the compressor attempts to start, draws high current, and trips the thermal overload protector every few minutes.',
      supportingSymptoms: ['Interior power present', 'Clicking sound from compressor area', 'No cooling'],
      missingEvidence: ['Resistance measurement across compressor terminals', 'Inverter PCB status blink code (if inverter model)']
    },
    {
      name: 'Evaporator Airflow or Defrost System Blockage',
      uncertainty: 'Medium possibility',
      whyPossible: 'If ice blocks the evaporator coil or the circulation fan fails, cold air cannot reach the compartments even when the compressor runs.',
      supportingSymptoms: ['Device appears powered on without cooling'],
      missingEvidence: ['Confirmation of whether freezer back wall has heavy frost buildup']
    },
    {
      name: 'Sealed Refrigerant Leak or Compressor Mechanical Wear',
      uncertainty: 'Low possibility',
      whyPossible: 'If the compressor runs continuously without overheating or clicking yet produces zero cooling, low refrigerant charge may be present.',
      supportingSymptoms: ['Compressor running without temperature drop'],
      missingEvidence: ['Manifold pressure / suction line temperature check by HVAC technician']
    }
  ],
  safeChecks: [
    'Unplug the refrigerator for 10 minutes to let the thermal protector cool and reset, then plug directly into a wall outlet.',
    'Verify the temperature control is not set to Demo/Off mode.',
    'Ensure at least 2â€“3 inches of clearance behind the cabinet and gently vacuum visible dust from rear vents.'
  ],
  technicalDetails: {
    toolsAndParts: [
      'Digital Multimeter & Clamp Ammeter (Technician)',
      'PTC Start Relay / Overload Assembly (inspect before replacing)',
      'Evaporator Fan Motor or Defrost Sensor (only if testing confirms fault)'
    ]
  },
  nextAction: {
    type: 'technician_required',
    label: 'Recommended Next Action: Perform Safe External Checks, Then Contact a Technician',
    guidance: 'Complete the 3 safe external checks above. If clicking or warm temperatures persist, schedule a qualified refrigeration technician to test the start relay, compressor windings, and control board.'
  },
  safetyWarnings: [
    'Always unplug the refrigerator before inspecting rear vents or cleaning dust.',
    'Never cut, bend, or puncture copper refrigerant tubing.',
    'Do not touch exposed electrical terminals near the compressor while plugged in.'
  ]
};

// ============================================================================
// 3. GEMINI API INTEGRATION WITH SCHEMA VALIDATION & HONEST DEMO FALLBACK
// ============================================================================

const fetchWithBackoff = async (url, options, retries = 3, delay = 1000) => {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, options);
      if (!res.ok) {
        if (res.status === 429 || res.status >= 500) throw new Error(`HTTP ${res.status}`);
        throw new Error(`API Error ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      if (i === retries - 1) throw err;
      await new Promise((r) => setTimeout(r, delay * Math.pow(2, i)));
    }
  }
};

const VALID_UNCERTAINTY = [
  'High possibility',
  'Medium possibility',
  'Low possibility',
  'Insufficient information'
];

const validateReportPayload = (data) => {
  if (!data || typeof data !== 'object') return false;
  if (typeof data.problemSummary !== 'string' || !data.problemSummary.trim()) return false;
  if (!Array.isArray(data.possibleFaults) || data.possibleFaults.length === 0) return false;
  if (!Array.isArray(data.safeChecks)) return false;
  if (!Array.isArray(data.safetyWarnings)) return false;

  data.observations = Array.isArray(data.observations) ? data.observations.map(String) : [];
  data.possibleFaults = data.possibleFaults.map((f) => ({
    name: String(f?.name || 'Potential Fault Hypothesis'),
    uncertainty: VALID_UNCERTAINTY.includes(f?.uncertainty) ? f.uncertainty : 'Medium possibility',
    whyPossible: String(f?.whyPossible || 'Requires hands-on measurement to verify.'),
    supportingSymptoms: Array.isArray(f?.supportingSymptoms) ? f.supportingSymptoms.map(String) : [],
    missingEvidence: Array.isArray(f?.missingEvidence) ? f.missingEvidence.map(String) : []
  }));
  data.technicalDetails = {
    toolsAndParts: Array.isArray(data?.technicalDetails?.toolsAndParts)
      ? data.technicalDetails.toolsAndParts.map(String)
      : ['Calibrated Multimeter (Technician)', 'Manufacturer Service Documentation']
  };
  data.nextAction = {
    type: ['safe_check', 'technician_required', 'stop_using'].includes(data?.nextAction?.type)
      ? data.nextAction.type
      : 'technician_required',
    label: String(data?.nextAction?.label || 'Recommended Next Action'),
    guidance: String(
      data?.nextAction?.guidance ||
        'Begin with safe external checks and consult a qualified technician if the issue persists.'
    )
  };
  return true;
};

const generateDemoReport = ({ deviceName, brand, model, age, problemText, errorCode, notes, answers, image }) => {
  const combined = `${problemText} ${notes} ${Object.values(answers || {}).join(' ')}`.toLowerCase();
  const isDanger = ['smoke', 'spark', 'burning', 'shock', 'gas leak', 'overheating', 'à¦§à§‹à¦à¦¯à¦¼à¦¾', 'à¦¸à§à¦ªà¦¾à¦°à§à¦•', 'à¦ªà§‹à¦¡à¦¼à¦¾', 'à¦¶à¦•'].some(
    (w) => combined.includes(w)
  );

  const observations = [
    `Selected device: ${brand ? brand + ' ' : ''}${deviceName}${model ? ` (Model: ${model})` : ''}${age ? `, Age: ${age}` : ''}.`,
    `Reported symptom: "${problemText.trim() || 'Visual inspection requested.'}".`
  ];
  if (errorCode) observations.push(`Reported error code: ${errorCode.toUpperCase()}.`);
  if (notes) observations.push(`Additional notes: ${notes.trim()}.`);
  Object.entries(answers || {}).forEach(([q, a]) => {
    if (a) observations.push(`${q} â†’ ${a}`);
  });
  if (image) {
    observations.push('1 photograph attached. Demonstration Mode cannot run live computer vision without an active Gemini API key.');
  }

  return {
    id: `rep-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    isDemo: true,
    device: `${brand ? brand + ' ' : ''}${deviceName}`,
    brand: brand || 'Unspecified',
    model: model || 'Unspecified',
    problemSummary: isDanger
      ? `Safety-priority issue reported for ${deviceName}: "${problemText.trim()}". Stop using the device immediately and disconnect power only if safe to do so.`
      : `Demonstration Mode analysis for ${deviceName}: "${problemText.trim()}". Remote symptoms alone cannot confirm an internal fault without physical testing.`,
    observations,
    possibleFaults: [
      {
        name: 'Power Input, Cable, or Protective Cutoff Issue',
        uncertainty: 'High possibility',
        whyPossible: 'Loose external connections, tripped breakers, or internal thermal/overcurrent protection frequently interrupt normal operation.',
        supportingSymptoms: [problemText.trim() || 'Device malfunction'],
        missingEvidence: ['Confirmed wall outlet voltage', 'Status of indicator LEDs or internal fuse continuity']
      },
      {
        name: 'Wearable Component, Sensor, or Actuator Degradation',
        uncertainty: 'Medium possibility',
        whyPossible: 'Motors, heating elements, relays, or temperature sensors gradually degrade over service life.',
        supportingSymptoms: ['Incomplete or degraded operation'],
        missingEvidence: ['Component resistance or signal measurement by a qualified technician']
      },
      {
        name: 'Ventilation, Filter, or Setup Condition',
        uncertainty: 'Insufficient information',
        whyPossible: 'Blocked airflow, clogged filters, or incorrect mode settings can cause protective shutdowns without permanent part failure.',
        supportingSymptoms: ['Symptom observed during normal use'],
        missingEvidence: ['Visual check of vents, filters, and control panel settings']
      }
    ],
    safeChecks: isDanger
      ? [
          'Stop using the device immediately and keep people away.',
          'Switch off power at the wall socket or main circuit breaker ONLY if you can reach it safely without touching damaged cords or water.',
          'Do not open the device or attempt DIY electrical repairs.'
        ]
      : [
          'Verify the wall power outlet works with another known-working device.',
          'Check external power cords, plugs, and air vents for loose connections or dust blockage.',
          'Record any exact error codes or blinking light patterns shown on the display.'
        ],
    technicalDetails: {
      toolsAndParts: [
        'Digital Multimeter (Technician use only)',
        'Manufacturer Service Manual for exact model tolerances',
        'Inspect fuses, relays, and sensors before ordering replacement parts'
      ]
    },
    nextAction: {
      type: isDanger ? 'stop_using' : 'technician_required',
      label: isDanger
        ? 'Stop Using Device Immediately & Contact a Professional'
        : 'Perform Safe Initial Checks, Then Consult a Qualified Technician',
      guidance: isDanger
        ? 'Do not power the device back on until a licensed technician inspects the wiring and internal components.'
        : 'Try the safe external checks first. If the problem continues, share this report with a qualified technician for hands-on testing.'
    },
    safetyWarnings: [
      'Never touch exposed live wires or work inside plugged-in equipment.',
      'Never open microwave high-voltage sections, inverter AC high-voltage DC circuits, or handle refrigerants without certification.',
      'Demonstration Mode Notice: No live AI API key is configured, so this structured fallback is displayed rather than live AI inference.'
    ]
  };
};


const runDiagnosticAI = async (payloadData) => {
  const API_URL = "https://fixmate-ai-6tqr.onrender.com/api/diagnose";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payloadData)
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.error || "Diagnosis request failed."
      );
    }

    if (!result.report || !validateReportPayload(result.report)) {
      throw new Error("Invalid diagnosis report received.");
    }

    return result.report;

  } catch (error) {
    console.error("FixMate AI Diagnosis Error:", error);

    throw error;
  }
};

// ============================================================================
// 4. SPATIAL BRAND LOGO & SPATIAL DEVICE-TO-CORE ILLUSTRATION
// ============================================================================

const FixMateSpatialLogo = ({ className = "w-9 h-9" }) => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="spatialGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#22D3EE" />
        <stop offset="100%" stopColor="#3B82F6" />
      </linearGradient>
    </defs>
    <rect x="3" y="3" width="42" height="42" rx="13" fill="#111C32" stroke="url(#spatialGrad)" strokeWidth="2.2" />
    <circle cx="24" cy="24" r="13" stroke="#22D3EE" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 3" />
    <path
      d="M29.2 15.2C27 15.2 25.2 16.7 24.7 18.7L16.7 26.7C14.7 27.2 13.2 29 13.2 31.2C13.2 33.8 15.3 35.9 17.9 35.9C20.1 35.9 21.9 34.4 22.4 32.4L30.4 24.4C32.4 23.9 33.9 22.1 33.9 19.9C33.9 19 33.6 18.2 33.2 17.5L30.4 20.3L28.2 18.1L31 15.3C30.4 15.2 29.8 15.2 29.2 15.2Z"
      fill="url(#spatialGrad)"
    />
    <circle cx="35" cy="13" r="2.5" fill="#22D3EE" />
  </svg>
);

const SpatialCoreIllustration = ({ darkMode }) => (
  <div className="relative w-full max-w-lg mx-auto select-none">
    {/* Ambient Glow */}
    <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-500/20 via-cyan-400/15 to-transparent blur-2xl pointer-events-none" />

    <div
      className={`relative rounded-3xl p-6 border backdrop-blur-xl transition-all duration-300 shadow-2xl ${
        darkMode
          ? 'bg-[#111C32]/85 border-slate-700/70 shadow-cyan-950/30'
          : 'bg-white/90 border-slate-200/90 shadow-slate-300/50'
      }`}
    >
      {/* Top Floating Layer Header */}
      <div className="flex items-center justify-between text-xs mb-4">
        <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-500">
          <Sparkles className="w-3.5 h-3.5" />
          Spatial Diagnostic Core
        </span>
        <span
          className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
            darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
          }`}
        >
          Safety-First Reasoning
        </span>
      </div>

      {/* SVG Spatial Node Network */}
      <svg viewBox="0 0 420 230" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="beam1" x1="65" y1="50" x2="210" y2="115" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="coreOrb" x1="170" y1="75" x2="250" y2="155" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>

        {/* Connection Arcs */}
        <path d="M68 52 C125 52, 150 95, 210 115" stroke="url(#beam1)" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M352 52 C295 52, 270 95, 210 115" stroke="url(#beam1)" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M68 178 C125 178, 150 135, 210 115" stroke="url(#beam1)" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M352 178 C295 178, 270 135, 210 115" stroke="url(#beam1)" strokeWidth="2" strokeDasharray="4 4" />

        {/* Orbital Rings */}
        <circle cx="210" cy="115" r="64" stroke="#3B82F6" strokeOpacity="0.22" strokeWidth="1.5" />
        <circle cx="210" cy="115" r="46" stroke="#22D3EE" strokeOpacity="0.4" strokeWidth="1.5" />

        {/* Central AI Core */}
        <circle cx="210" cy="115" r="32" fill="url(#coreOrb)" />
        <path d="M210 99L213.5 111.5L226 115L213.5 118.5L210 131L206.5 118.5L194 115L206.5 111.5L210 99Z" fill="#0B1220" />

        {/* Satellite Device Cards */}
        {/* Top Left: TV / Display */}
        <g transform="translate(22, 26)">
          <rect width="92" height="48" rx="12" fill={darkMode ? '#1E293B' : '#F1F5F9'} stroke="#3B82F6" strokeOpacity="0.45" />
          <text x="46" y="23" textAnchor="middle" fill={darkMode ? '#F8FAFC' : '#1E293B'} fontSize="10" fontWeight="700">Smart TV</text>
          <text x="46" y="37" textAnchor="middle" fill="#22D3EE" fontSize="9">Display Check</text>
        </g>

        {/* Top Right: AC / Fridge */}
        <g transform="translate(306, 26)">
          <rect width="92" height="48" rx="12" fill={darkMode ? '#1E293B' : '#F1F5F9'} stroke="#22D3EE" strokeOpacity="0.45" />
          <text x="46" y="23" textAnchor="middle" fill={darkMode ? '#F8FAFC' : '#1E293B'} fontSize="10" fontWeight="700">AC & Fridge</text>
          <text x="46" y="37" textAnchor="middle" fill="#3B82F6" fontSize="9">Cooling Triage</text>
        </g>

        {/* Bottom Left: Laptop */}
        <g transform="translate(22, 154)">
          <rect width="92" height="48" rx="12" fill={darkMode ? '#1E293B' : '#F1F5F9'} stroke="#22D3EE" strokeOpacity="0.45" />
          <text x="46" y="23" textAnchor="middle" fill={darkMode ? '#F8FAFC' : '#1E293B'} fontSize="10" fontWeight="700">Laptop & UPS</text>
          <text x="46" y="37" textAnchor="middle" fill="#3B82F6" fontSize="9">Power Rails</text>
        </g>

        {/* Bottom Right: Appliances */}
        <g transform="translate(306, 154)">
          <rect width="92" height="48" rx="12" fill={darkMode ? '#1E293B' : '#F1F5F9'} stroke="#3B82F6" strokeOpacity="0.45" />
          <text x="46" y="23" textAnchor="middle" fill={darkMode ? '#F8FAFC' : '#1E293B'} fontSize="10" fontWeight="700">Washer & Pump</text>
          <text x="46" y="37" textAnchor="middle" fill="#22D3EE" fontSize="9">Error Codes</text>
        </g>
      </svg>

      {/* Bottom Floating Status Strip */}
      <div
        className={`mt-2 p-3 rounded-2xl border flex items-center justify-between text-xs ${
          darkMode
            ? 'bg-[#0B1220]/90 border-slate-800 text-slate-300'
            : 'bg-slate-50 border-slate-200/80 text-slate-700'
        }`}
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Separates observations from fault hypotheses</span>
        </div>
        <span className="text-cyan-500 font-semibold">6-Step Flow</span>
      </div>
    </div>
  </div>
);

// ============================================================================
// 5. MAIN APPLICATION SHELL
// ============================================================================

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [lang, setLang] = useState('en');
  const [page, setPage] = useState('home'); // home | diagnose | report | guides | error-code | history | about
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Pre-selected device from Quick Diagnosis Panel
  const [selectedDeviceId, setSelectedDeviceId] = useState('fridge');

  // Persisted Diagnosis History
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('fixmate_spatial_history');
      return saved ? JSON.parse(saved) : [SAMPLE_INITIAL_REPORT];
    } catch {
      return [SAMPLE_INITIAL_REPORT];
    }
  });
  const [activeReport, setActiveReport] = useState(SAMPLE_INITIAL_REPORT);

  useEffect(() => {
    try {
      localStorage.setItem('fixmate_spatial_history', JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const t = TRANSLATIONS[lang];

  const goToPage = (target) => {
    setPage(target);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectQuickDevice = (deviceId) => {
    setSelectedDeviceId(deviceId);
    goToPage('diagnose');
  };

  const handleReportComplete = (report) => {
    setHistory((prev) => [report, ...prev]);
    setActiveReport(report);
    goToPage('report');
  };

  const handleDeleteHistory = (id) => {
    setHistory((prev) => {
      const next = prev.filter((item) => item.id !== id);
      if (activeReport?.id === id) setActiveReport(next[0] || null);
      return next;
    });
  };

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        darkMode ? 'bg-[#0B1220] text-[#F8FAFC]' : 'bg-[#F8FAFC] text-[#1E293B]'
      }`}
    >
      {/* Top Safety Strip */}
      <div
        className={`px-4 py-2 text-xs border-b transition-colors ${
          darkMode
            ? 'bg-[#111C32] border-slate-800 text-slate-300'
            : 'bg-amber-50 border-amber-200/80 text-amber-950'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{t.safetyBanner}</span>
        </div>
      </div>

      {/* Spatial Glassmorphic Navigation Bar */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors ${
          darkMode
            ? 'bg-[#0B1220]/85 border-slate-800/80'
            : 'bg-[#F8FAFC]/85 border-slate-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => goToPage('home')}
            className="flex items-center gap-3 text-left focus:outline-none group"
          >
            <FixMateSpatialLogo className="w-9 h-9 transition-transform duration-200 group-hover:scale-105" />
            <div>
              <span className="font-bold text-lg tracking-tight">
                FixMate <span className="text-[#22D3EE]">AI</span>
              </span>
              <p className={`text-[11px] hidden sm:block leading-none ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {t.tagline}
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {[
              { id: 'home', label: t.navHome },
              { id: 'diagnose', label: t.navDiagnose },
              { id: 'guides', label: t.navGuides },
              { id: 'error-code', label: t.navErrorCode },
              { id: 'history', label: t.navHistory },
              { id: 'about', label: t.navAbout },
              { id: 'technicians', label: t.navTechnicians }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => goToPage(item.id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                  page === item.id
                    ? 'bg-[#3B82F6]/15 text-[#22D3EE] border border-[#3B82F6]/30'
                    : darkMode
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls: Language, Dark/Light Mode, Get Started */}
          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              aria-label="Switch Language"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                darkMode
                  ? 'bg-[#111C32] border-slate-700 text-slate-200 hover:border-cyan-400'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-blue-500'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-[#22D3EE]" />
              <span>{lang === 'en' ? 'EN | বাংলা' : 'বাংলা | EN'}</span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Dark or Light Mode"
              className={`p-2 rounded-xl border transition-all ${
                darkMode
                  ? 'bg-[#111C32] border-slate-700 text-amber-300 hover:border-cyan-400'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-blue-500'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Get Started CTA */}
            <button
              onClick={() => goToPage('diagnose')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-[#0B1220] font-bold text-sm shadow-lg shadow-blue-500/20 hover:opacity-95 transition-all"
            >
              <span>{t.getStarted}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="lg:hidden p-2 rounded-xl border border-slate-700/50"
              aria-label="Open Navigation Menu"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div
            className={`lg:hidden px-4 pt-2 pb-5 border-t space-y-1.5 ${
              darkMode ? 'bg-[#111C32] border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            {[
              { id: 'home', label: t.navHome },
              { id: 'diagnose', label: t.navDiagnose },
              { id: 'guides', label: t.navGuides },
              { id: 'error-code', label: t.navErrorCode },
              { id: 'history', label: t.navHistory },
              { id: 'about', label: t.navAbout },
              { id: 'technicians', label: t.navTechnicians }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => goToPage(item.id)}
                className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                  page === item.id
                    ? 'bg-[#3B82F6] text-white'
                    : darkMode
                    ? 'text-slate-200 hover:bg-slate-800'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main View Content */}
      <main className="flex-1">
        {page === 'home' && (
          <HomeView
            t={t}
            lang={lang}
            darkMode={darkMode}
            onStartDiagnose={() => goToPage('diagnose')}
            onExploreGuides={() => goToPage('guides')}
            onSelectQuickDevice={handleSelectQuickDevice}
          />
        )}

        {page === 'diagnose' && (
          <DiagnosisWorkflow
            lang={lang}
            darkMode={darkMode}
            initialDeviceId={selectedDeviceId}
            onComplete={handleReportComplete}
          />
        )}

        {page === 'report' && (
          <SpatialReportView
            report={activeReport}
            lang={lang}
            darkMode={darkMode}
            onNewDiagnosis={() => goToPage('diagnose')}
          />
        )}

        {page === 'guides' && (
          <SmartRepairGuidesView darkMode={darkMode} />
        )}

        {page === 'error-code' && (
          <ErrorCodeExplainerView darkMode={darkMode} />
        )}

        {page === 'history' && (
          <DiagnosisHistoryView
            history={history}
            darkMode={darkMode}
            onOpenReport={(rep) => {
              setActiveReport(rep);
              goToPage('report');
            }}
            onDeleteReport={handleDeleteHistory}
            onStartNew={() => goToPage('diagnose')}
          />
        )}

        {page === 'about' && (
          <AboutFixMateView darkMode={darkMode} onStartDiagnose={() => goToPage('diagnose')} />
        )}

        {page === 'technicians' && (
          <TechnicianDirectoryView darkMode={darkMode} lang={lang} />
        )}
      </main>

      {/* Elegant Minimal Spatial Footer with Required Team ELITE Credit */}
      <footer
        className={`border-t py-10 px-4 sm:px-6 lg:px-8 transition-colors print:hidden ${
          darkMode
            ? 'bg-[#0B1220] border-slate-800/90 text-slate-400'
            : 'bg-white border-slate-200 text-slate-600'
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-4">
          <div className="flex items-center gap-2.5">
            <FixMateSpatialLogo className="w-8 h-8" />
            <span className={`font-bold text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              FixMate AI
            </span>
          </div>
          <p className="text-xs sm:text-sm italic">"{t.tagline}"</p>

          {/* Footer Navigation Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-medium">
            <button onClick={() => goToPage('home')} className="hover:text-[#22D3EE] transition-colors">
              Home
            </button>
            <span className="opacity-30">|</span>
            <button onClick={() => goToPage('diagnose')} className="hover:text-[#22D3EE] transition-colors">
              Diagnose
            </button>
            <span className="opacity-30">|</span>
            <button onClick={() => goToPage('guides')} className="hover:text-[#22D3EE] transition-colors">
              Repair Guides
            </button>
            <span className="opacity-30">|</span>
            <button onClick={() => goToPage('about')} className="hover:text-[#22D3EE] transition-colors">
              About
            </button>
          </div>

          <div className="pt-2 space-y-1.5">
            <p className="text-xs">{t.footerCopy}</p>
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#22D3EE]">
              {t.teamCredit}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ============================================================================
// 6. HOMEPAGE EXPERIENCE (HERO + SPATIAL ILLUSTRATION + QUICK PANEL)
// ============================================================================

function HomeView({ t, lang, darkMode, onStartDiagnose, onExploreGuides, onSelectQuickDevice }) {
  const [deviceFilter, setDeviceFilter] = useState('');

  const filteredDevices = useMemo(() => {
    if (!deviceFilter.trim()) return QUICK_DEVICES;
    const q = deviceFilter.toLowerCase();
    return QUICK_DEVICES.filter(
      (d) => d.name.toLowerCase().includes(q) || d.bn.includes(q)
    );
  }, [deviceFilter]);

  return (
    <div className="relative overflow-hidden">
      {/* Subtle Ambient Spatial Lighting */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3B82F6 0%, #22D3EE 45%, transparent 75%)' }}
      />

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                darkMode
                  ? 'bg-[#111C32] border-cyan-500/30 text-[#22D3EE]'
                  : 'bg-blue-50 border-blue-200 text-blue-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.slogan}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
              {t.heroHeadline}
            </h1>

            <p
              className={`text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {t.heroSupport}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={onStartDiagnose}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-[#0B1220] font-bold text-base shadow-xl shadow-blue-500/25 hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-5 h-5" />
                <span>{t.primaryCta}</span>
              </button>

              <button
                onClick={onExploreGuides}
                className={`w-full sm:w-auto px-7 py-4 rounded-2xl font-semibold text-base border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  darkMode
                    ? 'bg-[#111C32]/90 border-slate-700 text-white hover:border-cyan-400'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-blue-500 shadow-sm'
                }`}
              >
                <BookOpen className="w-5 h-5 text-[#22D3EE]" />
                <span>{t.secondaryCta}</span>
              </button>
            </div>
          </div>

          {/* Right Spatial Illustration */}
          <div className="lg:col-span-5">
            <SpatialCoreIllustration darkMode={darkMode} />
          </div>
        </div>
      </section>

      {/* Quick Diagnosis Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div
          className={`rounded-3xl p-6 sm:p-8 lg:p-10 border backdrop-blur-xl shadow-2xl transition-colors ${
            darkMode
              ? 'bg-[#111C32]/85 border-slate-800 shadow-black/40'
              : 'bg-white border-slate-200/90 shadow-slate-200/70'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">{t.quickPanelTitle}</h2>
              <p className={`text-sm sm:text-base mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {t.quickPanelSub}
              </p>
            </div>

            {/* Interactive Search Filter */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={deviceFilter}
                onChange={(e) => setDeviceFilter(e.target.value)}
                placeholder={lang === 'bn' ? 'à¦¡à¦¿à¦­à¦¾à¦‡à¦¸ à¦–à§à¦à¦œà§à¦¨...' : 'Search device...'}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#22D3EE] ${
                  darkMode
                    ? 'bg-[#0B1220] border-slate-700 text-white placeholder-slate-500'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                }`}
              />
            </div>
          </div>

          {/* Selectable Spatial Device Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {filteredDevices.map((dev) => {
              const Icon = dev.icon;
              return (
                <button
                  key={dev.id}
                  onClick={() => onSelectQuickDevice(dev.id)}
                  className={`group p-4 rounded-2xl border text-left transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between gap-3 ${
                    darkMode
                      ? 'bg-[#0B1220]/80 border-slate-800 hover:border-[#22D3EE] hover:shadow-lg hover:shadow-cyan-500/10'
                      : 'bg-slate-50/90 border-slate-200/90 hover:border-[#3B82F6] hover:bg-white hover:shadow-md'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      darkMode
                        ? 'bg-[#111C32] text-[#22D3EE] group-hover:bg-[#22D3EE] group-hover:text-[#0B1220]'
                        : 'bg-blue-50 text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm leading-snug">
                      {lang === 'bn' ? dev.bn : dev.name}
                    </p>
                    <span className="text-[11px] text-[#22D3EE] opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-0.5 mt-0.5">
                      Start <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 7. UNIVERSAL 6-STEP AI DIAGNOSIS WORKFLOW
// ============================================================================

function DiagnosisWorkflow({ lang, darkMode, initialDeviceId, onComplete }) {
  const [step, setStep] = useState(1); // 1..5 (Step 6 is the generated report)
  const [deviceId, setDeviceId] = useState(initialDeviceId || 'fridge');
  const [customDevice, setCustomDevice] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [age, setAge] = useState('');
  const [problemText, setProblemText] = useState('');
  const [errorCode, setErrorCode] = useState('');
  const [notes, setNotes] = useState('');
  const [image, setImage] = useState(null);
  const [imageErr, setImageErr] = useState('');
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const fileRef = useRef(null);

  useEffect(() => {
    if (initialDeviceId) setDeviceId(initialDeviceId);
  }, [initialDeviceId]);

  const currentDevice = useMemo(
    () => QUICK_DEVICES.find((d) => d.id === deviceId) || QUICK_DEVICES[0],
    [deviceId]
  );

  const followUps = useMemo(
    () => FOLLOWUP_QUESTIONS[deviceId] || FOLLOWUP_QUESTIONS.default,
    [deviceId]
  );

  // Critical Safety Interception
  const criticalHazard = useMemo(() => {
    const combined = `${problemText} ${notes}`.toLowerCase();
    return ['smoke', 'spark', 'sparks', 'burning', 'shock', 'gas leak', 'severe overheating', 'à¦§à§‹à¦à¦¯à¦¼à¦¾', 'à¦¸à§à¦ªà¦¾à¦°à§à¦•', 'à¦ªà§‹à¦¡à¦¼à¦¾', 'à¦¶à¦•'].some(
      (kw) => combined.includes(kw)
    );
  }, [problemText, notes]);

  const handleImagePick = (e) => {
    setImageErr('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setImageErr('Please upload a JPG, PNG, or WebP image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageErr('Image size must be under 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImage({
        name: file.name,
        preview: reader.result,
        base64: reader.result.split(',')[1],
        mimeType: file.type
      });
    };
    reader.readAsDataURL(file);
  };

  const handleFinishDiagnosis = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const deviceName =
        deviceId === 'other' && customDevice.trim()
          ? customDevice.trim()
          : currentDevice.name;

      const report = await runDiagnosticAI({
        lang,
        deviceName,
        brand,
        model,
        age,
        problemText: problemText.trim() || 'Symptom selected without extra text.',
        errorCode,
        notes,
        answers,
        image
      });
      onComplete(report);
    } catch (err) {
      setErrorMsg('Could not complete AI diagnosis right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const cardClass = `rounded-3xl p-6 sm:p-8 border backdrop-blur-xl shadow-xl transition-colors ${
    darkMode
      ? 'bg-[#111C32]/90 border-slate-800'
      : 'bg-white border-slate-200/90 shadow-slate-200/60'
  }`;

  const inputClass = `w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#22D3EE] ${
    darkMode
      ? 'bg-[#0B1220] border-slate-700 text-white placeholder-slate-500'
      : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
  }`;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      {/* Step Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-semibold mb-2">
          <span className="text-[#22D3EE]">Step {step} of 5</span>
          <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>
            {['Select Device', 'Device Info', 'Describe Problem', 'Additional Evidence', 'AI Follow-Up'][step - 1]}
          </span>
        </div>
        <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
          <div
            className="h-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Prominent Critical Hazard Warning */}
      {criticalHazard && (
        <div className="mb-6 rounded-2xl p-5 bg-rose-600/15 border-2 border-rose-500 text-rose-200">
          <div className="flex items-start gap-3.5">
            <AlertOctagon className="w-7 h-7 text-rose-500 shrink-0 mt-0.5" />
            <div className={darkMode ? 'text-rose-100' : 'text-rose-950'}>
              <h3 className="font-bold text-base">CRITICAL SAFETY WARNING</h3>
              <p className="text-sm mt-1">
                Stop using this device immediately. Disconnect power at the wall switch or breaker ONLY if safe to reach without touching damaged wires or moisture, and contact a qualified professional.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* STEP 1: SELECT DEVICE */}
      {step === 1 && (
        <div className={cardClass}>
          <h1 className="text-2xl font-bold mb-1">Step 1: Select Your Device</h1>
          <p className={`text-sm mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Choose the category that best matches your electrical or electronic device.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
            {QUICK_DEVICES.map((dev) => {
              const Icon = dev.icon;
              const active = deviceId === dev.id;
              return (
                <button
                  key={dev.id}
                  type="button"
                  onClick={() => {
                    setDeviceId(dev.id);
                    setBrand('');
                    setAnswers({});
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                    active
                      ? 'bg-[#3B82F6]/20 border-[#22D3EE] shadow-md'
                      : darkMode
                      ? 'bg-[#0B1220] border-slate-800 hover:border-slate-600'
                      : 'bg-slate-50 border-slate-200 hover:border-blue-400'
                  }`}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-[#22D3EE]' : 'text-slate-400'}`} />
                  <span className="text-xs sm:text-sm font-semibold">
                    {lang === 'bn' ? dev.bn : dev.name}
                  </span>
                </button>
              );
            })}
          </div>

          {deviceId === 'other' && (
            <div className="mb-6">
              <label className="block text-xs font-semibold mb-1.5">Enter Device Name</label>
              <input
                type="text"
                value={customDevice}
                onChange={(e) => setCustomDevice(e.target.value)}
                placeholder="e.g., Rice Cooker, Electric Iron, Water Heater..."
                className={inputClass}
              />
            </div>
          )}

          <div className="flex justify-end">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-[#0B1220] font-bold text-sm flex items-center gap-2"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: DEVICE INFORMATION */}
      {step === 2 && (
        <div className={cardClass}>
          <h1 className="text-2xl font-bold mb-1">Step 2: Device Information</h1>
          <p className={`text-sm mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Brand helps narrow down common faults. Model and age are completely optional.
          </p>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold mb-2">Brand</label>
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {currentDevice.brands.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBrand(b === 'Other' ? '' : b)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
                      brand === b
                        ? 'bg-[#22D3EE] text-[#0B1220] border-[#22D3EE] font-bold'
                        : darkMode
                        ? 'bg-[#0B1220] border-slate-700 text-slate-300'
                        : 'bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="Type brand name (e.g., Samsung, LG, Walton)..."
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Model (Optional)</label>
                <input
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="e.g., RT34K5532"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Approximate Age (Optional)</label>
                <input
                  type="text"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g., 2 years old"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-8">
            <button
              onClick={() => setStep(1)}
              className="px-4 py-2.5 rounded-xl border border-slate-600/40 text-sm font-medium flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => setStep(3)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-[#0B1220] font-bold text-sm flex items-center gap-2"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: DESCRIBE THE PROBLEM */}
      {step === 3 && (
        <div className={cardClass}>
          <h1 className="text-2xl font-bold mb-1">Step 3: What exactly is happening?</h1>
          <p className={`text-sm mb-5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Tap any symptom below or describe the problem in English or à¦¬à¦¾à¦‚à¦²à¦¾.
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {SYMPTOM_CHIPS.map((chip) => {
              const label = lang === 'bn' ? chip.bn : chip.en;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() =>
                    setProblemText((prev) =>
                      prev.includes(label) ? prev : prev ? `${prev} ${label}` : label
                    )
                  }
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                    darkMode
                      ? 'bg-[#0B1220] border-slate-700 text-slate-200 hover:border-[#22D3EE]'
                      : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-[#3B82F6]'
                  }`}
                >
                  + {label}
                </button>
              );
            })}
          </div>

          <textarea
            rows={4}
            value={problemText}
            onChange={(e) => setProblemText(e.target.value)}
            placeholder={
              lang === 'bn'
                ? 'à¦¸à¦®à¦¸à§à¦¯à¦¾à¦Ÿà¦¿ à¦¬à¦¿à¦¸à§à¦¤à¦¾à¦°à¦¿à¦¤ à¦²à¦¿à¦–à§à¦¨ (à¦¯à§‡à¦®à¦¨: à¦«à§à¦°à¦¿à¦œ à¦šà¦²à¦›à§‡ à¦•à¦¿à¦¨à§à¦¤à§ à¦ à¦¾à¦¨à§à¦¡à¦¾ à¦¹à¦šà§à¦›à§‡ à¦¨à¦¾)...'
                : 'Describe what you see, hear, or notice...'
            }
            className={inputClass}
          />

          <div className="flex items-center justify-between pt-8">
            <button
              onClick={() => setStep(2)}
              className="px-4 py-2.5 rounded-xl border border-slate-600/40 text-sm font-medium flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => setStep(4)}
              disabled={!problemText.trim()}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] disabled:opacity-40 text-[#0B1220] font-bold text-sm flex items-center gap-2"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: ADDITIONAL EVIDENCE (OPTIONAL) */}
      {step === 4 && (
        <div className={cardClass}>
          <h1 className="text-2xl font-bold mb-1">Step 4: Additional Evidence (Optional)</h1>
          <p className={`text-sm mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Skip this step anytime if you do not have an error code or photo.
          </p>

          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Error Code (Optional)</label>
                <input
                  type="text"
                  value={errorCode}
                  onChange={(e) => setErrorCode(e.target.value)}
                  placeholder="e.g., 4E, CH05, E0"
                  className={`${inputClass} font-mono uppercase`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Additional Observations (Optional)</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Started after voltage fluctuation"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Optional Photo Upload */}
            <div>
              <label className="block text-xs font-semibold mb-2">Upload Device Photo (Optional)</label>
              <div
                onClick={() => fileRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-colors ${
                  darkMode
                    ? 'border-slate-700 bg-[#0B1220]/70 hover:border-[#22D3EE]'
                    : 'border-slate-300 bg-slate-50 hover:border-[#3B82F6]'
                }`}
              >
                <Upload className="w-7 h-7 text-[#22D3EE] mx-auto mb-1.5" />
                <p className="text-sm font-medium">Click to attach a photo of the display, label, or visible issue</p>
                <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  AI analyzes visible details onlyâ€”never hidden internal faults.
                </p>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImagePick}
                  className="hidden"
                />
              </div>
              {imageErr && <p className="text-xs text-rose-400 mt-2">{imageErr}</p>}
              {image && (
                <div className="mt-3 inline-flex items-center gap-3 p-2 rounded-xl border border-slate-700/50">
                  <img src={image.preview} alt="Uploaded" className="w-14 h-14 rounded-lg object-cover" />
                  <span className="text-xs">{image.name}</span>
                  <button onClick={() => setImage(null)} className="text-rose-400 hover:text-rose-300 p-1">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-8">
            <button
              onClick={() => setStep(3)}
              className="px-4 py-2.5 rounded-xl border border-slate-600/40 text-sm font-medium flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => setStep(5)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-[#0B1220] font-bold text-sm flex items-center gap-2"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: AI FOLLOW-UP QUESTIONS */}
      {step === 5 && (
        <div className={cardClass}>
          <h1 className="text-2xl font-bold mb-1">Step 5: Quick Follow-Up Questions</h1>
          <p className={`text-sm mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Answer what you can to help narrow down possible causes. Skip any question if unsure.
          </p>

          <div className="space-y-4">
            {followUps.map((item, i) => (
              <div
                key={i}
                className={`p-4 rounded-2xl border ${
                  darkMode ? 'bg-[#0B1220]/80 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <p className="text-sm font-semibold mb-2.5">{item.q}</p>
                <div className="flex flex-wrap gap-2">
                  {item.options.map((opt) => {
                    const selected = answers[item.q] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [item.q]: selected ? undefined : opt
                          }))
                        }
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          selected
                            ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                            : darkMode
                            ? 'bg-[#111C32] border-slate-700 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {errorMsg && (
            <div className="mt-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-400 text-xs">
              {errorMsg}
            </div>
          )}

          <div className="flex items-center justify-between pt-8">
            <button
              onClick={() => setStep(4)}
              disabled={loading}
              className="px-4 py-2.5 rounded-xl border border-slate-600/40 text-sm font-medium flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={handleFinishDiagnosis}
              disabled={loading}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-[#0B1220] font-bold text-sm sm:text-base shadow-xl shadow-blue-500/20 flex items-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Generating Spatial Report...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Generate Diagnostic Report</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 8. SPATIAL DIAGNOSTIC REPORT UI (PROGRESSIVE DISCLOSURE)
// ============================================================================

function SpatialReportView({ report, lang, darkMode, onNewDiagnosis }) {
  const [expandedFaults, setExpandedFaults] = useState({ 0: true });
  const [showTechnicalDrawer, setShowTechnicalDrawer] = useState(false);

  if (!report) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="mb-4">No report available yet.</p>
        <button
          onClick={onNewDiagnosis}
          className="px-6 py-3 rounded-xl bg-[#3B82F6] text-white font-semibold text-sm"
        >
          Start Diagnosis
        </button>
      </div>
    );
  }

  const toggleFault = (idx) => {
    setExpandedFaults((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const badgeColors = {
    'High possibility': 'bg-rose-500/15 text-rose-400 border-rose-500/30',
    'Medium possibility': 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    'Low possibility': 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    'Insufficient information': 'bg-slate-500/15 text-slate-400 border-slate-500/30'
  };

  const actionColors = {
    stop_using: 'bg-rose-600 text-white border-rose-500',
    technician_required: 'bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-[#0B1220] border-cyan-400',
    safe_check: 'bg-emerald-600 text-white border-emerald-500'
  }[report.nextAction?.type] || 'bg-[#3B82F6] text-white';

  const spatialCard = `rounded-3xl p-6 sm:p-7 border backdrop-blur-xl shadow-lg ${
    darkMode
      ? 'bg-[#111C32]/90 border-slate-800'
      : 'bg-white border-slate-200/90 shadow-slate-200/60'
  }`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button
          onClick={onNewDiagnosis}
          className={`px-4 py-2 rounded-xl border text-sm font-semibold flex items-center gap-1.5 ${
            darkMode ? 'bg-[#111C32] border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-800'
          }`}
        >
          <Plus className="w-4 h-4 text-[#22D3EE]" />
          <span>Diagnose Another Device</span>
        </button>

        <button
          onClick={() => window.print()}
          className="px-4 py-2 rounded-xl bg-[#3B82F6] text-white text-sm font-semibold flex items-center gap-1.5"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save Report</span>
        </button>
      </div>

      {/* 1. Layered Spatial Problem Summary Card */}
      <div className={spatialCard}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
          <div className="flex items-center gap-2">
            <span className="font-bold uppercase tracking-wider text-[#22D3EE]">
              AI Diagnostic Summary
            </span>
            {report.isDemo && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 font-semibold">
                Demonstration Mode
              </span>
            )}
          </div>
          <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>{report.date}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold mb-2">{report.device}</h1>
        <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
          {report.problemSummary}
        </p>

        {/* Recommended Next Action Banner */}
        <div className={`mt-5 p-4 rounded-2xl border ${actionColors}`}>
          <p className="font-bold text-sm sm:text-base">{report.nextAction?.label}</p>
          <p className="text-xs sm:text-sm opacity-95 mt-1">{report.nextAction?.guidance}</p>
        </div>
      </div>

      {/* 2. Possible Fault Cards (Progressive Disclosure) */}
      <div className={spatialCard}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#22D3EE]" />
            <span>Possible Faults</span>
          </h2>
          <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Tap any card to inspect supporting symptoms & missing evidence
          </span>
        </div>

        <div className="space-y-3.5">
          {report.possibleFaults?.map((fault, idx) => {
            const isOpen = !!expandedFaults[idx];
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all ${
                  darkMode ? 'bg-[#0B1220]/80 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFault(idx)}
                  className="w-full p-4 text-left flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-sm sm:text-base">{fault.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        badgeColors[fault.uncertainty] || badgeColors['Medium possibility']
                      }`}
                    >
                      {fault.uncertainty}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 border-t border-slate-700/20 space-y-3 text-xs sm:text-sm">
                    <div>
                      <span className="font-semibold text-[#22D3EE] block mb-0.5">
                        Why This Fault Is Possible:
                      </span>
                      <p className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{fault.whyPossible}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div
                        className={`p-3 rounded-xl border ${
                          darkMode ? 'bg-[#111C32] border-slate-800' : 'bg-white border-slate-200'
                        }`}
                      >
                        <span className="font-semibold block mb-1">Supporting Symptoms:</span>
                        <ul className="list-disc list-inside space-y-0.5 opacity-90">
                          {fault.supportingSymptoms?.map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                      </div>

                      <div
                        className={`p-3 rounded-xl border ${
                          darkMode
                            ? 'bg-amber-500/10 border-amber-500/25 text-amber-200'
                            : 'bg-amber-50 border-amber-200 text-amber-900'
                        }`}
                      >
                        <span className="font-semibold block mb-1">Missing Information:</span>
                        <ul className="list-disc list-inside space-y-0.5">
                          {fault.missingEvidence?.map((m, i) => <li key={i}>{m}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Safe Initial Checks */}
      <div className={spatialCard}>
        <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2 mb-4">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <span>Safe Initial Checks</span>
        </h2>
        <ol className="space-y-3">
          {report.safeChecks?.map((stepText, i) => (
            <li
              key={i}
              className={`flex items-start gap-3 p-3.5 rounded-2xl border text-sm ${
                darkMode
                  ? 'bg-emerald-500/10 border-emerald-500/25 text-slate-200'
                  : 'bg-emerald-50/70 border-emerald-200 text-slate-800'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-emerald-500 text-[#0B1220] font-bold text-xs flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <span className="pt-0.5">{stepText}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* 4. Expandable Technical Details (For Technicians & Curious Users) */}
      <div className={spatialCard}>
        <button
          type="button"
          onClick={() => setShowTechnicalDrawer(!showTechnicalDrawer)}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-[#3B82F6]" />
            <span className="font-bold text-base sm:text-lg">
              Possible Tools, Replacement Parts & Observations (Expandable)
            </span>
          </div>
          <ChevronDown
            className={`w-5 h-5 transition-transform ${showTechnicalDrawer ? 'rotate-180' : ''}`}
          />
        </button>

        {showTechnicalDrawer && (
          <div className="mt-4 pt-4 border-t border-slate-700/20 space-y-4 text-sm">
            <div>
              <h3 className="font-semibold text-[#22D3EE] mb-1.5">Possible Tools or Replacement Parts</h3>
              <ul className="list-disc list-inside space-y-1 opacity-90">
                {report.technicalDetails?.toolsAndParts?.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            {report.observations?.length > 0 && (
              <div>
                <h3 className="font-semibold text-[#22D3EE] mb-1.5">Recorded Observations</h3>
                <ul className="list-disc list-inside space-y-1 opacity-90">
                  {report.observations.map((obs, i) => (
                    <li key={i}>{obs}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 5. Safety Warning Panel */}
      <div
        className={`rounded-3xl p-6 border ${
          darkMode
            ? 'bg-rose-500/10 border-rose-500/35 text-rose-100'
            : 'bg-rose-50 border-rose-200 text-rose-950'
        }`}
      >
        <h2 className="font-bold text-base sm:text-lg flex items-center gap-2 mb-2.5 text-rose-500">
          <AlertTriangle className="w-5 h-5" />
          <span>Safety Warnings</span>
        </h2>
        <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm">
          {report.safetyWarnings?.map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ============================================================================
// 9. SMART REPAIR GUIDES
// ============================================================================

function SmartRepairGuidesView({ darkMode }) {
  const [search, setSearch] = useState('');
  const [selectedGuide, setSelectedGuide] = useState(null);

  const filtered = useMemo(() => {
    if (!search.trim()) return REPAIR_GUIDES;
    const q = search.toLowerCase();
    return REPAIR_GUIDES.filter(
      (g) => g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)
    );
  }, [search]);

  const cardClass = `rounded-3xl p-6 border backdrop-blur-xl transition-all ${
    darkMode
      ? 'bg-[#111C32]/90 border-slate-800 hover:border-[#22D3EE]'
      : 'bg-white border-slate-200 hover:border-[#3B82F6] shadow-sm'
  }`;

  if (selectedGuide) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <button
          onClick={() => setSelectedGuide(null)}
          className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#22D3EE]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Repair Guides</span>
        </button>

        <div className={cardClass}>
          <span className="px-3 py-1 rounded-full bg-[#3B82F6]/15 text-[#22D3EE] text-xs font-bold">
            {selectedGuide.category} â€¢ Reference Guide
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold mt-3 mb-5">{selectedGuide.title}</h1>

          <div className="space-y-5 text-sm">
            <div>
              <h3 className="font-bold text-[#22D3EE] mb-1.5">Common Symptoms</h3>
              <ul className="list-disc list-inside space-y-1 opacity-90">
                {selectedGuide.symptoms.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-[#22D3EE] mb-1.5">Possible Causes</h3>
              <ul className="list-disc list-inside space-y-1 opacity-90">
                {selectedGuide.causes.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-emerald-400 mb-1.5">Safe Initial Checks</h3>
              <ol className="list-decimal list-inside space-y-1.5 opacity-95">
                {selectedGuide.safeChecks.map((step, i) => <li key={i}>{step}</li>)}
              </ol>
            </div>

            <div>
              <h3 className="font-bold text-[#22D3EE] mb-1.5">Tools Required</h3>
              <p className="opacity-90">{selectedGuide.tools.join(' â€¢ ')}</p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-500/30">
              <h4 className="font-bold text-amber-400 mb-1">When Professional Assistance Is Needed</h4>
              <p className="text-xs sm:text-sm opacity-95">{selectedGuide.proNeeded}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Smart Repair Guides</h1>
          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Clear, safety-reviewed troubleshooting references for everyday devices.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search repair guides..."
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none ${
              darkMode
                ? 'bg-[#111C32] border-slate-700 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((g) => (
          <div
            key={g.slug}
            onClick={() => setSelectedGuide(g)}
            className={`${cardClass} cursor-pointer flex flex-col justify-between`}
          >
            <div>
              <span className="text-xs font-bold text-[#22D3EE]">{g.category}</span>
              <h2 className="text-lg font-bold mt-1 mb-2">{g.title}</h2>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {g.symptoms[0]} â€¢ {g.safeChecks.length} safe initial checks
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-700/20 flex items-center justify-between text-xs font-semibold text-[#3B82F6]">
              <span>Open Guide</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 10. ERROR CODE EXPLAINER
// ============================================================================

function ErrorCodeExplainerView({ darkMode }) {
  const [category, setCategory] = useState('Washing Machine');
  const [brand, setBrand] = useState('Samsung');
  const [model, setModel] = useState('');
  const [code, setCode] = useState('4E');

  const match = useMemo(() => {
    const clean = code.trim().toUpperCase();
    if (!clean) return null;
    return ERROR_CODE_DATABASE.find(
      (item) =>
        item.code.toUpperCase() === clean &&
        (!brand.trim() || item.brand.toLowerCase().includes(brand.trim().toLowerCase()))
    );
  }, [code, brand]);

  const cardClass = `rounded-3xl p-6 sm:p-8 border backdrop-blur-xl ${
    darkMode ? 'bg-[#111C32]/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
  }`;

  const inputClass = `w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#22D3EE] ${
    darkMode ? 'bg-[#0B1220] border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
  }`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Error Code Explainer</h1>
        <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Look up verified device fault codes without invented or unverified meanings.
        </p>
      </div>

      <div className={cardClass}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">Device Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
              {QUICK_DEVICES.map((d) => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Brand</label>
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="e.g., Samsung, LG, Daikin"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Model (Optional)</label>
            <input
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="Optional"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Error Code</label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g., 4E, CH05"
              className={`${inputClass} font-mono uppercase font-bold`}
            />
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-700/20 flex flex-wrap items-center gap-2 text-xs">
          <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Try verified codes:</span>
          {ERROR_CODE_DATABASE.map((entry) => (
            <button
              key={`${entry.brand}-${entry.code}`}
              type="button"
              onClick={() => {
                setCategory(entry.category);
                setBrand(entry.brand);
                setCode(entry.code);
              }}
              className={`px-2.5 py-1 rounded-lg border font-medium ${
                darkMode ? 'bg-[#0B1220] border-slate-700 text-cyan-300' : 'bg-slate-100 border-slate-200 text-blue-700'
              }`}
            >
              {entry.brand} {entry.code}
            </button>
          ))}
        </div>
      </div>

      {match ? (
        <div className={cardClass}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-xl font-bold">
              {match.brand} {match.category} â€” Code <span className="text-[#22D3EE] font-mono">{match.code}</span>
            </h2>
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
              Verified Reference
            </span>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <h3 className="font-bold text-[#22D3EE] mb-1">Possible Meaning</h3>
              <p className="opacity-95">{match.meaning}</p>
            </div>
            <div>
              <h3 className="font-bold text-[#22D3EE] mb-1">Common Causes</h3>
              <ul className="list-disc list-inside space-y-1 opacity-90">
                {match.causes.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-emerald-400 mb-1">Safe Checks</h3>
              <ul className="list-disc list-inside space-y-1 opacity-95">
                {match.safeChecks.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-[#3B82F6]/15 border border-[#3B82F6]/30">
              <h4 className="font-bold text-[#22D3EE] mb-0.5">Recommended Next Step</h4>
              <p className="text-xs sm:text-sm">{match.nextStep}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl p-6 border border-amber-500/35 bg-amber-500/10 text-sm">
          <p className="font-bold text-amber-400 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Code "{code}" could not be verified for "{brand || 'Unspecified Brand'}".
          </p>
          <p className="mt-1 opacity-90">
            Error code definitions vary significantly by manufacturer and model year. Please check the model sticker or official service manual rather than relying on guessed meanings.
          </p>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 11. DIAGNOSIS HISTORY (LOCAL PERSISTENCE)
// ============================================================================

function DiagnosisHistoryView({ history, darkMode, onOpenReport, onDeleteReport, onStartNew }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Diagnosis History</h1>
          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Saved locally in your browser so you can review past reports anytime.
          </p>
        </div>
        <button
          onClick={onStartNew}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-[#0B1220] font-bold text-sm flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>New Diagnosis</span>
        </button>
      </div>

      {history.length === 0 ? (
        <div
          className={`rounded-3xl p-10 border text-center ${
            darkMode ? 'bg-[#111C32]/80 border-slate-800' : 'bg-white border-slate-200'
          }`}
        >
          <p className="text-sm opacity-80 mb-4">No saved diagnosis reports yet.</p>
          <button
            onClick={onStartNew}
            className="px-5 py-2.5 rounded-xl bg-[#3B82F6] text-white text-sm font-semibold"
          >
            Start Your First Diagnosis
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {history.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                darkMode ? 'bg-[#111C32]/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-base">{item.device}</span>
                  <span className="text-xs opacity-60">{item.date}</span>
                </div>
                <p className="text-xs sm:text-sm opacity-80 mt-1 line-clamp-1">{item.problemSummary}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => onOpenReport(item)}
                  className="px-4 py-2 rounded-xl bg-[#3B82F6] text-white text-xs font-semibold"
                >
                  View Report
                </button>
                <button
                  onClick={() => onDeleteReport(item.id)}
                  className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/10"
                  aria-label="Delete report"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 12. ABOUT FIXMATE AI
// ============================================================================

function AboutFixMateView({ darkMode, onStartDiagnose }) {
  const cardClass = `rounded-3xl p-6 sm:p-8 border backdrop-blur-xl ${
    darkMode ? 'bg-[#111C32]/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
  }`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className={cardClass}>
        <span className="text-xs font-bold uppercase tracking-wider text-[#22D3EE]">About FixMate AI</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold mt-1 mb-3">
          Making Device Troubleshooting Safe, Honest & Accessible
        </h1>
        <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
          FixMate AI helps everyday households, students, and technicians understand why electrical and electronic devices stop working. Instead of overwhelming users with jargon or risky DIY guesswork, FixMate AI uses a guided step-by-step workflow to separate confirmed observations from possible faults.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-[#0B1220] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <ShieldCheck className="w-6 h-6 text-emerald-400 mb-2" />
            <h3 className="font-bold text-sm mb-1">Safety-First Guidance</h3>
            <p className="text-xs opacity-80">
              Never encourages touching live wires, opening microwave HV sections, or handling refrigerants.
            </p>
          </div>
          <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-[#0B1220] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <Eye className="w-6 h-6 text-[#22D3EE] mb-2" />
            <h3 className="font-bold text-sm mb-1">Honest Uncertainty</h3>
            <p className="text-xs opacity-80">
              Clearly shows what evidence is still missing rather than claiming false certainty.
            </p>
          </div>
          <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-[#0B1220] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <Globe className="w-6 h-6 text-[#3B82F6] mb-2" />
            <h3 className="font-bold text-sm mb-1">Bilingual Support</h3>
            <p className="text-xs opacity-80">
              Designed for seamless troubleshooting in both English and à¦¬à¦¾à¦‚à¦²à¦¾.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <button
            onClick={onStartDiagnose}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] text-[#0B1220] font-bold text-sm inline-flex items-center gap-2"
          >
            <span>Start a Free Diagnosis</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 13. TECHNICIAN DIRECTORY
// ============================================================================

function TechnicianDirectoryView({ darkMode, lang }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const isBn = lang === 'bn';

  const technicians = [
    { id: 1, name: 'Rahim Uddin', initials: 'RU', category: 'Air Conditioning', skill: 'AC Servicing & Repair', area: 'Rajshahi', phone: '01XXX-XXX001' },
    { id: 2, name: 'Sohan Ahmed', initials: 'SA', category: 'Refrigerator', skill: 'Refrigerator & Freezer Repair', area: 'Rajshahi', phone: '01XXX-XXX002' },
    { id: 3, name: 'Tanvir Hasan', initials: 'TH', category: 'Television', skill: 'LED & Smart TV Repair', area: 'Rajshahi', phone: '01XXX-XXX003' },
    { id: 4, name: 'Mehedi Hasan', initials: 'MH', category: 'Mobile Phone', skill: 'Mobile Phone Servicing', area: 'Rajshahi', phone: '01XXX-XXX004' },
    { id: 5, name: 'Rafiul Islam', initials: 'RI', category: 'Electrical', skill: 'Home Electrical Work', area: 'Rajshahi', phone: '01XXX-XXX005' },
    { id: 6, name: 'Sadia Akter', initials: 'SA', category: 'Computer', skill: 'Computer & Laptop Repair', area: 'Rajshahi' }
  ];

  const categories = [
    { value: 'all', en: 'All Categories', bn: 'সব ক্যাটাগরি' },
    { value: 'Air Conditioning', en: 'AC Repair', bn: 'এসি মেরামত' },
    { value: 'Refrigerator', en: 'Refrigerator', bn: 'ফ্রিজ মেরামত' },
    { value: 'Television', en: 'Television', bn: 'টিভি মেরামত' },
    { value: 'Mobile Phone', en: 'Mobile Phone', bn: 'মোবাইল সার্ভিসিং' },
    { value: 'Electrical', en: 'Electrical', bn: 'ইলেকট্রিক্যাল কাজ' },
    { value: 'Computer', en: 'Computer', bn: 'কম্পিউটার সার্ভিসিং' }
  ];

  const filteredTechnicians = technicians.filter((person) => {
    const matchesCategory = category === 'all' || person.category === category;
    const searchText = search.toLowerCase();
    const matchesSearch =
      person.name.toLowerCase().includes(searchText) ||
      person.skill.toLowerCase().includes(searchText) ||
      person.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  const cardClass = `rounded-3xl border backdrop-blur-xl p-5 ${
    darkMode
      ? 'bg-[#111C32]/90 border-slate-800'
      : 'bg-white border-slate-200 shadow-sm'
  }`;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#22D3EE]">
          {isBn ? 'টেকনিশিয়ান ডিরেক্টরি' : 'TECHNICIAN DIRECTORY'}
        </span>

        <h1 className="text-3xl sm:text-4xl font-extrabold">
          {isBn ? 'দক্ষ টেকনিশিয়ান খুঁজুন' : 'Find the Right Technician'}
        </h1>

        <p className={`text-sm sm:text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          {isBn
            ? 'আপনার প্রয়োজন অনুযায়ী সার্ভিসিং বিশেষজ্ঞ খুঁজে নিন।'
            : 'Explore service professionals by name or specialization.'}
        </p>
      </div>

      <div className={cardClass}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isBn ? 'নাম বা কাজের ধরন দিয়ে খুঁজুন...' : 'Search by name or skill...'}
            className={`w-full px-4 py-3 rounded-xl border outline-none focus:border-cyan-400 ${
              darkMode
                ? 'bg-[#0B1220] border-slate-700 text-white placeholder:text-slate-500'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`w-full px-4 py-3 rounded-xl border outline-none focus:border-cyan-400 ${
              darkMode
                ? 'bg-[#0B1220] border-slate-700 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          >
            {categories.map((item) => (
              <option key={item.value} value={item.value}>
                {isBn ? item.bn : item.en}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold">
          {isBn ? 'ডেমো টেকনিশিয়ান' : 'Featured Technicians'}
        </h2>
        <span className="text-xs text-[#22D3EE] font-semibold">
          {filteredTechnicians.length} {isBn ? 'টি প্রোফাইল' : 'Profiles'}
        </span>
      </div>

      {filteredTechnicians.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTechnicians.map((person) => (
            <article key={person.id} className={`${cardClass} space-y-4`}>
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-lg font-extrabold">
                  {person.initials}
                </div>

                <div className="min-w-0">
                  <h3 className="font-bold text-base">{person.name}</h3>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {person.area}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-semibold text-sm text-[#22D3EE]">
                  {person.skill}
                </p>
                <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {person.category}
                </p>
                <p className={`text-sm mt-3 font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                  {isBn ? 'মোবাইল (ডেমো):' : 'Mobile (Demo):'} {person.phone}
                </p>
              </div>

              <div className={`rounded-xl p-3 text-xs ${
                darkMode ? 'bg-amber-500/10 text-amber-300' : 'bg-amber-50 text-amber-800'
              }`}>
                {isBn
                  ? 'এটি কাল্পনিক ডেমো প্রোফাইল। যোগাযোগের তথ্য যাচাই করা হয়নি।'
                  : 'Demo profile only. Contact information is not verified.'}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className={`${cardClass} text-center py-12`}>
          <p className="font-semibold">
            {isBn ? 'কোনো টেকনিশিয়ান পাওয়া যায়নি।' : 'No technicians found.'}
          </p>
          <p className="text-sm opacity-60 mt-2">
            {isBn ? 'অন্য নাম বা ক্যাটাগরি দিয়ে খুঁজুন।' : 'Try another name or category.'}
          </p>
        </div>
      )}
    </section>
  );
}


