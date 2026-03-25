import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { XCircle } from "lucide-react";

export default function PaymentFailurePage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md p-8">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ background: "#fee2e2" }}
        >
          <XCircle className="w-8 h-8" style={{ color: "#dc2626" }} />
        </div>
        <h1 className="text-2xl font-bold mb-2" style={{ color: "#0B1220" }}>
          Payment Failed
        </h1>
        <p className="text-gray-500 mb-6">
          Something went wrong with your payment. Please try again or contact
          support.
        </p>
        <div className="flex gap-3 justify-center">
          <Button
            variant="outline"
            onClick={() => navigate({ to: "/app/billing" })}
            data-ocid="payment_failure.retry.button"
          >
            Try Again
          </Button>
          <Button
            onClick={() => navigate({ to: "/" })}
            style={{ background: "#1D6FEA" }}
            data-ocid="payment_failure.home.button"
          >
            Go Home
          </Button>
        </div>
      </div>
    </div>
  );
}
