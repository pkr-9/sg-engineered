import emailjs from "@emailjs/browser";

export type ContactEmailPayload = {
    username: string;
    email: string;
    message: string;
};

type EmailJsConfig = {
    serviceId: string;
    templateId: string;
    publicKey: string;
};

const FALLBACK_EMAILJS_CONFIG: EmailJsConfig = {
    serviceId: "service_5ga16bs",
    templateId: "template_co30skn",
    publicKey: "V9AHbaO9rFDMRk7ba",
};

function getEmailJsConfig(): EmailJsConfig {
    const serviceId =
        import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ||
        FALLBACK_EMAILJS_CONFIG.serviceId;
    const templateId =
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() ||
        FALLBACK_EMAILJS_CONFIG.templateId;
    const publicKey =
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ||
        FALLBACK_EMAILJS_CONFIG.publicKey;

    const missing: string[] = [];
    if (!serviceId) missing.push("VITE_EMAILJS_SERVICE_ID");
    if (!templateId) missing.push("VITE_EMAILJS_TEMPLATE_ID");
    if (!publicKey) missing.push("VITE_EMAILJS_PUBLIC_KEY");

    if (missing.length > 0) {
        throw new Error(
            `Contact form is not configured. Missing: ${missing.join(", ")}.`,
        );
    }

    return { serviceId, templateId, publicKey };
}

export async function sendContactMessage(payload: ContactEmailPayload) {
    const config = getEmailJsConfig();

    return emailjs.send(
        config.serviceId,
        config.templateId,
        {
            from_name: payload.username,
            from_email: payload.email,
            reply_to: payload.email,
            subject: `Portfolio contact from ${payload.username}`,
            message: payload.message,
        },
        config.publicKey,
    );
}
