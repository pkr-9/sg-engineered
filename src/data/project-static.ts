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
        id: "tenderlink",
        companyName: "TenderLink",
        logoSrc: "/assets/clientlogo/tenderlink.png",
        websites: [
            { label: "Main Website", url: "https://etenderlink.com" },
            { label: "Other Page 1", url: "https://etenderlink.in" },
            { label: "Other Page 3", url: "https://tenderinfo.in/" },
            { label: "Other Page 6", url: "https://tendernews.in/" },
            // { label: "Other Page 2", url: "https://tenderlink.top/" },
            // { label: "Other Page 4", url: "https://tenderlink.online/" },
            // { label: "Other Page 5", url: "https://tenderlink.tech/" },
        ],
    },
    {
        id: "ashwamedh-group",
        companyName: "Ashwamedh",
        logoSrc: "/assets/clientlogo/ashwamedh-group.png",
        websites: [
            { label: "Main Website", url: "https://ashwamedh-group.vercel.app/" },
            { label: "Other Page 1", url: "https://ashvamedh.in/" },
        ],
    },
    {
        id: "deelhub",
        companyName: "DeelHub",
        logoSrc: "/assets/clientlogo/deelhub.png",
        websites: [
            { label: "Main Website", url: "https://deelhub.com/" },
            // { label: "Other Page 1", url: "https://deelhub.in/" },
            // { label: "Other Page 2", url: "https://deelhub.org/" },
            // { label: "Other Page 3", url: "https://deelhub.site/" },
            // { label: "Other Page 4", url: "https://deelhub.xyz/" },
            // { label: "Other Page 5", url: "https://deelhub.buzz/" },
            // { label: "Other Page 6", url: "https://deelhub.shop/" },
        ],
    },
    {
        id: "finance-tracker",
        companyName: "Personal Finance Tracker",
        logoSrc: "/assets/clientlogo/finance-tracker.svg",
        websites: [
            { label: "Main Site", url: "https://finance-tracker-react-omega.vercel.app/" },
        ],
    },
    {
        id: "airpratik-hvac",
        companyName: "AIRPratik HVAC",
        logoSrc: "/assets/clientlogo/airpratik-hvac.png",
        websites: [
            { label: "Main Website", url: "https://www.airpratikhvac.in/" },
            { label: "Other Page 1", url: "https://punehvac.site/" },
            { label: "Other Page 2", url: "https://puneinterior.site/" },
        ],
    },
    {
        id: "freerdp",
        companyName: "FreeRDP",
        logoSrc: "/assets/clientlogo/freerdp.png",
        websites: [
            { label: "Main Website", url: "https://info.zwscloud.in/" },
            { label: "Other Page 1", url: "https://freerdp.in/" },
        ],
    },
    {
        id: "true-force-security",
        companyName: "True Force Security Services",
        logoSrc: "/assets/clientlogo/true-force.png",
        websites: [
            { label: "Main Site", url: "https://true-force-security.vercel.app/" },
        ],
    },
    {
        id: "voltrun-cables",
        companyName: "Voltrun Cables",
        logoSrc: "/assets/clientlogo/voltrun.png",
        websites: [
            { label: "Main Site", url: "https://voltrun-cables-react.vercel.app/" },
        ],
    },
    {
        id: "studio-ck",
        companyName: "Studio CK",
        logoSrc: "/assets/clientlogo/studio-ck.png",
        websites: [
            { label: "Main Site", url: "https://celebration-studio-stories.vercel.app/" },
        ],
    },
    {
        id: "oronex",
        companyName: "Oronex",
        logoSrc: "/assets/clientlogo/oronex.png",
        websites: [
            { label: "Main Site", url: "https://oronex.in/" },
        ],
    },
    {
        id: "monarch-spaces",
        companyName: "Monarch Spaces",
        logoSrc: "/assets/clientlogo/monarch-spaces.png",
        websites: [
            { label: "Main Site", url: "https://monarch-spaces.vercel.app/" },
        ],
    },
    {
        id: "bhairavnath-skyline",
        companyName: "Bhairavnath Skyline",
        logoSrc: "/assets/clientlogo/bhairavnath-skyline.png",
        websites: [
            { label: "Main Site", url: "https://bhairavnath-skyline.vercel.app/" },
        ],
    },
    {
        id: "sky-desk",
        companyName: "SkyDesk360",
        logoSrc: "/assets/clientlogo/sky-desk.png",
        websites: [
            { label: "Main Site", url: "https://skydesk-psi.vercel.app/" },
        ],
    },
    {
        id: "SG Digital Solutions",
        companyName: "SG Digital Solutions",
        logoSrc: "/assets/clientlogo/sg-digital-solutions.png",
        websites: [
            { label: "Main Site", url: "https://digital-solutions-gold.vercel.app/" },
        ],
    },
    {
        id: "infra-tech",
        companyName: "Infra Tech",
        logoSrc: "/assets/clientlogo/infra-tech.png",
        websites: [
            { label: "Main Site", url: "https://infra-tech-three.vercel.app/" },
        ],
    },
    {
        id: "swpris",
        companyName: "Swpris",
        logoSrc: "/assets/clientlogo/swpris.png",
        websites: [
            { label: "Main Site", url: "https://swpris.site/" },
        ],
    },
];