import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginSuccess() {
  const navigate = useNavigate();

  // Redirect to home page immediately after mounting
  useEffect(() => {
    navigate("/");
  }, [navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200">
      {/* Card showing login progress */}
      <div className="card shadow-lg p-6 bg-base-100">
        <div className="card-body text-center">
          <p className="text-lg font-semibold text-primary">
            Logging you in...
          </p>
          <progress className="progress progress-primary w-56 mt-4"></progress>
        </div>
      </div>
    </div>
  );
}
