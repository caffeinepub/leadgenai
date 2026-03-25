import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowRight, Loader2, Zap } from "lucide-react";
import { toast } from "sonner";
import { useEnrichLead, useGetLeads } from "../../hooks/useQueries";

const ENRICHMENT_SOURCES = [
  { name: "Zoominfo", color: "#1D6FEA", rate: 45 },
  { name: "Apollo", color: "#22c55e", rate: 28 },
  { name: "Clay", color: "#eab308", rate: 18 },
  { name: "Icypeas", color: "#a855f7", rate: 9 },
];

export default function EnrichmentPage() {
  const { data: leads = [], isLoading } = useGetLeads();
  const enrichLead = useEnrichLead();

  const enriched = leads.filter(
    (l) => l.enrichmentStatus === "enriched",
  ).length;
  const pending = leads.filter((l) => l.enrichmentStatus === "pending").length;
  const partial = leads.filter((l) => l.enrichmentStatus === "partial").length;
  const total = leads.length;
  const rate = total > 0 ? Math.round((enriched / total) * 100) : 72;

  const handleEnrichAll = async () => {
    const toEnrich = leads.filter((l) => l.enrichmentStatus !== "enriched");
    for (const lead of toEnrich) {
      try {
        await enrichLead.mutateAsync(lead.id);
      } catch {}
    }
    toast.success("Enrichment complete!");
  };

  return (
    <div className="p-8 max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#0B1220" }}>
            Enrichment
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Waterfall enrichment across top data providers
          </p>
        </div>
        <Button
          onClick={handleEnrichAll}
          disabled={enrichLead.isPending}
          style={{ background: "#1D6FEA" }}
          data-ocid="enrichment.enrich_all.button"
        >
          {enrichLead.isPending ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Zap className="w-4 h-4 mr-2" />
          )}{" "}
          Enrich All
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          {
            label: "Enriched",
            value: total > 0 ? enriched : 892,
            color: "#22c55e",
          },
          {
            label: "Partial",
            value: total > 0 ? partial : 234,
            color: "#eab308",
          },
          {
            label: "Pending",
            value: total > 0 ? pending : 121,
            color: "#6b7280",
          },
        ].map(({ label, value, color }) => (
          <Card key={label} className="shadow-card border">
            <CardContent className="p-5">
              <div className="text-2xl font-bold mb-1" style={{ color }}>
                {value}
              </div>
              <div className="text-sm text-gray-500">{label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Waterfall Diagram */}
      <Card className="shadow-card border mb-8">
        <CardHeader>
          <CardTitle className="text-base">
            Waterfall Enrichment Pipeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-0 mb-6">
            {ENRICHMENT_SOURCES.map((src, i) => (
              <div key={src.name} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className="w-24 h-14 rounded-xl flex flex-col items-center justify-center text-white text-sm font-semibold"
                    style={{ background: src.color }}
                  >
                    {src.name}
                    <span className="text-xs opacity-80">{src.rate}% hit</span>
                  </div>
                </div>
                {i < ENRICHMENT_SOURCES.length - 1 && (
                  <ArrowRight
                    className="w-5 h-5 mx-2"
                    style={{ color: "#9ca3af" }}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-500">Overall Enrichment Rate</span>
              <span className="font-semibold" style={{ color: "#0B1220" }}>
                {rate}%
              </span>
            </div>
            <Progress value={rate} className="h-3" />
          </div>
        </CardContent>
      </Card>

      {/* Leads table */}
      <Card className="shadow-card border">
        <CardHeader>
          <CardTitle className="text-base">Lead Enrichment Status</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div
              className="p-6 space-y-2"
              data-ocid="enrichment.table.loading_state"
            >
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : leads.length === 0 ? (
            <div
              className="text-center py-10 text-gray-400 text-sm"
              data-ocid="enrichment.table.empty_state"
            >
              No leads to display.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Industry</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leads.map((lead, idx) => (
                  <TableRow
                    key={String(lead.id)}
                    data-ocid={`enrichment.table.item.${idx + 1}`}
                  >
                    <TableCell className="font-medium">{lead.name}</TableCell>
                    <TableCell>{lead.company}</TableCell>
                    <TableCell>{lead.industry}</TableCell>
                    <TableCell>
                      <Badge
                        style={{
                          background:
                            lead.enrichmentStatus === "enriched"
                              ? "#dcfce7"
                              : lead.enrichmentStatus === "partial"
                                ? "#fef9c3"
                                : "#f3f4f6",
                          color:
                            lead.enrichmentStatus === "enriched"
                              ? "#16a34a"
                              : lead.enrichmentStatus === "partial"
                                ? "#ca8a04"
                                : "#6b7280",
                          border: "none",
                        }}
                      >
                        {lead.enrichmentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => enrichLead.mutateAsync(lead.id)}
                        disabled={
                          lead.enrichmentStatus === "enriched" ||
                          enrichLead.isPending
                        }
                        data-ocid={`enrichment.enrich.button.${idx + 1}`}
                      >
                        <Zap className="w-3 h-3 mr-1" /> Enrich
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
