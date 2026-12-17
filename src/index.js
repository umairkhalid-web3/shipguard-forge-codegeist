import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

function evaluateSecurityRisks(summary, descriptionText, statusName) {
  const fullText = `${summary} ${descriptionText}`.toLowerCase();
  const findings = [];
  let riskScore = 'LOW';

  const rules = [
    {
      keywords: ['auth', 'login', 'permission', 'role', 'admin', 'access', 'jwt', 'token'],
      severity: 'HIGH',
      title: 'Access Control & Authentication Surface',
      recommendation: 'Verify RBAC checks, token expiration, and unauthorized privilege escalation paths.'
    },
    {
      keywords: ['contract', 'withdraw', 'bridge', 'transfer', 'mint', 'approve', 'signature', 'payable'],
      severity: 'CRITICAL',
      title: 'Smart Contract / Asset Transfer Logic',
      recommendation: 'Audit for reentrancy, replay attacks, integer edge cases, and allowlist bypasses.'
    },
    {
      keywords: ['sql', 'query', 'input', 'eval', 'exec', 'webhook', 'api', 'endpoint'],
      severity: 'HIGH',
      title: 'External Input & Injection Exposure',
      recommendation: 'Enforce strict schema validation, rate limiting, and parameterized queries.'
    },
    {
      keywords: ['secret', 'key', 'env', 'password', 'credential', 'private'],
      severity: 'CRITICAL',
      title: 'Sensitive Credential Handling',
      recommendation: 'Ensure no hardcoded secrets exist in commits and rotate keys via vault/Forge storage.'
    }
  ];

  for (const rule of rules) {
    if (rule.keywords.some((kw) => fullText.includes(kw))) {
      findings.push({
        severity: rule.severity,
        title: rule.title,
        recommendation: rule.recommendation
      });
    }
  }

  if (!descriptionText || descriptionText.trim().length < 40) {
    findings.push({
      severity: 'MEDIUM',
      title: 'Incomplete Specification / Acceptance Criteria',
      recommendation: 'Add clear security acceptance criteria and edge-case test scenarios before release.'
    });
  }

  if (findings.some((f) => f.severity === 'CRITICAL')) {
    riskScore = 'CRITICAL';
  } else if (findings.some((f) => f.severity === 'HIGH')) {
    riskScore = 'HIGH';
  } else if (findings.length > 0) {
    riskScore = 'MEDIUM';
  }

  const readinessStatus =
    riskScore === 'CRITICAL' || riskScore === 'HIGH'
      ? 'BLOCKED — Security Sign-Off Required'
      : 'READY — Standard Checks Passed';

  return {
    riskScore,
    readinessStatus,
    issueStatus: statusName,
    findings,
    auditedAt: new Date().toISOString()
  };
}

function extractPlainText(adfDoc) {
  if (!adfDoc || !adfDoc.content) return '';
  let text = '';
  const walk = (nodes) => {
    for (const node of nodes) {
      if (node.text) text += node.text + ' ';
      if (node.content) walk(node.content);
    }
  };
  walk(adfDoc.content);
  return text.trim();
}

resolver.define('auditIssue', async (req) => {
  const issueKey = req.context?.extension?.issue?.key;
  if (!issueKey) {
    return { error: 'Issue key not found in context.' };
  }

  const res = await api.asUser().requestJira(route`/rest/api/3/issue/${issueKey}`);
  const data = await res.json();

  const summary = data.fields?.summary || '';
  const statusName = data.fields?.status?.name || 'Unknown';
  const descriptionText = extractPlainText(data.fields?.description);

  const report = evaluateSecurityRisks(summary, descriptionText, statusName);
  return {
    issueKey,
    summary,
    ...report
  };
});

export const analyzeIssueAction = async (payload) => {
  const { issueKey } = payload;
  const res = await api.asApp().requestJira(route`/rest/api/3/issue/${issueKey}`);
  const data = await res.json();

  const summary = data.fields?.summary || '';
  const statusName = data.fields?.status?.name || 'Unknown';
  const descriptionText = extractPlainText(data.fields?.description);

  return {
    issueKey,
    summary,
    ...evaluateSecurityRisks(summary, descriptionText, statusName)
  };
};

export const handler = resolver.getDefinitions();
