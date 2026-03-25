import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Mail, Target, TrendingUp, Users, Zap } from "lucide-react";
import { useGetLeads } from "../../hooks/useQueries";

const MONTHS = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];
const CHART_DATA = [320, 480, 420, 650, 590, 780];
const MAX_VAL = Math.max(...CHART_DATA);

export default function DashboardPage() {
  const navigate = useNavigate();
  const { data: leads, isLoading } = useGetLeads();

  const topLeads = (leads ?? []).slice(0, 5);

  return (
    <div className="p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "#0B1220" }}>
          Dashboard
        </h1>
        <p className="text-gray-500 text-sm mt-1">Your pipeline at a glance</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: "Total Leads",
            value: "1,247",
            icon: Users,
            delta: "+12%",
            color: "#1D6FEA",
          },
          {
            label: "Enriched Leads",
            value: "892",
            icon: Zap,
            delta: "+8%",
            color: "#22c55e",
          },
          {
            label: "Active Campaigns",
            value: "3",
            icon: Mail,
            delta: "+1",
            color: "#eab308",
          },
          {
            label: "Avg Intent Score",
            value: "79",
            icon: TrendingUp,
            delta: "+4pts",
            color: "#a855f7",
          },
        ].map(({ label, value, icon: Icon, delta, color }) => (
          <Card key={label} className="shadow-card border">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500">{label}</span>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${color}18` }}
                >
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>
              </div>
              <div className="text-2xl font-bold" style={{ color: "#0B1220" }}>
                {value}
              </div>
              <div
                className="text-xs font-medium mt-1"
                style={{ color: "#22c55e" }}
              >
                {delta} this month
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Chart */}
        <Card className="lg:col-span-2 shadow-card border">
          <CardHeader className="pb-2">
            <CardTitle
              className="text-base font-semibold"
              style={{ color: "#0B1220" }}
            >
              Leads Generated
            </CardTitle>
            <p className="text-xs text-gray-400">Last 6 months</p>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="flex items-end gap-3" style={{ height: 160 }}>
              {CHART_DATA.map((val, i) => (
                <div
                  key={MONTHS[i]}
                  className="flex-1 flex flex-col items-center gap-1"
                >
                  <span className="text-xs text-gray-400">{val}</span>
                  <div
                    className="w-full rounded-t-md transition-all"
                    style={{
                      height: `${(val / MAX_VAL) * 120}px`,
                      background:
                        i === CHART_DATA.length - 1 ? "#1D6FEA" : "#dbeafe",
                    }}
                  />
                  <span className="text-xs text-gray-400">{MONTHS[i]}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="shadow-card border">
          <CardHeader className="pb-2">
            <CardTitle
              className="text-base font-semibold"
              style={{ color: "#0B1220" }}
            >
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                label: "Build ICP",
                desc: "Define target customer",
                to: "/app/icp",
                icon: Target,
                color: "#1D6FEA",
              },
              {
                label: "Start Campaign",
                desc: "Launch outreach",
                to: "/app/campaigns",
                icon: Mail,
                color: "#22c55e",
              },
              {
                label: "Enrich Leads",
                desc: "Fill data gaps",
                to: "/app/enrichment",
                icon: Zap,
                color: "#eab308",
              },
            ].map(({ label, desc, to, icon: Icon, color }) => (
              <button
                type="button"
                key={label}
                onClick={() => navigate({ to })}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left border"
                data-ocid={`dashboard.${label.toLowerCase().replace(/\s+/g, "_")}.button`}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}18` }}
                >
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>
                <div>
                  <div
                    className="text-sm font-medium"
                    style={{ color: "#0B1220" }}
                  >
                    {label}
                  </div>
                  <div className="text-xs text-gray-400">{desc}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-300 ml-auto" />
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Leads */}
      <Card className="shadow-card border">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle
            className="text-base font-semibold"
            style={{ color: "#0B1220" }}
          >
            Recent Leads
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate({ to: "/app/leads" })}
            data-ocid="dashboard.leads.link"
          >
            View all <ArrowRight className="ml-1 w-3 h-3" />
          </Button>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div
              className="space-y-2"
              data-ocid="dashboard.leads.loading_state"
            >
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : topLeads.length === 0 ? (
            <div
              className="text-center py-8 text-gray-400 text-sm"
              data-ocid="dashboard.leads.empty_state"
            >
              No leads yet.{" "}
              <button
                type="button"
                onClick={() => navigate({ to: "/app/leads" })}
                className="text-blue-500 underline"
              >
                Add your first lead
              </button>
            </div>
          ) : (
            <div className="space-y-0">
              {topLeads.map((lead, idx) => (
                <div
                  key={String(lead.id)}
                  className="flex items-center gap-4 py-3 border-b last:border-0"
                  data-ocid={`dashboard.leads.item.${idx + 1}`}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                    style={{ background: "#1D6FEA" }}
                  >
                    {lead.name.slice(0, 1)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-sm font-medium truncate"
                      style={{ color: "#0B1220" }}
                    >
                      {lead.name}
                    </div>
                    <div className="text-xs text-gray-400">
                      {lead.company} · {lead.title}
                    </div>
                  </div>
                  <Badge
                    style={{
                      background:
                        Number(lead.intentScore) >= 80
                          ? "#dcfce7"
                          : Number(lead.intentScore) >= 60
                            ? "#fef9c3"
                            : "#fee2e2",
                      color:
                        Number(lead.intentScore) >= 80
                          ? "#16a34a"
                          : Number(lead.intentScore) >= 60
                            ? "#ca8a04"
                            : "#dc2626",
                      border: "none",
                    }}
                  >
                    Score: {Number(lead.intentScore)}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
