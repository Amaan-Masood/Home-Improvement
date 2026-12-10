export const company = {
  brand: "Home Improvement Services Ltd",
  email: "contact@homeimprovementservices.uk.com",
  companyNumber: "16590589",
  phone: "07508 693 030",
  phoneHref: "tel:+447508693030",
  whatsappHref: "https://wa.me/447508693030",
  address: "20 Ilsley Road, Birmingham, England, B23 6EP",
};

export const quotationLabel = "Book your free quotation";

export type Category = "solar" | "heating" | "insulation" | "ev";

export const categories: {
  id: Category;
  name: string;
  description: string;
  image: string;
  alt: string;
}[] = [
  {
    id: "solar",
    name: "Solar & storage",
    description: "Install solar panels and store the electricity you generate for later.",
    image: "solar-installation",
    alt: "An installer guiding a solar panel into position on a slate roof",
  },
  {
    id: "heating",
    name: "Heating & cooling",
    description: "Find the right heat pump, boiler or air conditioning for your home.",
    image: "heat-pump",
    alt: "An outdoor heat pump beside a brick wall",
  },
  {
    id: "insulation",
    name: "Home insulation",
    description: "Reduce heat loss through the roof and walls.",
    image: "loft",
    alt: "Insulation fitted between timber joists in a loft",
  },
  {
    id: "ev",
    name: "EV charging",
    description: "Get a charging point suited to your car and driveway.",
    image: "ev",
    alt: "A wall-mounted charger beside an electric car",
  },
];

export type Service = {
  slug: string;
  category: Category;
  name: string;
  summary: string;
  image: string;
  alt: string;
  introduction: string;
  benefits: { title: string; detail: string }[];
  checks: string[];
  funding?: string;
};

