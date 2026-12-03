import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";

import { enterInvitation } from "../generated/backend/client";
import { routeUrls } from "../routes";
import { getErrorMessage } from "../utils/apiUtils";

export default function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("invitation");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleEnter() {
    if (!token) return;

    setIsSubmitting(true);
    setError(null);
    const { status, data } = await enterInvitation({ token }, { referrerPolicy: "no-referrer" });

    if (status === 204) {
      navigate(routeUrls.welcome, { replace: true });
      return;
    }

    setError(getErrorMessage(data, status));
    setIsSubmitting(false);
  }

  return (
    <main className="grid min-h-screen place-content-center justify-items-center">
      <button
        className="rounded bg-blue-600 px-4 py-2 font-semibold text-white disabled:opacity-50"
        disabled={!token || isSubmitting}
        onClick={handleEnter}
        type="button"
      >
        Enter App
      </button>
      {error && <p className="page-error" role="alert">{error}</p>}
    </main>
  );
}
