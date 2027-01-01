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
            { label: "Other Page 2", url: "https://tenderinfo.in/" },
            { label: "Other Page 3", url: "https://tendernews.in/" },
            { label: "Other Page 4", url: "https://tenderlink.store/" },
            { label: "Other Page 6", url: "https://tenderlink.top/" },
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
        id: "ashwamedh-media",
        companyName: "Ashwamedh Media",
        logoSrc: "/assets/clientlogo/ashwamedh-media.png",
        websites: [
            { label: "Main Website", url: "https://media.ashvamedh.in/" },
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
        id: "complete-mep-solutions",
        companyName: "Complete MEP Solutions",
        logoSrc: "/assets/clientlogo/complete-mep-solution.png",
        websites: [
            { label: "Main Site", url: "https://completemepsolution.com" },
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
        id: "biz-pe",
        companyName: "BizPe",
        logoSrc: "/assets/clientlogo/biz-pe.png",
        websites: [
            { label: "Main Site", url: "https://biz-pe.vercel.app/" },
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
        id: "oronex",
        companyName: "Oronex",
        logoSrc: "/assets/clientlogo/oronex.png",
        websites: [
            { label: "Main Site", url: "https://oronex.in/" },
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
        id: "sky-desk",
        companyName: "SkyDesk360",
        logoSrc: "/assets/clientlogo/sky-desk.png",
        websites: [
            { label: "Main Site", url: "https://skydesk-psi.vercel.app/" },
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
];

export const PREVIEW_COMPANIES = STATIC_PROJECTS.slice(0, 12);
export const WEBSITE_COUNT = STATIC_PROJECTS.reduce((total, company) => total + company.websites.length, 0);

export function findCompanies(query: string) {
    const term = query.trim().toLowerCase();
    if (!term) return STATIC_PROJECTS;
    return STATIC_PROJECTS.filter(company =>
        company.companyName.toLowerCase().includes(term) ||
        company.websites.some(site => new URL(site.url).hostname.includes(term))
    );
}
