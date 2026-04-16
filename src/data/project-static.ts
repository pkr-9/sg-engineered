export type StaticProjectWebsite = {
    label: string;
    url: string;
};

export type StaticProjectCompany = {
    id: string;
    companyName: string;
    logoSrc: string;
    websites: StaticProjectWebsite[];
};

export const STATIC_PROJECTS: StaticProjectCompany[] = [
    {
        id: "aurora-studio",
        companyName: "Aurora Studio",
        logoSrc: "/assets/clientlogo/aurora-studio.png",
        websites: [
            { label: "Main Website", url: "https://aurora-studio.example.com" },
            { label: "Landing Page", url: "https://aurora-studio.example.com/launch" },
            { label: "Main Website", url: "https://aurora-studio.example.com" },
            { label: "Landing Page", url: "https://aurora-studio.example.com/launch" },
            { label: "Main Website", url: "https://aurora-studio.example.com" },
            { label: "Landing Page", url: "https://aurora-studio.example.com/launch" },
            { label: "Main Website", url: "https://aurora-studio.example.com" },
            { label: "Landing Page", url: "https://aurora-studio.example.com/launch" },
            { label: "Main Website", url: "https://aurora-studio.example.com" },
            { label: "Landing Page", url: "https://aurora-studio.example.com/launch" },
        ],
    },
    {
        id: "northstar-dental",
        companyName: "Northstar Dental",
        logoSrc: "/assets/clientlogo/northstar-dental.png",
        websites: [
            { label: "Clinic Website", url: "https://northstar-dental.example.com" },
            { label: "Appointment Portal", url: "https://northstar-dental.example.com/book" },
        ],
    },
    {
        id: "pixelcart-commerce",
        companyName: "PixelCart Commerce",
        logoSrc: "/assets/clientlogo/pixelcart-commerce.png",
        websites: [
            { label: "Storefront", url: "https://pixelcart-commerce.example.com" },
            { label: "Offer Page", url: "https://pixelcart-commerce.example.com/deals" },
        ],
    },
    {
        id: "greennest-interiors",
        companyName: "GreenNest Interiors",
        logoSrc: "/assets/clientlogo/greennest-interiors.png",
        websites: [
            { label: "Portfolio Site", url: "https://greennest-interiors.example.com" },
            { label: "Showroom", url: "https://greennest-interiors.example.com/showroom" },
        ],
    },
    {
        id: "metrofit-academy",
        companyName: "MetroFit Academy",
        logoSrc: "/assets/clientlogo/metrofit-academy.png",
        websites: [
            { label: "Main Site", url: "https://metrofit-academy.example.com" },
            { label: "Admissions", url: "https://metrofit-academy.example.com/admissions" },
            { label: "Programs", url: "https://metrofit-academy.example.com/programs" },
        ],
    },
    {
        id: "bluepeak-finance",
        companyName: "BluePeak Finance",
        logoSrc: "/assets/clientlogo/bluepeak-finance.png",
        websites: [
            { label: "Corporate Site", url: "https://bluepeak-finance.example.com" },
            { label: "Investor Portal", url: "https://bluepeak-finance.example.com/investors" },
        ],
    },
    {
        id: "solace-clinic",
        companyName: "Solace Clinic",
        logoSrc: "/assets/clientlogo/solace-clinic.png",
        websites: [
            { label: "Medical Site", url: "https://solace-clinic.example.com" },
            { label: "Consultation Page", url: "https://solace-clinic.example.com/consult" },
        ],
    },
    {
        id: "harbour-law",
        companyName: "Harbour Law",
        logoSrc: "/assets/clientlogo/harbour-law.png",
        websites: [
            { label: "Law Firm Site", url: "https://harbour-law.example.com" },
            { label: "Case Studies", url: "https://harbour-law.example.com/cases" },
        ],
    },
    {
        id: "ember-events",
        companyName: "Ember Events",
        logoSrc: "/assets/clientlogo/ember-events.png",
        websites: [
            { label: "Event Site", url: "https://ember-events.example.com" },
            { label: "Packages", url: "https://ember-events.example.com/packages" },
        ],
    },
    {
        id: "orbit-travel",
        companyName: "Orbit Travel",
        logoSrc: "/assets/clientlogo/orbit-travel.png",
        websites: [
            { label: "Travel Hub", url: "https://orbit-travel.example.com" },
            { label: "Holiday Deals", url: "https://orbit-travel.example.com/deals" },
        ],
    },
    {
        id: "cedar-real-estate",
        companyName: "Cedar Real Estate",
        logoSrc: "/assets/clientlogo/cedar-real-estate.png",
        websites: [
            { label: "Property Site", url: "https://cedar-real-estate.example.com" },
            { label: "Listings", url: "https://cedar-real-estate.example.com/listings" },
        ],
    },
    {
        id: "nova-cafe",
        companyName: "Nova Cafe",
        logoSrc: "/assets/clientlogo/nova-cafe.png",
        websites: [
            { label: "Cafe Website", url: "https://nova-cafe.example.com" },
            { label: "Menu", url: "https://nova-cafe.example.com/menu" },
        ],
    },
    {
        id: "quantum-labs",
        companyName: "Quantum Labs",
        logoSrc: "/assets/clientlogo/quantum-labs.png",
        websites: [
            { label: "Lab Website", url: "https://quantum-labs.example.com" },
            { label: "Research Hub", url: "https://quantum-labs.example.com/research" },
        ],
    },
    {
        id: "velvet-fashion",
        companyName: "Velvet Fashion",
        logoSrc: "/assets/clientlogo/velvet-fashion.png",
        websites: [
            { label: "Fashion Store", url: "https://velvet-fashion.example.com" },
            { label: "Lookbook", url: "https://velvet-fashion.example.com/lookbook" },
        ],
    },
    {
        id: "apex-logistics",
        companyName: "Apex Logistics",
        logoSrc: "/assets/clientlogo/apex-logistics.png",
        websites: [
            { label: "Logistics Site", url: "https://apex-logistics.example.com" },
            { label: "Shipment Tracking", url: "https://apex-logistics.example.com/track" },
        ],
    },
    {
        id: "prism-education",
        companyName: "Prism Education",
        logoSrc: "/assets/clientlogo/prism-education.png",
        websites: [
            { label: "Education Site", url: "https://prism-education.example.com" },
            { label: "Courses", url: "https://prism-education.example.com/courses" },
            { label: "Apply Now", url: "https://prism-education.example.com/apply" },
        ],
    },
];