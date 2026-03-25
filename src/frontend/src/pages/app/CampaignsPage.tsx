import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
  Eye,
  Linkedin,
  Loader2,
  Mail,
  Pause,
  Phone,
  Play,
  Plus,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAddCampaign, useGetCampaigns } from "../../hooks/useQueries";

const CHANNEL_ICONS: Record<string, React.ReactNode> = {
  email: <Mail className="w-4 h-4" />,
  linkedin: <Linkedin className="w-4 h-4" />,
  phone: <Phone className="w-4 h-4" />,
};

export default function CampaignsPage() {
  const { data: campaigns = [], isLoading } = useGetCampaigns();
  const addCampaign = useAddCampaign();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [channel, setChannel] = useState("email");

  const handleAdd = async () => {
    if (!name.trim()) {
      toast.error("Campaign name required");
      return;
    }
    try {
      await addCampaign.mutateAsync({ name, channel });
      toast.success("Campaign created!");
      setOpen(false);
      setName("");
      setChannel("email");
    } catch {
      toast.error("Failed to create campaign");
    }
  };

  return (
    <div className="p-8 max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#0B1220" }}>
            Campaigns
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {campaigns.length} active campaigns
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              style={{ background: "#1D6FEA" }}
              data-ocid="campaigns.new.open_modal_button"
            >
              <Plus className="w-4 h-4 mr-2" /> New Campaign
            </Button>
          </DialogTrigger>
          <DialogContent data-ocid="campaigns.new.dialog">
            <DialogHeader>
              <DialogTitle>New Campaign</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Campaign Name</Label>
                <Input
                  className="mt-1"
                  placeholder="Q1 FinTech Outreach"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  data-ocid="campaigns.new.name.input"
                />
              </div>
              <div>
                <Label>Channel</Label>
                <Select value={channel} onValueChange={setChannel}>
                  <SelectTrigger
                    className="mt-1"
                    data-ocid="campaigns.new.channel.select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="linkedin">LinkedIn</SelectItem>
                    <SelectItem value="phone">Phone</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="ghost"
                onClick={() => setOpen(false)}
                data-ocid="campaigns.new.cancel_button"
              >
                Cancel
              </Button>
              <Button
                onClick={handleAdd}
                disabled={addCampaign.isPending}
                style={{ background: "#1D6FEA" }}
                data-ocid="campaigns.new.submit_button"
              >
                {addCampaign.isPending ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : null}{" "}
                Create
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="campaigns.list.loading_state">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      ) : campaigns.length === 0 ? (
        <div
          className="text-center py-16 text-gray-400 border rounded-xl"
          data-ocid="campaigns.list.empty_state"
        >
          No campaigns yet. Create your first campaign to start reaching
          prospects.
        </div>
      ) : (
        <div className="space-y-3">
          {campaigns.map((c, idx) => (
            <Card
              key={String(c.id)}
              className="shadow-card border"
              data-ocid={`campaigns.list.item.${idx + 1}`}
            >
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "#EAF3FF", color: "#1D6FEA" }}
                  >
                    {CHANNEL_ICONS[c.channel] ?? <Mail className="w-4 h-4" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span
                        className="font-semibold"
                        style={{ color: "#0B1220" }}
                      >
                        {c.name}
                      </span>
                      <Badge
                        style={{
                          background:
                            c.status === "active"
                              ? "#dcfce7"
                              : c.status === "paused"
                                ? "#fef9c3"
                                : "#f3f4f6",
                          color:
                            c.status === "active"
                              ? "#16a34a"
                              : c.status === "paused"
                                ? "#ca8a04"
                                : "#6b7280",
                          border: "none",
                        }}
                      >
                        {c.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>{Number(c.leadsCount)} leads</span>
                      <span>Open: {Number(c.openRate)}%</span>
                      <span>Reply: {Number(c.replyRate)}%</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      data-ocid={`campaigns.view.button.${idx + 1}`}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      data-ocid={`campaigns.toggle.button.${idx + 1}`}
                    >
                      {c.status === "active" ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
