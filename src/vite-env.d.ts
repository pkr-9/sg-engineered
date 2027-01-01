/// <reference types="vite/client" />

declare module "*tenderlink.json?public" {
    const content: ReturnType<typeof import("../build/projects").readTenderLink>;
    export default content;
}

declare module "*financetracker.json?public" {
    const content: ReturnType<typeof import("../build/projects").readFinanceTracker>;
    export default content;
}

declare module "*tenderlink.json?summary" {
    const summary: ReturnType<typeof import("../build/projects").professionalSummary>;
    export default summary;
}

declare module "*tenderlink.json?workflow" {
    const workflow: ReturnType<typeof import("../build/projects").tenderWorkflow>;
    export default workflow;
}

declare module "*financetracker.json?summary" {
    const summary: ReturnType<typeof import("../build/projects").personalSummary>;
    export default summary;
}

declare module "*financetracker.json?launcher" {
    const details: ReturnType<typeof import("../build/projects").launcherDetails>;
    export default details;
}

declare const __BUILD_YEAR__: number;

interface ImportMetaEnv {
    readonly VITE_EMAILJS_SERVICE_ID: string;
    readonly VITE_EMAILJS_TEMPLATE_ID: string;
    readonly VITE_EMAILJS_PUBLIC_KEY: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
