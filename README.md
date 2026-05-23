# CloudSecOps Toolkit

A browser-only MVP for practical Azure security hardening checklists.

## What it includes

- Interactive Azure Security Checklist
- Weighted scoring by control severity
- Category progress for Identity, Privileged Access, Network Security, Storage Security, Logging and Monitoring, and Backup and Recovery
- Top missing-control findings
- Markdown remediation report export
- Static privacy posture: no login, no Azure credentials, no tenant upload

## Stack

- Vite
- TypeScript
- Vitest
- Vanilla browser UI

## Run locally

```bash
npm install
npm run dev
```

## Test and build

```bash
npm test
npm run build
```

## Security note

This tool is a practical pre-flight, not a formal audit. Do not paste secrets, tokens, private keys, or sensitive tenant exports into any future contact or feedback workflow.
