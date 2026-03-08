import fs from "node:fs";
import path from "node:path";
import type { CapacitorConfig } from "@capacitor/cli";

function readEnvVarFromFile(name: string): string | undefined {
  const envFilePath = path.resolve(process.cwd(), ".env.production");
  if (!fs.existsSync(envFilePath)) return undefined;

  const lines = fs.readFileSync(envFilePath, "utf8").split(/\r?\n/);
  const prefix = `${name}=`;
  const line = lines.find((entry) => entry.trim().startsWith(prefix));
  if (!line) return undefined;

  const value = line.slice(line.indexOf("=") + 1).trim();
  return value.replace(/^['\"]|['\"]$/g, "");
}

function toOrigin(url: string): string {
  try {
    return new URL(url).origin;
  } catch {
    return "";
  }
}

function asBoolean(value: string | undefined, fallback: boolean): boolean {
  if (!value) return fallback;
  const normalized = value.trim().toLowerCase();
  if (normalized === "1" || normalized === "true" || normalized === "yes") return true;
  if (normalized === "0" || normalized === "false" || normalized === "no") return false;
  return fallback;
}

const explicitServerUrl = (
  process.env.CAPACITOR_SERVER_URL ??
  readEnvVarFromFile("CAPACITOR_SERVER_URL") ??
  ""
).trim();

const fallbackApiBase = (
  process.env.VITE_API_BASE_URL ??
  readEnvVarFromFile("VITE_API_BASE_URL") ??
  ""
).trim();

const remoteServerUrl = explicitServerUrl || toOrigin(fallbackApiBase);

const forceRemoteUpdates = asBoolean(
  process.env.FORCE_REMOTE_UPDATES ?? readEnvVarFromFile("FORCE_REMOTE_UPDATES"),
  false,
);

if (forceRemoteUpdates && !remoteServerUrl) {
  throw new Error(
    "FORCE_REMOTE_UPDATES=true requires CAPACITOR_SERVER_URL (or VITE_API_BASE_URL with a valid origin).",
  );
}

const config: CapacitorConfig = {
  appId: "com.focusflow.rpg",
  appName: "FocusFlow RPG",
  webDir: "dist/public",
  bundledWebRuntime: false,
  server: remoteServerUrl
    ? {
        androidScheme: "https",
        url: remoteServerUrl,
        cleartext: remoteServerUrl.startsWith("http://"),
      }
    : {
        androidScheme: "https",
      },
};

export default config;
