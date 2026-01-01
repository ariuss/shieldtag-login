import { Link } from "react-router";

export default function Home() {
  return (
    <main className="px-3 text-center">
      <h1>Shieldtag</h1>
      <p className="lead mt-3">
        A simple demo application that showcases a login mechanism using refresh tokens.
      </p>
      <p className="lead mt-4">
        <Link to="/login" className="btn btn-lg btn-primary px-4 rounded-0 text-uppercase">
          Login
        </Link>
      </p>
    </main>
  );
};