import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";

export default function PaymentSuccessPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md p-8">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ background: "#dcfce7" }}
        >
          <CheckCircle className="w-8 h-8" style={{ color: "#16a34a" }} />
        </div>
        <h1 className="text-2xl font-bold mb-2" style={{ color: "#0B1220" }}>
          Payment Successful!
        </h1>
        <p className="text-gray-500 mb-6">
          Your plan has been upgraded. Welcome to the next level of lead
          generation.
        </p>
        <Button
          onClick={() => navigate({ to: "/app/billing" })}
          style={{ background: "#1D6FEA" }}
          data-ocid="payment_success.dashboard.button"
        >
          Go to Billing
        </Button>
      </div>
    </div>
  );
}
