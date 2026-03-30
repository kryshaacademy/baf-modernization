"use client";

import { useState } from "react";
import {
  MessageCircle,
  Plus,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Send,
  Loader2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { mockTickets } from "@/lib/mock-data-dashboard";

const statusConfig: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  open: { icon: AlertCircle, color: "bg-blue-100 text-blue-700", label: "Open" },
  in_progress: { icon: Clock, color: "bg-amber-100 text-amber-700", label: "In Progress" },
  resolved: { icon: CheckCircle, color: "bg-green-100 text-green-700", label: "Resolved" },
  closed: { icon: XCircle, color: "bg-gray-100 text-gray-600", label: "Closed" },
};

export default function SupportPage() {
  const [expandedTicket, setExpandedTicket] = useState<string | null>(null);
  const [showNewTicket, setShowNewTicket] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleNewTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowNewTicket(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">
            Support
          </h1>
          <p className="text-sm text-muted-foreground">
            Submit queries and track your support tickets
          </p>
        </div>
        <Button
          onClick={() => setShowNewTicket(!showNewTicket)}
          className="bg-teal text-white hover:bg-teal-dark"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Ticket
        </Button>
      </div>

      {/* New Ticket Form */}
      {showNewTicket && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Submit a New Query</CardTitle>
          </CardHeader>
          <CardContent>
            {submitted ? (
              <div className="py-6 text-center space-y-2">
                <CheckCircle className="mx-auto h-10 w-10 text-green-500" />
                <p className="font-medium text-navy">Ticket Submitted!</p>
                <p className="text-sm text-muted-foreground">
                  Your ticket number is TKT-2026-0043. We&apos;ll respond within 48
                  hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleNewTicket} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="category" className="text-sm font-medium">
                    Category
                  </label>
                  <select
                    id="category"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    required
                  >
                    <option value="">Select category</option>
                    <option value="membership">Membership</option>
                    <option value="technical">Technical</option>
                    <option value="general">General Inquiry</option>
                    <option value="complaint">Complaint</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">
                    Subject
                  </label>
                  <Input id="subject" placeholder="Brief description of your issue" required />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Describe your issue in detail..."
                    className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="priority" className="text-sm font-medium">
                    Priority
                  </label>
                  <select
                    id="priority"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div className="flex gap-2 justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowNewTicket(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-teal text-white hover:bg-teal-dark"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Submit Ticket
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      )}

      {/* Tickets List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">My Tickets</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {mockTickets.map((ticket) => {
            const config = statusConfig[ticket.status];
            const isExpanded = expandedTicket === ticket.id;
            return (
              <div key={ticket.id} className="rounded-lg border">
                <button
                  onClick={() =>
                    setExpandedTicket(isExpanded ? null : ticket.id)
                  }
                  className="flex w-full items-center gap-4 p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <config.icon className="h-5 w-5 shrink-0 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-medium text-navy truncate">
                        {ticket.subject}
                      </p>
                      <Badge className={`${config.color} text-[10px]`}>
                        {config.label}
                      </Badge>
                      {ticket.priority === "high" && (
                        <Badge className="bg-red-100 text-red-700 text-[10px]">
                          High Priority
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {ticket.ticketNumber} · Created{" "}
                      {new Date(ticket.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="border-t px-4 py-3 space-y-3">
                    {ticket.messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`rounded-lg p-3 text-sm ${
                          msg.sender === "user"
                            ? "bg-blue-50 ml-4"
                            : "bg-gray-50 mr-4"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-muted-foreground">
                            {msg.sender === "user" ? "You" : "BAF Support"}
                          </span>
                          <span className="text-[10px] text-muted-foreground">
                            {new Date(msg.timestamp).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <p className="text-gray-700">{msg.message}</p>
                      </div>
                    ))}
                    {ticket.status !== "closed" && (
                      <div className="flex gap-2 pt-1">
                        <Input placeholder="Type a reply..." className="text-sm" />
                        <Button
                          size="sm"
                          className="bg-teal text-white hover:bg-teal-dark shrink-0"
                        >
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
