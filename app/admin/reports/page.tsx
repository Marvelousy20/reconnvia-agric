"use client";

import { EmptyState } from "@/components/ui/empty-state";
import { formatDateTime } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export default function AdminReportsPage() {
  const { reports } = useWorkspace();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Reports</h1>
      {reports.length === 0 ? (
        <EmptyState title="No reports" copy="Issue reports saved in this session will appear here." />
      ) : (
        <div className="space-y-3">
          {reports.map((report) => (
            <article key={report.id} className="rounded-2xl border border-line bg-surface p-5">
              <h2 className="text-lg">{report.subject}</h2>
              <p className="mt-2 text-sm text-muted">{report.details}</p>
              <p className="mt-2 text-xs text-muted">{formatDateTime(report.createdAt)}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
