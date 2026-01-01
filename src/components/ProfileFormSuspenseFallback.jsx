export default function ProfileFormSuspenseFallback() {
  return (
    <div className="placeholder-glow">
      <p className="fs-1" aria-hidden="true">
        <span className="col-12 placeholder"></span>
        <span className="col-12 placeholder"></span>
      </p>

      <a
        className="btn btn-success rounded-0 col-12 disabled placeholder"
        aria-disabled="true"
      ></a>
      <a
        className="btn btn-danger rounded-0 col-12 disabled placeholder"
        aria-disabled="true"
      ></a>
    </div>
  );
}
