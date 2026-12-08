# TAAK | Salesforce Technical Challenge

Salesforce DX workspace prepared for the TAAK live technical assessment.

## Assessment prerequisites

- Salesforce Developer Edition or Trailhead Playground.
- Visual Studio Code with the Salesforce Extension Pack.
- Salesforce CLI (`sf`), Git and a GitHub account.
- Google Meet screen sharing tested before the session.
- Node.js and npm (optional, for local linting and LWC tests).

## Salesforce metadata

| Component | API name / configuration | Purpose |
| --- | --- | --- |
| Custom object | `ChallengeUser__c` | Stores challenge user records. |
| Custom field | `Link__c` — Text(255) | Stores the associated URL. |
| Record type (optional) | `TAAK` | Organizes challenge records. |
| Lightning app (optional) | TAAK | Dedicated Lightning Experience workspace. |
| Custom tab (optional) | Challenge Users | Access to challenge records. |

The table documents the intended environment configuration. The default branch contains the Salesforce DX scaffold. The Challenge base branch contains the retrieved development metadata. No challenge solution is included in this baseline.

## Getting started

From the repository root, authenticate to your Salesforce Developer Edition org. Sign in with your Developer Edition user in the browser and authorize the CLI.

```powershell
sf org login web --instance-url https://login.salesforce.com --alias taak-dev --set-default
sf org open --target-org taak-dev
```

If OAuth reports that port `1717` is in use, identify the process in PowerShell. If it is an earlier Salesforce CLI login, cancel it with Ctrl+C in its terminal and retry.

```powershell
Get-NetTCPConnection -LocalPort 1717 -State Listen -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -Unique |
    ForEach-Object { Get-Process -Id $_ }
```

Retrieve the challenge metadata after it exists in the org.

```powershell
sf project retrieve start --manifest manifest/package.xml --target-org taak-dev
```

The Challenge base manifest selects the object, field, record type, custom tabs, and `TAAK_Admin` permission set. Switch to `taak/feature/001-Challenge-base` to use that manifest.

After metadata has been retrieved or implemented, deploy it to the intended development org:

```bash
sf project deploy start --source-dir force-app --target-org taak-dev
```

## Project structure

```text
force-app/main/default/   Salesforce metadata
config/                   Scratch org configuration
manifest/package.xml      Metadata retrieval manifest
scripts/                  Sample Apex and SOQL scripts
sfdx-project.json          Salesforce DX project settings
package.json              Local development tooling
```

## Quality checks

When applicable, install local dependencies and run the configured checks:

```bash
npm install
npm run lint
npm run test:unit
npm run prettier:verify
```

After Apex tests have been implemented and deployed:

```bash
sf apex run test --target-org taak-dev --test-level RunLocalTests --result-format human --wait 10
```

No test results or deployment success are claimed for the initial scaffold. Review the existing API version (53.0) before introducing metadata or language features that require a newer version.

## Version control and security

Keep the repository private unless sharing is authorized. Never commit org authentication files, access tokens, private keys, passwords, or real user data. Local Salesforce CLI caches and dependencies are excluded by `.gitignore`. Use small, descriptive commits and review `git status` before pushing.

## Scope

This repository is intended for the technical assessment only. Implementation decisions and test results will be documented as the challenge progresses.
