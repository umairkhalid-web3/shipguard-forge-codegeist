import React, { useEffect, useState } from 'react';
import ForgeReconciler, {
  Text,
  Strong,
  Badge,
  Button,
  Stack,
  Box,
  Heading,
  SectionMessage
} from '@forge/react';
import { invoke } from '@forge/resolver';

const App = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  const runAudit = async () => {
    setLoading(true);
    try {
      const result = await invoke('auditIssue');
      setReport(result);
    } catch (err) {
      setReport({ error: 'Failed to run ShipGuard AI audit.' });
    }
    setLoading(false);
  };

  useEffect(() => {
    runAudit();
  }, []);

  if (loading) {
    return <Text>Running ShipGuard AI Security & Release Readiness Scan...</Text>;
  }

  if (report?.error) {
    return <SectionMessage appearance="error"><Text>{report.error}</Text></SectionMessage>;
  }

  const badgeAppearance =
    report.riskScore === 'CRITICAL' || report.riskScore === 'HIGH'
      ? 'removed'
      : report.riskScore === 'MEDIUM'
      ? 'moved'
      : 'success';

  return (
    <Stack space="space.200">
      <Box>
        <Heading as="h3">ShipGuard AI Release Gate</Heading>
        <Text>
          <Strong>Risk Level:</Strong>{' '}
          <Badge appearance={badgeAppearance}>{report.riskScore}</Badge>
        </Text>
        <Text>
          <Strong>Gate Decision:</Strong> {report.readinessStatus}
        </Text>
      </Box>

      {report.findings.length === 0 ? (
        <SectionMessage appearance="confirmation">
          <Text>No high-risk security patterns detected. Safe to proceed with release.</Text>
        </SectionMessage>
      ) : (
        <Stack space="space.100">
          <Strong>Detected Security & Quality Checks ({report.findings.length}):</Strong>
          {report.findings.map((item, idx) => (
            <Box key={idx}>
              <Text>
                • <Strong>[{item.severity}] {item.title}:</Strong> {item.recommendation}
              </Text>
            </Box>
          ))}
        </Stack>
      )}

      <Button appearance="primary" onClick={runAudit}>
        Re-Scan Issue
      </Button>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
