export default function ApiRequestStatus({ status, error, serviceName = "API" }) {
  if (status === "loading") {
    return (
      <p className="text-xs text-muted-foreground">
        Connecting to {serviceName} API…
      </p>
    );
  }

  if (status === "success") {
    return (
      <p role="status" className="text-xs text-muted-foreground">
        Connected to {serviceName} API.
      </p>
    );
  }

  if (status === "error") {
    return (
      <p role="alert" className="text-xs text-destructive">
        {serviceName} API request failed: {error}
      </p>
    );
  }

  return null;
}
