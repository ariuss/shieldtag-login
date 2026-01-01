export default function ProfileFormErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div>
      <div className="alert alert-warning rounded-0" role="alert">
        <h2 className="alert-heading h5">Something went wrong!</h2>
        <p className="mb-0">{error.message}</p>
      </div>
      <button
        className="btn btn-primary rounded-0 w-100 py-2 text-uppercase"
        onClick={resetErrorBoundary}
      >
        Go Back
      </button>
    </div>
  );
}
