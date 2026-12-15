import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MessageSquare, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { fetchServiceMessages, sendServiceMessage } from "@/lib/supabase/queries";

interface ServiceThreadProps {
  serviceRequestId: string;
  userId: string;
  senderRole: "founder" | "partner" | "admin";
  senderName: string;
}

export function ServiceThread({
  serviceRequestId,
  userId,
  senderRole,
  senderName,
}: ServiceThreadProps) {
  const queryClient = useQueryClient();
  const [body, setBody] = useState("");

  const { data: messages = [], isLoading } = useQuery({
    queryKey: ["service_messages", serviceRequestId],
    queryFn: () => fetchServiceMessages(serviceRequestId),
  });

  const sendMutation = useMutation({
    mutationFn: () =>
      sendServiceMessage({
        serviceRequestId,
        senderId: userId,
        senderRole,
        senderName,
        body,
      }),
    onSuccess: async () => {
      setBody("");
      await queryClient.invalidateQueries({ queryKey: ["service_messages", serviceRequestId] });
    },
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!body.trim() || sendMutation.isPending) return;
    sendMutation.mutate();
  }

  return (
    <div className="mt-4 rounded-2xl border border-border bg-background p-4">
      <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
        <MessageSquare className="h-3.5 w-3.5 text-primary" />
        Order Messages ({messages.length})
      </div>

      <div className="mt-3 max-h-56 space-y-2.5 overflow-y-auto pr-1">
        {isLoading ? (
          <p className="text-xs text-muted-foreground">Loading messages...</p>
        ) : messages.length === 0 ? (
          <p className="text-xs text-muted-foreground">
            No messages yet. Start the thread with your {senderRole === "partner" ? "founder" : "assigned partner"}.
          </p>
        ) : (
          messages.map((m) => {
            const mine = m.sender_id === userId;
            return (
              <div
                key={m.id}
                className={`rounded-xl px-3 py-2 text-xs ${
                  mine
                    ? "ml-6 bg-primary/10 text-foreground"
                    : "mr-6 border border-border bg-surface text-foreground"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[10px] text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {m.sender_name} ({m.sender_role})
                  </span>
                  <span>{new Date(m.created_at).toLocaleString("en-IN")}</span>
                </div>
                <p className="mt-1 whitespace-pre-wrap leading-relaxed">{m.body}</p>
              </div>
            );
          })
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write an update, deliverable link, or question..."
          className="flex-1 rounded-xl border border-border bg-surface px-3 py-2 text-xs outline-none focus:border-primary"
        />
        <button
          type="submit"
          disabled={!body.trim() || sendMutation.isPending}
          className="inline-flex items-center gap-1 rounded-xl bg-gradient-electric px-3.5 py-2 text-xs font-semibold text-white shadow-glow-soft disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" /> Send
        </button>
      </form>
    </div>
  );
}