export const services: Service[] = [
  {
    slug: "solar-panels",
    category: "solar",
    name: "Solar panels & inverters",
    summary: "We install solar panels and inverters sized for your roof and the way you use electricity.",
    image: "solar",
    alt: "Solar panels fitted on a Midlands home's pitched roof",
    introduction: "Solar photovoltaic panels turn daylight into electricity, and an inverter makes it usable in your home. We assess your roof, design and install your solar system, and explain whether battery storage could help you use more of the electricity you generate.",
    benefits: [
      { title: "Use your own electricity", detail: "Run more of the appliances you already use while your panels are generating." },
      { title: "Build the right system", detail: "Choose a setup that takes your roof, household usage and any future battery or EV plans into account." },
      { title: "Explore export options", detail: "We’ll explain what you may need to export surplus electricity to the grid and discuss whether an export tariff is an option." },
    ],
    checks: ["Roof orientation, pitch, condition and shade", "How much electricity you use and when you use it", "Space for an inverter and any future battery"],
  },
  {
    slug: "battery-storage",
    category: "solar",
    name: "Battery storage",
    summary: "Store electricity from new or existing solar panels for use later in the day.",
    image: "battery",
    alt: "A home battery and inverter fitted to a utility wall",
    introduction: "A battery can store spare electricity while your solar panels are generating and make it available later, when you may need it more. You can plan battery storage as part of a new solar system or check whether it can be added to an existing one.",
    benefits: [
      { title: "Use more of your solar", detail: "Keep some of your daytime generation for the evening." },
      { title: "Match your household", detail: "Size storage around typical energy use and the amount your panels can produce." },
      { title: "Review tariff options", detail: "Some systems can charge at lower-cost times when your tariff supports it." },
    ],
    checks: ["Your current inverter and system compatibility", "Usable battery capacity, location and ventilation", "Your daily demand, tariff and any backup requirements"],
  },
  {
    slug: "air-source-heat-pumps",
    category: "heating",
    name: "Air source heat pumps",
    summary: "Explore an efficient way to heat your home and water, with grant guidance where relevant.",
    image: "heat-pump",
    alt: "An outdoor air source heat pump fitted beside a brick house",
    introduction: "An air source heat pump transfers heat from outside air to your home. A well-designed system can supply space heating and hot water. A survey helps check whether your home is ready and whether any changes to radiators or insulation are worth doing first.",
    benefits: [
      { title: "Steady heating", detail: "An appropriately sized system is designed to keep the house comfortable at lower water temperatures." },
      { title: "Heating and hot water", detail: "We’ll explain how the heat pump and cylinder would work together in your home." },
      { title: "Possible grant support", detail: "We’ll check whether your property and proposed installation may qualify for heat pump funding." },
    ],
    checks: ["Property heat loss and insulation", "Radiator sizing and hot-water cylinder space", "Outdoor-unit position and installation requirements"],
    funding: "heat-pump-funding",
  },
  {
    slug: "loft-insulation",
    category: "insulation",
    name: "Loft insulation",
    summary: "Keep more heat inside your home by improving the insulation above the ceiling.",
    image: "loft",
    alt: "A timber loft with mineral wool insulation between the joists",
    introduction: "In a home with a cold loft, insulation at ceiling level slows heat loss into the roof space. A survey can tell you whether the loft needs a top-up or a different approach, especially where you use it for storage or have damp or ventilation concerns.",
    benefits: [
      { title: "Retain more warmth", detail: "A properly insulated loft helps rooms below hold heat for longer." },
      { title: "Improve comfort", detail: "Reducing heat loss can make upstairs temperatures feel more consistent." },
      { title: "Plan around your loft", detail: "Check access, boarding and ventilation before deciding how to insulate." },
    ],
    checks: ["Existing insulation depth and condition", "Loft access, ventilation and signs of moisture", "Storage requirements, cables and water tanks"],
    funding: "warm-homes-local-grant",
  },
  {
    slug: "cavity-wall-insulation",
    category: "insulation",
    name: "Cavity wall insulation",
    summary: "Check whether your walls are suitable for cavity insulation or existing insulation needs attention.",
    image: "wall",
    alt: "Brickwork being inspected during a property survey",
    introduction: "Some homes have an outer and inner wall separated by a cavity. Where the cavity and brickwork are suitable, insulation can reduce heat escaping through the walls. If existing insulation is damaged or contributing to problems, ask about a separate assessment for extraction.",
    benefits: [
      { title: "Reduce wall heat loss", detail: "Insulate suitable unfilled cavities to help the home retain warmth." },
      { title: "Assess your wall condition", detail: "Identify exposure, damp or other issues that affect what is appropriate." },
      { title: "Address existing problems", detail: "Get advice on whether previously installed material should be investigated or removed." },
    ],
    checks: ["Wall construction and cavity condition", "Brickwork, pointing and weather exposure", "Any evidence of moisture or earlier insulation"],
    funding: "warm-homes-local-grant",
  },
  {
    slug: "ev-charging",
    category: "ev",
    name: "EV charger installation",
    summary: "Set up convenient charging at home or at work with a charger matched to the property.",
    image: "ev",
    alt: "A charge point on a brick wall beside an electric car",
    introduction: "A dedicated charge point makes it easier to plug in your electric car where you park. The right charger and installation depend on your electrical supply, cable route, vehicle and parking arrangement.",
    benefits: [
      { title: "Charge where you park", detail: "Plan the charger position and cable reach around your driveway or business parking." },
      { title: "Set a charging schedule", detail: "Explore smart charging and how it could fit with off-peak tariffs." },
      { title: "Combine with solar", detail: "Ask whether a compatible charger could make use of your surplus solar generation." },
    ],
    checks: ["Off-street parking and charger placement", "Electrical supply and the cable route", "Your vehicle, preferred tariff and any solar integration"],
  },
  {
    slug: "air-conditioning",
    category: "heating",
    name: "Air conditioning",
    summary: "Stay comfortable through warmer months with a system designed for the rooms you use.",
    image: "air-conditioning",
    alt: "An air conditioning unit above the window in a living room",
    introduction: "A fixed air conditioning system can be a practical option for a sun-facing room, a loft conversion or a home office. Many modern units can also provide heating. A survey will help determine what capacity and type of system the space needs.",
    benefits: [
      { title: "Cooling for specific rooms", detail: "Choose a system around the spaces you want to keep comfortable." },
      { title: "Year-round flexibility", detail: "Ask about reversible units for both cooling and supplementary heating." },
      { title: "A planned installation", detail: "Review the indoor and outdoor locations, maintenance access and noise considerations." },
    ],
    checks: ["Room size, glazing and sun exposure", "Indoor and outdoor installation positions", "Electrical supply and a suitable condensate route"],
  },
  {
    slug: "boiler-installation",
    category: "heating",
    name: "Boiler installation & upgrades",
    summary: "Compare replacement boiler options for your home’s heating and hot-water needs.",
    image: "boiler",
    alt: "A modern boiler fitted to a utility room wall",
    introduction: "If your boiler is ageing or struggling to keep up, an assessment can help you compare a replacement with other heating options. Homes with several bathrooms or different patterns of hot-water use may need a different setup.",
    benefits: [
      { title: "Right-sized heating", detail: "Match the boiler and controls to your home and hot-water demand." },
      { title: "Compare alternatives", detail: "Discuss combi, system and other options where appropriate for the property." },
      { title: "Check installer credentials", detail: "Gas work should be carried out by an engineer registered for the relevant work with Gas Safe." },
    ],
    checks: ["Your existing heating system, controls and fuel supply", "Household demand for hot water", "Flue location, available space and access"],
  },
  {
    slug: "commercial-solar",
    category: "solar",
    name: "Commercial solar",
    summary: "We install commercial solar systems sized around your site, operating hours and electricity demand.",
    image: "commercial",
    alt: "Rows of solar panels on a commercial building",
    introduction: "For a site that operates during the day, solar generation may line up with a significant share of electricity use. We design and install solar systems for offices, workshops and industrial units, with battery storage where it suits the site.",
    benefits: [
      { title: "Use power during operating hours", detail: "Review when equipment and facilities draw power, then compare it with likely solar generation." },
      { title: "Plan around the building", detail: "Consider roof space, structure, access and lease or landlord requirements." },
      { title: "Compare complete systems", detail: "Discuss panels, inverters and whether storage or charge points suit the site." },
    ],
    checks: ["Your site’s electricity consumption and operating hours", "Roof condition, space and any owner permissions", "Electrical connection, export limits and installation access"],
  },
];

