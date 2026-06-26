// SunVolt Energy Solutions - Global Constants and Content Data

export const COMPANY_INFO = {
  name: "SunVolt Energy Solutions",
  tagline: "Powering Homes & Businesses with Clean Energy",
  phone: "+91 98765 43210",
  phoneRaw: "+919876543210",
  whatsapp: "+91 98765 43210",
  whatsappRaw: "919876543210",
  email: "info@sunvoltenergy.com",
  address: "12 Green Avenue, Hyderabad, Telangana, India",
  addressShort: "Hyderabad, Telangana",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3806.8272220377464!2d78.4065!3d17.4065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97123456789%3A0xabcdef0123456789!2sHyderabad%2C%20Telangana%20500033!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
};

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/sunvoltenergy",
  instagram: "https://instagram.com/sunvoltenergy",
  linkedin: "https://linkedin.com/company/sunvoltenergy",
  youtube: "https://youtube.com/c/sunvoltenergy"
};

export const SERVICES = [
  {
    id: "residential",
    title: "Residential Solar",
    shortDesc: "Cut your home electricity bills by up to 90% with custom rooftop solar panels.",
    longDesc: "Transform your home into an independent power plant. We engineer grid-tied and hybrid solar solutions designed to fit your roof aesthetics while providing maximum energy production.",
    warranty: "25-Year Performance Warranty",
    roi: "3-4 Years Payback Period",
    features: ["Custom CAD layout design", "Net-metering approval handling", "Government subsidy processing", "Zero-maintenance structure"],
    icon: "Home"
  },
  {
    id: "commercial",
    title: "Commercial Solar",
    shortDesc: "Reduce operational expenditures and improve corporate sustainability ratings.",
    longDesc: "Scalable solar power infrastructure for factories, offices, schools, and hospitals. Capitalize on accelerated depreciation benefits and stable long-term energy yields.",
    warranty: "25-Year Performance Warranty",
    roi: "4-5 Years Payback Period",
    features: ["High-efficiency Mono PERC panels", "Zero-investment OPEX models", "Structural integrity assessment", "Power Purchase Agreements (PPA)"],
    icon: "Building"
  },
  {
    id: "maintenance",
    title: "Solar Panel Maintenance",
    shortDesc: "Professional cleaning and health check audits to prevent efficiency drops.",
    longDesc: "Dirt and debris can drop your solar generation by 20-30%. Our team provides scheduled water-saving pressurized washdowns, electrical wire checks, and thermal imaging audits.",
    warranty: "Guaranteed Performance SLA",
    roi: "Immediate Output Recovery",
    features: ["Deionized water cleaning", "Thermal camera hotspot checks", "Inverter diagnostics", "Detailed performance report"],
    icon: "Wrench"
  },
  {
    id: "inverter",
    title: "Solar Inverter Setup",
    shortDesc: "Premium string and microinverter installations with smart IoT cloud monitoring.",
    longDesc: "The heart of your solar plant. We install premium, high-efficiency grid-interactive inverters from leading brands. Features include app monitoring to track your generation in real time.",
    warranty: "5 to 10-Year Inverter Warranty",
    roi: "98.2% Conversion Efficiency",
    features: ["Dual MPPT tracking support", "Mobile application link setup", "Surge protection integrated", "Rapid shutdown capability"],
    icon: "Cpu"
  },
  {
    id: "water-heating",
    title: "Solar Water Heating",
    shortDesc: "High-grade evacuated tube collectors for steady hot water without electric bills.",
    longDesc: "Harness solar thermal energy for domestic and industrial water heating. Highly durable systems built with corrosion-free inner tanks to withstand hard water conditions.",
    warranty: "5-Year System Warranty",
    roi: "1.5-2 Years Payback Period",
    features: ["Inner tank glass-lined coating", "Evacuated Tube Collectors (ETC)", "Backup electrical coil option", "High density PUF insulation"],
    icon: "Droplets"
  },
  {
    id: "amc",
    title: "Annual Maintenance (AMC)",
    shortDesc: "Peace of mind with structured checkups, cleaning schedules, and priority support.",
    longDesc: "Complete care packages for your solar setup. Regular site visits ensure safety and longevity, identifying issues before they turn into costly downtime or hardware damage.",
    warranty: "24/7 Priority Emergency Support",
    roi: "Optimized Lifetime Energy Yield",
    features: ["4 structured visits per year", "No call-out fee for breakdowns", "Remote system monitoring", "Loose connection retightening"],
    icon: "ShieldCheck"
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Site Survey & Assessment",
    desc: "Our engineering experts visit your property to measure shade-free roof space, structure load-bearing capacity, and review your electricity usage history."
  },
  {
    step: "02",
    title: "Custom Solar Engineering",
    desc: "We build 3D shadow analysis models and CAD structural layouts to optimize tilt angles, ensuring maximum solar irradiation capture year-round."
  },
  {
    step: "03",
    title: "Approvals & Net Metering",
    desc: "We handle the entire DISCOM utility paperwork process: from applying for grid connectivity to procuring government net-meters and testing compliance."
  },
  {
    step: "04",
    title: "Professional Installation",
    desc: "Our certified technicians mount rust-proof hot-dip galvanized steel structures, run fire-safe solar cables, and install tier-1 solar panels."
  },
  {
    step: "05",
    title: "Grid Activation & Handover",
    desc: "We switch on the system, sync your smart mobile dashboard application, and assist you in claiming government subsidies for immediate savings."
  }
];

