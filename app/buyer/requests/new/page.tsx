import { RequestForm } from "@/components/workspace/request-form";

export default function NewRequestPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">Create request</h1>
        <p className="mt-2 text-muted">
          Save a draft or a complete request in this browser session. You can also download a copy.
        </p>
      </div>
      <RequestForm />
    </div>
  );
}
