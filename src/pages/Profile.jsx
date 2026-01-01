import { useMemo, Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useParams, useNavigate } from "react-router";
import api from "../api.js";
import ProfileForm from "../components/ProfileForm.jsx"
import ProfileFormErrorFallback from "../components/ProfileFormErrorFallback.jsx";
import ProfileFormSuspenseFallback from "../components/ProfileFormSuspenseFallback.jsx";

export default function Profile() {
  const navigate = useNavigate();
  const { id } = useParams();
  const userPromise = useMemo(() => api.get(`/profile/${id}`), [id]);
  
  return (
    <main className="card card-body rounded-0" style={{ maxWidth: "25em" }}>
      <h1 className="h3 mb-3 fw-bold text-center">Profile ID: {id}</h1>
      <ErrorBoundary
        FallbackComponent={ProfileFormErrorFallback}
        onReset={() => navigate(-1)}
      >
        <Suspense fallback={ProfileFormSuspenseFallback}>
          <ProfileForm userPromise={userPromise} />
        </Suspense>
      </ErrorBoundary>
    </main>
  );
}
