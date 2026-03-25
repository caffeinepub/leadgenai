import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2, Search, UserPlus, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAddLead, useEnrichLead, useGetLeads } from "../../hooks/useQueries";

function IntentBadge({ score }: { score: number }) {
  const bg = score >= 80 ? "#dcfce7" : score >= 60 ? "#fef9c3" : "#fee2e2";
  const color = score >= 80 ? "#16a34a" : score >= 60 ? "#ca8a04" : "#dc2626";
  return (
    <Badge style={{ background: bg, color, border: "none" }}>{score}</Badge>
  );
}

function EnrichBadge({ status }: { status: string }) {
  const isEnriched = status === "enriched";
  return (
    <Badge
      style={{
        background: isEnriched ? "#dcfce7" : "#f3f4f6",
        color: isEnriched ? "#16a34a" : "#6b7280",
        border: "none",
      }}
    >
      {status}
    </Badge>
  );
}

export default function LeadsPage() {
  const { data: leads = [], isLoading } = useGetLeads();
  const addLead = useAddLead();
  const enrichLead = useEnrichLead();

  const [search, setSearch] = useState("");
  const [industryFilter, setIndustryFilter] = useState("all");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    title: "",
    email: "",
    industry: "",
    companySize: "",
    location: "",
  });

  const filtered = leads.filter((l) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.company.toLowerCase().includes(q);
    const matchIndustry =
      industryFilter === "all" || l.industry === industryFilter;
    return matchSearch && matchIndustry;
  });

  const industries = [...new Set(leads.map((l) => l.industry).filter(Boolean))];

  const handleAdd = async () => {
    try {
      await addLead.mutateAsync(form);
      toast.success("Lead added!");
      setOpen(false);
      setForm({
        name: "",
        company: "",
        title: "",
        email: "",
        industry: "",
        companySize: "",
        location: "",
      });
    } catch {
      toast.error("Failed to add lead");
    }
  };

  const handleEnrich = async (id: bigint) => {
    try {
      await enrichLead.mutateAsync(id);
      toast.success("Lead enriched!");
    } catch {
      toast.error("Enrichment failed");
    }
  };

  return (
    <div className="p-8 max-w-7xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#0B1220" }}>
            Leads
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {leads.length} leads in your database
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              style={{ background: "#1D6FEA" }}
              data-ocid="leads.add.open_modal_button"
            >
              <UserPlus className="w-4 h-4 mr-2" /> Add Lead
            </Button>
          </DialogTrigger>
          <DialogContent data-ocid="leads.add.dialog">
            <DialogHeader>
              <DialogTitle>Add New Lead</DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              {(
                [
                  "name",
                  "company",
                  "title",
                  "email",
                  "industry",
                  "companySize",
                  "location",
                ] as const
              ).map((field) => (
                <div key={field}>
                  <Label className="capitalize text-sm">
                    {field === "companySize" ? "Company Size" : field}
                  </Label>
                  <Input
                    className="mt-1"
                    value={form[field]}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, [field]: e.target.value }))
                    }
                    placeholder={
                      field === "companySize"
                        ? "51-200"
                        : field === "industry"
                          ? "SaaS"
                          : ""
                    }
                    data-ocid={`leads.add.${field}.input`}
                  />
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button
                variant="ghost"
                onClick={() => setOpen(false)}
                data-ocid="leads.add.cancel_button"
              >
                Cancel
              </Button>
              <Button
                onClick={handleAdd}
                disabled={addLead.isPending}
                style={{ background: "#1D6FEA" }}
                data-ocid="leads.add.submit_button"
              >
                {addLead.isPending ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : null}{" "}
                Add Lead
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-5">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search leads..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-ocid="leads.search_input"
          />
        </div>
        <Select value={industryFilter} onValueChange={setIndustryFilter}>
          <SelectTrigger className="w-40" data-ocid="leads.industry.select">
            <SelectValue placeholder="Industry" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Industries</SelectItem>
            {industries.map((ind) => (
              <SelectItem key={ind} value={ind}>
                {ind}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card className="shadow-card border">
        <CardContent className="p-0">
          {isLoading ? (
            <div
              className="p-6 space-y-2"
              data-ocid="leads.table.loading_state"
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="text-center py-12 text-gray-400"
              data-ocid="leads.table.empty_state"
            >
              No leads found. Try adjusting your filters or add a new lead.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Industry</TableHead>
                  <TableHead>Intent Score</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((lead, idx) => (
                  <TableRow
                    key={String(lead.id)}
                    data-ocid={`leads.table.item.${idx + 1}`}
                  >
                    <TableCell className="font-medium">{lead.name}</TableCell>
                    <TableCell>{lead.company}</TableCell>
                    <TableCell className="text-gray-500">
                      {lead.title}
                    </TableCell>
                    <TableCell>{lead.industry}</TableCell>
                    <TableCell>
                      <IntentBadge score={Number(lead.intentScore)} />
                    </TableCell>
                    <TableCell>
                      <EnrichBadge status={lead.enrichmentStatus} />
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEnrich(lead.id)}
                        disabled={
                          lead.enrichmentStatus === "enriched" ||
                          enrichLead.isPending
                        }
                        data-ocid={`leads.enrich.button.${idx + 1}`}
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
