import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Bot, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAddAIQuery, useGetAIQueries } from "../../hooks/useQueries";

const SUGGESTED_PROMPTS = [
  "Who are my top-scored leads this week?",
  "Which campaign has the best reply rate?",
  "Find decision makers in FinTech",
];

const AI_RESPONSE_TEMPLATES: Record<string, string> = {
  default:
    "Based on your pipeline data, I've analyzed the relevant metrics and found some key insights. Your top performers show strong engagement patterns across multiple touchpoints.",
  score:
    "Your top-scored leads this week are: Sarah Chen (Stripe, Score: 91), Marcus Lee (Figma, Score: 87), Amy Park (Notion, Score: 83). All three have shown buying intent signals including recent job postings and content engagement.",
  campaign:
    "Your LinkedIn Campaign 'Q4 FinTech Outreach' leads with a 34% reply rate, followed by the Email Sequence 'SaaS Decision Makers' at 28%. The LinkedIn campaign's personalized approach to VP-level contacts is driving superior engagement.",
  fintech:
    "I found 47 decision makers in FinTech matching your ICP: 12 CTOs, 18 VPs of Engineering, and 17 Head of Products. Top companies include Stripe, Plaid, Brex, Ramp, and Mercury. 31 have verified email addresses.",
};

function getAIResponse(queryText: string): string {
  const q = queryText.toLowerCase();
  if (q.includes("score") || q.includes("top"))
    return AI_RESPONSE_TEMPLATES.score;
  if (q.includes("campaign") || q.includes("reply"))
    return AI_RESPONSE_TEMPLATES.campaign;
  if (q.includes("fintech") || q.includes("decision maker"))
    return AI_RESPONSE_TEMPLATES.fintech;
  return AI_RESPONSE_TEMPLATES.default;
}

export default function AIAgentPage() {
  const { data: queries = [], isLoading } = useGetAIQueries();
  const addQuery = useAddAIQuery();
  const [input, setInput] = useState("");

  const handleSend = async (q?: string) => {
    const queryText = (q ?? input).trim();
    if (!queryText) return;
    setInput("");
    const response = getAIResponse(queryText);
    try {
      await addQuery.mutateAsync({ queryText, response });
    } catch {
      toast.error("Failed to send query");
    }
  };

  const allMessages = [
    {
      queryText: "Who are my top-scored leads this week?",
      response: AI_RESPONSE_TEMPLATES.score,
      id: "pre-1",
    },
    {
      queryText: "Which campaign has the best reply rate?",
      response: AI_RESPONSE_TEMPLATES.campaign,
      id: "pre-2",
    },
    {
      queryText: "Find decision makers in FinTech",
      response: AI_RESPONSE_TEMPLATES.fintech,
      id: "pre-3",
    },
    ...queries.map((q) => ({
      queryText: q.queryText,
      response: q.response,
      id: String(q.id),
    })),
  ];

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "#0B1220" }}>
          AI Agent
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Ask anything about your leads, campaigns, or pipeline.
        </p>
      </div>

      {/* Suggested prompts */}
      <div className="flex flex-wrap gap-2 mb-6">
        {SUGGESTED_PROMPTS.map((p) => (
          <button
            type="button"
            key={p}
            onClick={() => handleSend(p)}
            className="text-sm px-4 py-2 rounded-full border hover:border-blue-300 hover:bg-blue-50 transition-colors"
            style={{ borderColor: "#E5E7EB", color: "#4B5563" }}
            data-ocid="agent.suggested.button"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Chat */}
      <Card className="shadow-card border mb-4">
        <CardHeader className="pb-2 border-b">
          <CardTitle className="text-sm flex items-center gap-2">
            <Bot className="w-4 h-4" style={{ color: "#1D6FEA" }} /> LeadGenAI
            Assistant
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div
            className="space-y-4 max-h-96 overflow-y-auto pr-1"
            data-ocid="agent.chat.panel"
          >
            {isLoading ? (
              <div className="space-y-3" data-ocid="agent.chat.loading_state">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : (
              allMessages.map((msg) => (
                <div key={msg.id} className="space-y-2">
                  {/* User */}
                  <div className="flex justify-end">
                    <div
                      className="max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl rounded-tr-sm text-sm"
                      style={{ background: "#1D6FEA", color: "white" }}
                    >
                      {msg.queryText}
                    </div>
                  </div>
                  {/* AI */}
                  <div className="flex gap-2">
                    <div
                      className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center"
                      style={{ background: "#EAF3FF" }}
                    >
                      <Bot className="w-4 h-4" style={{ color: "#1D6FEA" }} />
                    </div>
                    <div
                      className="max-w-lg px-4 py-2.5 rounded-2xl rounded-tl-sm text-sm bg-gray-50 border"
                      style={{ color: "#374151" }}
                    >
                      {msg.response}
                    </div>
                  </div>
                </div>
              ))
            )}
            {addQuery.isPending && (
              <div className="flex gap-2" data-ocid="agent.chat.loading_state">
                <div
                  className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center"
                  style={{ background: "#EAF3FF" }}
                >
                  <Loader2
                    className="w-4 h-4 animate-spin"
                    style={{ color: "#1D6FEA" }}
                  />
                </div>
                <div className="px-4 py-2.5 rounded-2xl bg-gray-50 border text-sm text-gray-400">
                  Thinking...
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Input */}
      <div className="flex gap-2">
        <Input
          placeholder="Ask anything about your leads, campaigns, or pipeline..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
          className="flex-1"
          data-ocid="agent.query.input"
        />
        <Button
          onClick={() => handleSend()}
          disabled={!input.trim() || addQuery.isPending}
          style={{ background: "#1D6FEA" }}
          data-ocid="agent.send.button"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
