"use server";
import { contactSchema } from "@/lib/schemas/contact";

export type ContactState = {
    ok: boolean;
    message?: string;
    errors?: Record<string, string[]>;
};

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
    const parsed = contactSchema.safeParse({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
    });

    if (!parsed.success) {
        return { ok: false, errors: toFieldErrors(parsed.error) };
    }
    console.log("contact submission", parsed.data);  // 终端可见
    return { ok: true, message: "收到，我会尽快回复。" };
}

function toFieldErrors(error: { issues: { path: PropertyKey[]; message: string }[] }) {
    const out: Record<string, string[]> = {};
    for (const issue of error.issues) {
        const key = String(issue.path[0] ?? "form");
        (out[key] ??= []).push(issue.message);
    }
    return out;
}