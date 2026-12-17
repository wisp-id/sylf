#!/usr/bin/env node
/**
 * Sylf SDK
 * Created by Gilang Ramadan
 * Copyright (c) 2026 Wisp ID
 * SPDX-License-Identifier: MIT
 */

import { readFileSync } from "node:fs";

import { createConnectRelay } from "./index.js";

const env = process.env;
const walletsFile = env.SYLF_WALLETS_FILE;
const relay = createConnectRelay({
  port: Number(env.SYLF_PORT || 8787),
  host: env.SYLF_HOST || "127.0.0.1",
  stateFile: env.SYLF_STATE_FILE || undefined,
  wallets: walletsFile ? JSON.parse(readFileSync(walletsFile, "utf8")) : [],
  trustProxy: env.SYLF_TRUST_PROXY === "1",
});

relay.ready.then(
  (port) => console.log(`Sylf Connect relay listening on ${env.SYLF_HOST || "127.0.0.1"}:${port}`),
  (error: unknown) => {
    console.error(error);
    process.exit(1);
  },
);

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => {
    void relay.close().finally(() => process.exit(0));
  });
}
