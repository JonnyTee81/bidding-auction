type ResetSafetyOptions = {
  allowLocalDbReset?: string | undefined;
  nodeEnv?: string | undefined;
};

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

export function assertSafeLocalResetTarget(databaseUrl: string, options: ResetSafetyOptions = {}) {
  if (options.allowLocalDbReset !== "true") {
    throw new Error("Refusing database reset without ALLOW_LOCAL_DB_RESET=true.");
  }
  if (options.nodeEnv === "production") {
    throw new Error("Refusing database reset in production.");
  }

  let url: URL;
  try {
    url = new URL(databaseUrl);
  } catch {
    throw new Error("Refusing database reset for an invalid database URL.");
  }

  const databaseName = decodeURIComponent(url.pathname.replace(/^\//, ""));
  const isRecognizedLocalTarget =
    (url.protocol === "postgres:" || url.protocol === "postgresql:") &&
    LOCAL_HOSTS.has(url.hostname) &&
    (!url.port || url.port === "5432") &&
    databaseName === "auction_house" &&
    !url.search &&
    !url.hash;

  if (!isRecognizedLocalTarget) {
    throw new Error("Refusing database reset except for the local Compose auction_house database.");
  }
}
