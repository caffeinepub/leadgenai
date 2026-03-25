import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link2, RefreshCw, Unlink } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const INTEGRATIONS = [
  {
    id: "salesforce",
    name: "Salesforce",
    desc: "CRM & Sales Cloud",
    connected: true,
    lastSync: "2 min ago",
    color: "#00A1E0",
  },
  {
    id: "hubspot",
    name: "HubSpot",
    desc: "Marketing & CRM",
    connected: true,
    lastSync: "15 min ago",
    color: "#FF7A59",
  },
  {
    id: "pipedrive",
    name: "Pipedrive",
    desc: "Sales Pipeline CRM",
    connected: false,
    lastSync: "Never",
    color: "#272D37",
  },
];

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState(INTEGRATIONS);

  const toggleConnect = (id: string) => {
    setIntegrations((prev) =>
      prev.map((i) =>
        i.id === id
          ? {
              ...i,
              connected: !i.connected,
              lastSync: !i.connected ? "Just now" : "Never",
            }
          : i,
      ),
    );
    const intg = integrations.find((i) => i.id === id);
    toast.success(
      intg?.connected
        ? `Disconnected from ${intg.name}`
        : `Connected to ${intg?.name}!`,
    );
  };

  const handleSync = (name: string) => {
    toast.success(`Syncing with ${name}...`);
  };

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "#0B1220" }}>
          CRM Integrations
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Connect your CRM to sync leads and activities bidirectionally.
        </p>
      </div>

      <div className="space-y-4">
        {integrations.map((intg, idx) => (
          <Card
            key={intg.id}
            className="shadow-card border"
            data-ocid={`integrations.list.item.${idx + 1}`}
          >
            <CardContent className="p-6">
              <div className="flex items-center gap-5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                  style={{ background: intg.color }}
                >
                  {intg.name.slice(0, 1)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-semibold" style={{ color: "#0B1220" }}>
                      {intg.name}
                    </h3>
                    <Badge
                      style={{
                        background: intg.connected ? "#dcfce7" : "#f3f4f6",
                        color: intg.connected ? "#16a34a" : "#6b7280",
                        border: "none",
                      }}
                    >
                      {intg.connected ? "Connected" : "Not Connected"}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-500">{intg.desc}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Last sync: {intg.lastSync}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {intg.connected && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleSync(intg.name)}
                      data-ocid={`integrations.sync.button.${idx + 1}`}
                    >
                      <RefreshCw className="w-4 h-4 mr-1" /> Sync Now
                    </Button>
                  )}
                  <Button
                    size="sm"
                    style={
                      intg.connected
                        ? {
                            background: "#fee2e2",
                            color: "#dc2626",
                            border: "none",
                          }
                        : { background: "#1D6FEA", color: "white" }
                    }
                    onClick={() => toggleConnect(intg.id)}
                    data-ocid={`integrations.connect.button.${idx + 1}`}
                  >
                    {intg.connected ? (
                      <>
                        <Unlink className="w-4 h-4 mr-1" /> Disconnect
                      </>
                    ) : (
                      <>
                        <Link2 className="w-4 h-4 mr-1" /> Connect
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card
        className="mt-8 shadow-card border"
        style={{ background: "#F3F8FC" }}
      >
        <CardContent className="p-6">
          <h3 className="font-semibold mb-2" style={{ color: "#0B1220" }}>
            More Integrations Coming Soon
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            We're adding support for Outreach, Salesloft, Close, Copper, and 20+
            more CRMs.
          </p>
          <Button
            variant="outline"
            size="sm"
            data-ocid="integrations.notify.button"
          >
            Get Notified
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
