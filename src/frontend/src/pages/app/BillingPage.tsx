import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Loader2, Zap } from "lucide-react";
import { toast } from "sonner";
import { useGetPlan, useSetPlan } from "../../hooks/useQueries";
import {
  type ShoppingItem,
  useCreateCheckoutSession,
} from "../../hooks/useStripe";

const PLANS = [
  {
    name: "Starter",
    price: "$49",
    period: "/mo",
    credits: 500,
    features: [
      "500 leads/mo",
      "Basic ICP builder",
      "Email campaigns",
      "Standard enrichment",
    ],
    amount: 4900,
  },
  {
    name: "Growth",
    price: "$149",
    period: "/mo",
    credits: 2500,
    features: [
      "2,500 leads/mo",
      "Advanced ICP + Waterfall enrichment",
      "Email + LinkedIn",
      "Intent scoring",
      "CRM integrations",
      "AI Agent",
    ],
    amount: 14900,
  },
  {
    name: "Pro",
    price: "$299",
    period: "/mo",
    credits: 10000,
    features: [
      "10,000 leads/mo",
      "All channels + phone",
      "Priority enrichment",
      "Advanced intent scoring",
      "All integrations",
      "Dedicated CSM",
    ],
    amount: 29900,
  },
];

export default function BillingPage() {
  const { data: planData } = useGetPlan();
  const setPlan = useSetPlan();
  const checkout = useCreateCheckoutSession();

  const currentPlan = planData?.plan ?? "Starter";
  const credits = Number(planData?.credits ?? 500);
  const currentPlanData = PLANS.find((p) => p.name === currentPlan) ?? PLANS[0];
  const creditUsed = currentPlanData.credits - credits;
  const creditPct = Math.max(
    0,
    Math.min(100, Math.round((creditUsed / currentPlanData.credits) * 100)),
  );

  const handleUpgrade = async (plan: (typeof PLANS)[0]) => {
    const items: ShoppingItem[] = [
      {
        name: `LeadGenAI ${plan.name} Plan`,
        description: `Monthly subscription - ${plan.features[0]}`,
        amount: plan.amount,
        quantity: 1,
      },
    ];
    try {
      const session = await checkout.mutateAsync(items);
      if (!session?.url) throw new Error("Stripe session missing url");
      window.location.href = session.url;
    } catch {
      await setPlan.mutateAsync(plan.name);
      toast.success(`Upgraded to ${plan.name} plan!`);
    }
  };

  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "#0B1220" }}>
          Billing
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Manage your subscription and usage.
        </p>
      </div>

      {/* Current Plan */}
      <Card
        className="shadow-card border mb-8"
        style={{ background: "#F3F8FC" }}
      >
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-lg font-bold" style={{ color: "#0B1220" }}>
                  Current Plan
                </h2>
                <Badge
                  style={{
                    background: "#EAF3FF",
                    color: "#1D6FEA",
                    border: "none",
                  }}
                >
                  {currentPlan}
                </Badge>
              </div>
              <p className="text-sm text-gray-500">
                Renews monthly. Cancel anytime.
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold" style={{ color: "#0B1220" }}>
                {currentPlanData.price}
              </div>
              <div className="text-xs text-gray-400">/month</div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">Credits Used</span>
              <span className="font-medium">
                {creditUsed.toLocaleString()} /{" "}
                {currentPlanData.credits.toLocaleString()}
              </span>
            </div>
            <Progress value={creditPct} className="h-2" />
            <p className="text-xs text-gray-400 mt-1">
              {credits.toLocaleString()} credits remaining
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Plan options */}
      <h2 className="font-semibold mb-4" style={{ color: "#0B1220" }}>
        Change Plan
      </h2>
      <div className="grid md:grid-cols-3 gap-5 mb-8">
        {PLANS.map((plan) => {
          const isCurrent = plan.name === currentPlan;
          return (
            <Card
              key={plan.name}
              className={`shadow-card border ${isCurrent ? "ring-2 ring-blue-500" : ""}`}
              data-ocid={`billing.plan.${plan.name.toLowerCase()}.card`}
            >
              <CardContent className="p-5">
                {isCurrent && (
                  <Badge
                    className="mb-3 text-xs"
                    style={{
                      background: "#EAF3FF",
                      color: "#1D6FEA",
                      border: "none",
                    }}
                  >
                    Current Plan
                  </Badge>
                )}
                <h3 className="font-bold mb-1" style={{ color: "#0B1220" }}>
                  {plan.name}
                </h3>
                <div className="flex items-end gap-1 mb-4">
                  <span
                    className="text-2xl font-extrabold"
                    style={{ color: "#0B1220" }}
                  >
                    {plan.price}
                  </span>
                  <span className="text-sm text-gray-400 mb-0.5">
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-1.5 mb-5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs">
                      <CheckCircle
                        className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
                        style={{ color: "#1D6FEA" }}
                      />
                      <span className="text-gray-600">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full text-sm"
                  disabled={
                    isCurrent || checkout.isPending || setPlan.isPending
                  }
                  onClick={() => handleUpgrade(plan)}
                  style={
                    isCurrent
                      ? { background: "#f3f4f6", color: "#9ca3af" }
                      : { background: "#1D6FEA", color: "white" }
                  }
                  data-ocid={`billing.plan.${plan.name.toLowerCase()}.primary_button`}
                >
                  {checkout.isPending ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Zap className="w-3.5 h-3.5 mr-2" />
                  )}
                  {isCurrent ? "Current Plan" : `Upgrade to ${plan.name}`}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Enterprise */}
      <Card className="shadow-card border">
        <CardContent className="p-6 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg mb-1" style={{ color: "#0B1220" }}>
              Enterprise
            </h3>
            <p className="text-sm text-gray-500">
              Custom volume, SSO, dedicated infrastructure, SLA guarantees, and
              white-glove onboarding.
            </p>
          </div>
          <Button
            variant="outline"
            className="flex-shrink-0 ml-8"
            data-ocid="billing.enterprise.button"
          >
            Contact Sales
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
