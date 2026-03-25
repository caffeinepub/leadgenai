import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2, Plus, Target } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAddICPProfile, useGetICPProfiles } from "../../hooks/useQueries";

const INDUSTRY_OPTIONS = [
  "SaaS",
  "FinTech",
  "HealthTech",
  "E-commerce",
  "MarTech",
  "EdTech",
  "PropTech",
  "LegalTech",
];
const SIZE_OPTIONS = [
  "1-10",
  "11-50",
  "51-200",
  "201-500",
  "501-1000",
  "1000+",
];

export default function ICPBuilderPage() {
  const { data: profiles = [], isLoading } = useGetICPProfiles();
  const addProfile = useAddICPProfile();

  const [name, setName] = useState("");
  const [industries, setIndustries] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [locations, setLocations] = useState("");

  const toggleIndustry = (val: string) =>
    setIndustries((p) =>
      p.includes(val) ? p.filter((x) => x !== val) : [...p, val],
    );
  const toggleSize = (val: string) =>
    setSizes((p) =>
      p.includes(val) ? p.filter((x) => x !== val) : [...p, val],
    );

  const handleSubmit = async () => {
    if (!name.trim()) {
      toast.error("Profile name is required");
      return;
    }
    try {
      await addProfile.mutateAsync({
        name,
        industries,
        companySizes: sizes,
        locations: locations
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      toast.success("ICP Profile created!");
      setName("");
      setIndustries([]);
      setSizes([]);
      setLocations("");
    } catch {
      toast.error("Failed to create profile");
    }
  };

  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "#0B1220" }}>
          ICP Builder
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Define your ideal customer profile to target the right prospects.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form */}
        <Card className="shadow-card border">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="w-4 h-4" style={{ color: "#1D6FEA" }} /> Create
              New ICP
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <Label>Profile Name</Label>
              <Input
                className="mt-1"
                placeholder="e.g. Mid-Market SaaS"
                value={name}
                onChange={(e) => setName(e.target.value)}
                data-ocid="icp.name.input"
              />
            </div>
            <div>
              <Label className="mb-2 block">Industries</Label>
              <div className="grid grid-cols-2 gap-2">
                {INDUSTRY_OPTIONS.map((ind) => (
                  <div key={ind} className="flex items-center gap-2">
                    <Checkbox
                      id={`ind-${ind}`}
                      checked={industries.includes(ind)}
                      onCheckedChange={() => toggleIndustry(ind)}
                      data-ocid={`icp.industry.${ind.toLowerCase()}.checkbox`}
                    />
                    <label
                      htmlFor={`ind-${ind}`}
                      className="text-sm cursor-pointer"
                    >
                      {ind}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Label className="mb-2 block">Company Size</Label>
              <div className="grid grid-cols-3 gap-2">
                {SIZE_OPTIONS.map((sz) => (
                  <div key={sz} className="flex items-center gap-2">
                    <Checkbox
                      id={`sz-${sz}`}
                      checked={sizes.includes(sz)}
                      onCheckedChange={() => toggleSize(sz)}
                      data-ocid={"icp.size.checkbox"}
                    />
                    <label
                      htmlFor={`sz-${sz}`}
                      className="text-sm cursor-pointer"
                    >
                      {sz}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Label>Locations (comma-separated)</Label>
              <Input
                className="mt-1"
                placeholder="US, UK, Canada"
                value={locations}
                onChange={(e) => setLocations(e.target.value)}
                data-ocid="icp.locations.input"
              />
            </div>
            <Button
              onClick={handleSubmit}
              disabled={addProfile.isPending}
              style={{ background: "#1D6FEA" }}
              className="w-full"
              data-ocid="icp.submit_button"
            >
              {addProfile.isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Plus className="w-4 h-4 mr-2" />
              )}{" "}
              Create ICP Profile
            </Button>
          </CardContent>
        </Card>

        {/* Profiles */}
        <div>
          <h2 className="font-semibold mb-4" style={{ color: "#0B1220" }}>
            Your ICP Profiles
          </h2>
          {isLoading ? (
            <div className="space-y-3" data-ocid="icp.profiles.loading_state">
              {[1, 2].map((i) => (
                <Skeleton key={i} className="h-24 w-full" />
              ))}
            </div>
          ) : profiles.length === 0 ? (
            <div
              className="text-center py-12 text-gray-400 text-sm border rounded-xl"
              data-ocid="icp.profiles.empty_state"
            >
              No profiles yet. Create your first ICP.
            </div>
          ) : (
            <div className="space-y-3">
              {profiles.map((p, idx) => (
                <Card
                  key={String(p.id)}
                  className="shadow-card border"
                  data-ocid={`icp.profiles.item.${idx + 1}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3
                        className="font-semibold"
                        style={{ color: "#0B1220" }}
                      >
                        {p.name}
                      </h3>
                      <Badge
                        style={{
                          background: "#EAF3FF",
                          color: "#1D6FEA",
                          border: "none",
                        }}
                      >
                        Active
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {p.industries.map((ind) => (
                        <Badge
                          key={ind}
                          variant="secondary"
                          className="text-xs"
                        >
                          {ind}
                        </Badge>
                      ))}
                    </div>
                    <div className="text-xs text-gray-400">
                      {p.locations.join(", ")}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
