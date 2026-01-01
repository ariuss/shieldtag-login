import { useLayoutEffect } from "react";
import { Outlet } from "react-router";

export default function Layout() {
  useLayoutEffect(() => {
    document.documentElement.classList.add("h-100");
    document.body.classList.add("d-flex", "h-100");
    window.root.classList.add("w-100");

    return () => {
      document.documentElement.classList.remove("h-100");
      document.body.classList.remove("d-flex", "h-100");
      window.root.classList.remove("w-100");
    };
  }, []);

  return (
    <div
      className="d-flex w-100 h-100 p-3 mx-auto flex-column justify-content-center"
      style={{ maxWidth: "35em" }}
    >
      <div className="d-flex justify-content-center">
        <Outlet />
      </div>
    </div>
  );
}
