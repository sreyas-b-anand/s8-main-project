export default function ApiRequestStatus({ status, error }) {
  if (status === "loading") {
    return <p className="text-xs text-muted-foreground">Connecting to API…</p>;
  }

  if (status === "error") {
    return (
      <p role="alert" className="text-xs text-destructive">
        API request failed: {error}
      </p>
    );
  }

  return (
    <p role="status" className="text-xs text-muted-foreground">
      API request completed successfully.
    </p>
  );
}
