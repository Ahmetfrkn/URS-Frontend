import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getAuditLogs } from '../api/audit';

export default function AuditLogs() {
  const { data, isLoading } = useQuery({
    queryKey: ['auditLogs'],
    queryFn: getAuditLogs,
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <ul>
      {data?.map(log => (
        <li key={log.audit_id}>
          {log.action_type} – {log.entity_type} – {log.created_at}
        </li>
      ))}
    </ul>
  );
}
