<p align="center"><img src="https://raw.githubusercontent.com/masonlab-one/fbr-invoicing/main/assets/logo.png" alt="MasonLab" width="96"></p>

# @masonlab/fbr-digital-invoicing

[![CI](https://github.com/masonlab-one/fbr-invoicing/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/masonlab-one/fbr-invoicing/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22.14-339933)](https://nodejs.org/)
[![License: MIT OR Apache-2.0](https://img.shields.io/badge/license-MIT%20OR%20Apache--2.0-blue)](https://github.com/masonlab-one/fbr-invoicing/tree/main/typescript#licence)
[![Docs](https://img.shields.io/badge/docs-docs.masonlab.one-2563EB)](https://docs.masonlab.one/packages/fbr-invoicing/)

> **Unofficial.** Not affiliated with, endorsed by, or supported by FBR or PRAL.

> **In development, not published yet.** The first release brings the invoice types and the offline validator.

The TypeScript sibling of the
[MasonLab.Fbr.DigitalInvoicing](https://github.com/masonlab-one/fbr-invoicing#readme) .NET packages. It catches the
mistakes FBR rejects most often before the network call, with the same rule ids and FBR error codes as the .NET
validator, and passes the same [conformance kit](https://github.com/masonlab-one/fbr-invoicing/tree/main/kit): all 28
FBR sandbox scenarios and the invalid-invoice vectors.

No runtime dependencies. Node.js 22.14 or later, and any bundler or runtime that loads ES modules.

## Contributing

See [CONTRIBUTING.md](https://github.com/masonlab-one/fbr-invoicing/blob/main/CONTRIBUTING.md). In `typescript/`:

```bash
npm ci
npm test            # unit and conformance tests against ../kit
npm run lint        # ESLint, strict type-checked
npm run typecheck
npm run format      # Prettier
npm run build
npm run api:update  # refresh etc/fbr-digital-invoicing.api.md after a public API change
```

## Licence

Licensed under either of [MIT](https://github.com/masonlab-one/fbr-invoicing/blob/main/LICENSE-MIT) or
[Apache-2.0](https://github.com/masonlab-one/fbr-invoicing/blob/main/LICENSE-APACHE), at your option.
