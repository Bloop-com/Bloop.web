/**
 * Environment Variable Validation
 * 
 * 🚨 SEC-001 FIX: Fail-fast validation for required secrets
 * 
 * This module validates that all required environment variables are present
 * at build/runtime. If any are missing, the app crashes immediately with
 * a clear error message instead of failing silently later.
 * 
 * Usage:
 *   import { env } from '@/lib/env';
 *   const apiKey = env.NEXT_PUBLIC_KLIPY_API_KEY;
 */

import { z } from "zod";

// === CLIENT-SIDE ENVIRONMENT SCHEMA ===
// Variables prefixed with NEXT_PUBLIC_ are exposed to the browser

const clientEnvSchema = z.object({
    NEXT_PUBLIC_KLIPY_API_KEY: z
        .string()
        .min(10, "NEXT_PUBLIC_KLIPY_API_KEY must be at least 10 characters")
        .describe("KLIPY GIF API key"),

    NEXT_PUBLIC_USE_MOCK_SOCKET: z
        .enum(["true", "false"])
        .default("true")
        .describe("Use mock WebSocket adapter instead of real connection"),

    NEXT_PUBLIC_WS_URL: z
        .string()
        .url()
        .optional()
        .describe("WebSocket server URL for real-time features"),
});

// === SERVER-SIDE ENVIRONMENT SCHEMA ===
// These are only available in Node.js (API routes, getServerSideProps)

const serverEnvSchema = z.object({
    // Add server-only secrets here when backend is ready
    // DATABASE_URL: z.string().url(),
    // JWT_SECRET: z.string().min(32),
});

// === VALIDATION FUNCTION ===

function validateEnv<T extends z.ZodTypeAny>(
    schema: T,
    env: Record<string, string | undefined>,
    label: string
): z.infer<T> {
    const result = schema.safeParse(env);

    if (!result.success) {
        const errors = result.error.flatten().fieldErrors as Record<string, string[] | undefined>;
        const missingVars = Object.entries(errors)
            .map(([key, messages]) => `  - ${key}: ${(messages ?? []).join(", ")}`)
            .join("\n");

        console.error(`
╔════════════════════════════════════════════════════════════════╗
║  🚨 ENVIRONMENT VALIDATION FAILED (${label})                   
╠════════════════════════════════════════════════════════════════╣
║  Missing or invalid environment variables:
${missingVars}
║
║  Create a .env.local file with the required variables.
║  See .env.local.example for reference.
╚════════════════════════════════════════════════════════════════╝
`);
        throw new Error(`Environment validation failed: ${label}`);
    }

    return result.data;
}

// === VALIDATED ENVIRONMENT EXPORTS ===

// Client environment (safe to use in browser)
export const clientEnv = validateEnv(
    clientEnvSchema,
    {
        NEXT_PUBLIC_KLIPY_API_KEY: process.env.NEXT_PUBLIC_KLIPY_API_KEY,
        NEXT_PUBLIC_USE_MOCK_SOCKET: process.env.NEXT_PUBLIC_USE_MOCK_SOCKET,
        NEXT_PUBLIC_WS_URL: process.env.NEXT_PUBLIC_WS_URL,
    },
    "Client"
);

// Server environment (only in Node.js context)
// Uncomment when backend secrets are added
// export const serverEnv = validateEnv(
//     serverEnvSchema,
//     process.env as Record<string, string>,
//     "Server"
// );

// === CONVENIENCE EXPORTS ===

/**
 * Combined environment object for easy access
 * Use this as your single source of truth for env vars
 */
export const env = {
    ...clientEnv,
    // ...serverEnv, // Uncomment when server vars are added
} as const;

// Type for consumers
export type Env = typeof env;
