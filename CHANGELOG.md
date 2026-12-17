# Changelog

## Overview

Release history for the Sylf package set.

### 1.0.0 — 2026-12-15

First Sylf release.

- Vexanium client (`@sylf/vexanium`): wallet connection through injected providers, embedded frames, or Sylf Connect; structured and multi-action transactions; resource requirements and VEX funding quotes; Vexanium Signing Requests; account and contract access; explorer routes; VEX EVM utilities.
- Sylf Connect (`@sylf/connect`, `@sylf/connect-relay`): end-to-end encrypted app-to-wallet pairing over a self-hostable relay, with a framework-free QR modal, request expiry, deduplication, cancellation, origin verification, offline delivery, and session restore.
- Antelope primitives: keys and signatures (`@sylf/crypto`), ABI codec (`@sylf/abi`), typed RPC with failover (`@sylf/rpc`), contracts and accounts (`@sylf/contract`, `@sylf/account`), transaction building and signing (`@sylf/antelope`), signing requests (`@sylf/signing-request`), and wallet sessions (`@sylf/session`).
- Generic EVM (`@sylf/evm`) and Solana (`@sylf/solana`) wallet access, and the Wisp Wallet connector (`@sylf/wallet-plugin-wisp`).

## License

MIT License.

Created by **Gilang Ramadan**. Copyright © 2026 Wisp ID.