export const PARTNER_BRANDS = [
  { name: "Tata Power Solar", logoText: "TATA SOLAR" },
  { name: "Adani Solar", logoText: "ADANI SOLAR" },
  { name: "Vikram Solar", logoText: "VIKRAM SOLAR" },
  { name: "Waaree Energies", logoText: "WAAREE" },
  { name: "SMA Inverters", logoText: "SMA" },
  { name: "Growatt Inverters", logoText: "GROWATT" }
];

export const TRUST_BADGES = [
  { title: "25 Years Warranty", desc: "Long-term panel yield guarantee" },
  { title: "MNRE Approved", desc: "Eligible for government subsidies" },
  { title: "100% Safe", desc: "IEC & TUV certified installations" },
  { title: "Local Support", desc: "Service technicians based in Hyderabad" }
];

export const STATS = [
  { value: "15+", label: "Megawatts Installed", suffix: "MW" },
  { value: "4,500+", label: "Happy Customers", suffix: "" },
  { value: "850+", label: "Commercial Projects", suffix: "" },
  { value: "18,200", label: "Tons of CO2 Saved", suffix: " Tons" }
];

export const CERTIFICATIONS = [
  { title: "MNRE Channel Partner", issuer: "Ministry of New & Renewable Energy, Gov of India" },
  { title: "ISO 9001:2015", issuer: "Quality Management Systems Accreditation" },
  { title: "TUV Nord Certified", issuer: "Safety and Efficiency Standards Conformity" },
  { title: "DISCOM Registered Empanelment", issuer: "Authorized for Net Metering Integration" }
];

export const SAFETY_STANDARDS = [
  { title: "Double Grounding/Earthing", desc: "Dedicated copper-bonded earth rods for panels and inverters." },
  { title: "Surge Protection Devices (SPD)", desc: "Class-II AC & DC SPDs to protect hardware from lightning strikes." },
  { title: "DC Isolators & Fuses", desc: "Quick-disconnect switches at the roof for emergency maintenance safety." },
  { title: "Fire Retardant Cables", desc: "XLPE insulated, halogen-free, UV-resistant solar grade conduits." }
];

