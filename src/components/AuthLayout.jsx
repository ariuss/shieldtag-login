import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";

export default function AuthLayout() {
  const token = localStorage.getItem("accessToken");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    }
  }, []);

  if (!token) {
    return <p>Redirecting to login page...</p>;
  }

  return <Outlet />;
}
