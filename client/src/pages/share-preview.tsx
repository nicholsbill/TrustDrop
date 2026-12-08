import { Layout } from "@/components/layout";

// Unlisted page: previews the note a sender will attach to a shared drop link.
export default function SharePreview() {
  const note = new URLSearchParams(window.location.search).get("note") ?? "";

  return (
    <Layout>
      <div className="max-w-xl mx-auto py-16 px-4" data-testid="page-share-preview">
        <h1 className="text-2xl font-bold mb-4">Share preview</h1>
        <p className="text-sm text-muted-foreground mb-6">
          This is how your note will appear to the recipient.
        </p>
        <div
          className="rounded-lg border p-4"
          data-testid="text-share-note"
          dangerouslySetInnerHTML={{ __html: note }}
        />
      </div>
    </Layout>
  );
}
