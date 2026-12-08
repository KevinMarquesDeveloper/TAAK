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
| Custom field | `Url__c` — Text(255) | Stores the associated URL. |
| Record type (optional) | `TAAK` | Organizes challenge records. |
| Lightning app (optional) | TAAK | Dedicated Lightning Experience workspace. |
| Custom tab (optional) | Challenge Users | Access to challenge records. |

The table documents the intended environment configuration. The initial archive contains a Salesforce DX scaffold; the org-specific metadata has not yet been retrieved. No challenge solution is included in this baseline.

## Getting started

From the repository root, authenticate your development org:

```bash
sf org login web --alias taak-dev --set-default
sf org open --target-org taak-dev
```

Create the required object and field in Setup if they do not already exist, then retrieve their metadata:

```bash
sf project retrieve start --metadata CustomObject:ChallengeUser__c --target-org taak-dev
```

Retrieve optional application, tab, layout and Home page metadata using their actual API names from the org, if applicable. Review the retrieved files before committing. The supplied manifest is a generic scaffold, not a complete environment manifest.

After metadata has been retrieved or implemented, deploy it to the intended development org:

```bash
sf project deploy start --source-dir force-app --target-org taak-dev
```

## Project structure

```text
force-app/main/default/   Salesforce metadata
config/                   Scratch org configuration
manifest/package.xml      Initial metadata manifest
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
