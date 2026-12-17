# 🛡️ ShipGuard AI — Automated Release & Security Gate for Atlassian Forge

**ShipGuard AI** is an AI-powered security auditing and release-readiness assistant built on **Atlassian Forge** for **Codegeist 2026**. It embeds directly into **Jira Issues** and integrates with **Atlassian Rovo** to catch security vulnerabilities, access control gaps, smart contract/asset transfer risks, and incomplete specifications *before* engineering teams ship to production.

---

## 🚀 Key Features

- **Jira Issue Security Panel (`jira:issuePanel`):** Automatically scans Jira issue summaries, descriptions, and acceptance criteria on load to compute a real-time **Risk Score (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`)** and **Release Gate Status (`READY` vs `BLOCKED`)**.
- **Atlassian Rovo Security Auditor (`rovo:agent`):** Conversational AI agent inside Jira that audits tasks on demand, generates pre-deployment security checklists, and verifies edge-case coverage using the `analyze-issue-risk` Forge Action.
- **Smart Contract & Web3/Backend Risk Heuristics:** Detects high-risk surfaces including authentication/RBAC changes, token/bridge/withdrawal logic, external input injection, and hardcoded credential exposure.
- **Zero-Egress Forge Architecture:** Runs natively on Atlassian Forge Node.js 22 runtime using least-privilege Jira scopes (`read:jira-work`, `write:jira-work`).

---

## 🏗️ Architecture

# 🛡️ ShipGuard AI — Automated Release & Security Gate for Atlassian Forge

**ShipGuard AI** is an AI-powered security auditing and release-readiness assistant built on **Atlassian Forge** for **Codegeist 2026**. It embeds directly into **Jira Issues** and integrates with **Atlassian Rovo** to catch security vulnerabilities, access control gaps, smart contract/asset transfer risks, and incomplete specifications *before* engineering teams ship to production.

---

## 🚀 Key Features

- **Jira Issue Security Panel (`jira:issuePanel`):** Automatically scans Jira issue summaries, descriptions, and acceptance criteria on load to compute a real-time **Risk Score (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`)** and **Release Gate Status (`READY` vs `BLOCKED`)**.
- **Atlassian Rovo Security Auditor (`rovo:agent`):** Conversational AI agent inside Jira that audits tasks on demand, generates pre-deployment security checklists, and verifies edge-case coverage using the `analyze-issue-risk` Forge Action.
- **Smart Contract & Web3/Backend Risk Heuristics:** Detects high-risk surfaces including authentication/RBAC changes, token/bridge/withdrawal logic, external input injection, and hardcoded credential exposure.
- **Zero-Egress Forge Architecture:** Runs natively on Atlassian Forge Node.js 22 runtime using least-privilege Jira scopes (`read:jira-work`, `write:jira-work`).

---

## 🏗️ Architecture

- `manifest.yml` — Forge modules (`jira:issuePanel`, `rovo:agent`, `action`, `function`)
- `package.json` — Forge SDK dependencies (`@forge/api`, `@forge/react`, `@forge/resolver`)
- `src/index.js` — Backend security scanner resolver & Rovo action handler
- `src/frontend/index.jsx` — Forge UI Kit native panel displaying Risk Score & findings
- `README.md` — Project overview & deployment guide

---

## 🛠️ Setup & Installation

1. **Install Forge CLI & Dependencies:** Run `npm install -g @forge/cli` and `npm install`
2. **Authenticate & Register App:** Run `forge login` and `forge register`
3. **Deploy & Install on Jira Cloud:** Run `forge deploy` and `forge install`

---

## 🏆 Built For Codegeist 2026

- **Primary Track:** Apps for Software Teams / Developer Experience
- **Bonus Category:** Best Agents — Rovo
- **Author:** Umair Khalid (Smart Contract Security Researcher & AI Builder)