export const TESTIMONIALS = [
  {
    name: "Dr. K. Srinivas Rao",
    role: "Residential Villa Owner",
    location: "Jubilee Hills, Hyderabad",
    quote: "SunVolt team did a brilliant job. The design was clean, they handled all the subsidy paperwork, and my monthly electricity bill dropped from ₹12,000 to under ₹900. Truly life-changing installation.",
    rating: 5,
    caseStudy: "Installed a 10kW grid-tied system on a residential structure. System yields 40 units per day on average, resulting in an annualized savings of ₹1,30,000."
  },
  {
    name: "Meenakshi Industries",
    role: "Director of Operations",
    location: "Pashamylaram Industrial Area",
    quote: "We installed a 150kW system on our manufacturing shed. The payback period was calculated at 4.2 years, and after 2 years of operation, our generation is exceeding the initial projections by 3%. Extremely professional service.",
    rating: 5,
    caseStudy: "Commercial 150kW roof installation with custom structural heights to support cleaning passageways. Accelerated depreciation saved ₹14,00,000 in corporate tax."
  },
  {
    name: "Mr. Anand Reddy",
    role: "Independent Builder",
    location: "Gachibowli, Hyderabad",
    quote: "Having worked with three different solar vendors in the past, SunVolt stands out for their engineering discipline. No loose hanging wires, heavy-duty earthing rods, and high-quality structures that stand up to Hyderabad storm winds.",
    rating: 5,
    caseStudy: "Equipped three premium residential villas with 5kW grid-tied systems. Increased real-estate value of the properties by 6% with immediate solar certification."
  }
];

export const PROJECTS_DATA = [
  {
    id: 1,
    title: "10kW Residential Villa",
    category: "Residential",
    location: "Banjara Hills",
    capacity: "10 kWp",
    panels: "22 x 450W Mono PERC",
    billBefore: "₹14,500 / month",
    billAfter: "₹1,100 / month",
    imgBefore: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800", // Generic house roof (clean)
    imgAfter: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800"   // House roof with solar panels
  },
  {
    id: 2,
    title: "100kW Manufacturing Hub",
    category: "Commercial",
    location: "Cherlapally Industrial Estate",
    capacity: "100 kWp",
    panels: "185 x 540W Bifacial",
    billBefore: "₹1,80,000 / month",
    billAfter: "₹45,000 / month",
    imgBefore: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800", // Industrial workshop
    imgAfter: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=800"   // Large scale solar setup
  },
  {
    id: 3,
    title: "25kW Private School Rooftop",
    category: "Institutional",
    location: "Kondapur",
    capacity: "25 kWp",
    panels: "50 x 500W Mono-PERC",
    billBefore: "₹38,000 / month",
    billAfter: "₹4,200 / month",
    imgBefore: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800", // School campus
    imgAfter: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800"   // Solar panels angled
  }
];

export const FAQS = [
  {
    q: "How much roof space is required to install a solar system?",
    a: "On average, a 1kW solar rooftop installation requires approximately 80 to 100 square feet of shadow-free, clear space. A standard 3kW household system requires about 250-300 square feet of area."
  },
  {
    q: "What is the PM Surya Ghar Muft Bijli Yojana subsidy?",
    a: "It is the Central Government subsidy scheme offering ₹30,000 per kW for the first 2 kW of residential solar, and an additional ₹18,000 for the 3rd kW, capping at a maximum subsidy of ₹78,000 for a 3kW or higher system."
  },
  {
    q: "How does net metering work?",
    a: "Net metering is a billing mechanism that credits solar energy owners for the excess electricity they feed back into the utility grid. If you generate more power than you use during the day, the meter runs backward, offsetting your night consumption."
  },
  {
    q: "Will my solar panels work during power cuts or blackouts?",
    a: "In a standard Grid-Tied system, the solar inverter automatically shuts off during a power cut for safety reasons (to prevent electrocuting utility workers fixing the lines). If you require power during outages, you need a Hybrid Solar system with battery backup."
  },
  {
    q: "What maintenance is required for the solar panels?",
    a: "Solar panels require minimal maintenance, primarily cleaning to remove dust, bird droppings, and leaves. Under normal Hyderabad weather conditions, cleaning them with water once every two weeks is sufficient to keep efficiency high."
  },
  {
    q: "What is the typical lifespan and warranty on solar panels?",
    a: "Tier-1 solar panels come with a 10 to 12-year product material warranty, and a 25-year linear power performance warranty guaranteeing that panels will still generate at least 80-85% of their original output after 25 years."
  }
];

export const WARRANTY_SUPPORT = {
  panels: "25 Years Performance Warranty",
  inverter: "5-10 Years Manufacturer Warranty",
  workmanship: "5 Years Maintenance & Build Warranty",
  response: "24-Hour Service SLA response time in Hyderabad"
};