export const enquiryOptions = [
  ...services.map((service) => ({ value: service.slug, label: service.name })),
  { value: "funding", label: "Grants & funding guidance" },
  { value: "general", label: "General enquiry or help choosing an upgrade" },
];

export const faqs = [
  {
    question: "Do I need to know which upgrade I want?",
    answer: "You can start with the problem you want to solve, such as hard-to-heat rooms or high daytime electricity use. We’ll ask a few questions and explain which services are worth looking into for your property.",
  },
  {
    question: "Is the first assessment free?",
    answer: "Your initial home assessment is free, with no obligation to proceed. We’ll explain the work and costs before you decide whether to book an installation.",
  },
  {
    question: "How do I know if I can get a grant?",
    answer: "We check which grants may suit your property and the work you’re considering. Eligibility and funding availability depend on the relevant scheme’s rules and assessment.",
  },
  {
    question: "Who carries out the installation?",
    answer: "Our team installs solar panels directly. We manage other upgrades with certified installation partners where needed. We’ll explain who will do the work, what the quote includes and which warranties apply.",
  },
  {
    question: "Can you help if I already have solar panels?",
    answer: "Yes. We can discuss adding a compatible battery or linking an EV charge point to an existing system. Have your panel and inverter details to hand if you know them.",
  },
  {
    question: "What about servicing, repairs or warranties?",
    answer: "Ask what monitoring, servicing and warranty cover is included with the proposed system. If you already have equipment, tell us what you have so we can discuss who to contact about a service or repair.",
  },
  {
    question: "Can landlords or businesses enquire?",
    answer: "Yes. Let us know whether you are a landlord, tenant or business when you get in touch. Permissions, relevant funding and installation requirements depend on the property and the work.",
  },
  {
    question: "Where do you cover?",
    answer: "We cover Birmingham and the West Midlands. Share your postcode so we can confirm availability for your property.",
  },
  {
    question: "When will I know the price?",
    answer: "Once we’ve assessed your property, we’ll provide a quote and explain the work, costs and warranties before you decide.",
  },
];

export const steps = [
  {
    title: "Tell us about your home",
    description: "Book a free quotation and tell us your postcode and the upgrades you’re considering.",
  },
  {
    title: "Talk through your options",
    description: "We’ll arrange your assessment, discuss the work and check any grants that could help.",
  },
  {
    title: "Review a tailored quote",
    description: "We’ll set out the work, costs and warranties, then arrange installation if you choose to go ahead.",
  },
];


export const quotationServices = [
  { value: "air-source-heat-pumps", label: "ASHP (air source heat pump)" },
  { value: "solar-panels", label: "Solar panels + inverter" },
];

export const propertyTypes = [
  { value: "house", label: "House" },
  { value: "bungalow", label: "Bungalow" },
  { value: "flat-maisonette", label: "Flat/Maisonette" },
];

export const tenureTypes = [
  { value: "owner", label: "Private Owner" },
  { value: "tenant", label: "Private Tenant" },
];
