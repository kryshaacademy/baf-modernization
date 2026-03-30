"use client";

import Link from "next/link";
import {
  CreditCard,
  RefreshCw,
  Download,
  Receipt,
  CheckCircle,
  Clock,
  Calendar,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth-context";
import { mockPayments } from "@/lib/mock-data-dashboard";

export default function MembershipPage() {
  const { user } = useAuth();

  if (!user) return null;

  const statusColor =
    user.membershipStatus === "active"
      ? "bg-green-100 text-green-700"
      : user.membershipStatus === "expiring"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-red-100 text-red-700";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy">
          Membership
        </h1>
        <p className="text-sm text-muted-foreground">
          View your membership status, payment history, and certificates
        </p>
      </div>

      {/* Membership Card */}
      <Card
        className={`border-t-4 ${
          user.membershipStatus === "active"
            ? "border-t-green-500"
            : user.membershipStatus === "expiring"
              ? "border-t-yellow-500"
              : "border-t-red-500"
        }`}
      >
        <CardContent className="pt-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">
                  Membership Number
                </p>
                <p className="font-heading text-2xl font-bold text-navy">
                  {user.membershipNumber}
                </p>
              </div>
              <Badge className={`${statusColor} text-sm`}>
                {user.membershipStatus === "active"
                  ? "Active"
                  : user.membershipStatus === "expiring"
                    ? "Expiring Soon"
                    : "Expired"}
              </Badge>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                <div>
                  <p className="text-muted-foreground">Member Since</p>
                  <p className="font-medium">
                    {new Date(user.joinDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Expires On</p>
                  <p className="font-medium">
                    {new Date(user.membershipExpiry).toLocaleDateString(
                      "en-IN",
                      { day: "numeric", month: "long", year: "numeric" }
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Apartment</p>
                  <p className="font-medium">{user.apartmentName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Cluster</p>
                  <p className="font-medium">{user.cluster}</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:items-end">
              {user.daysRemaining <= 90 && (
                <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm text-amber-700">
                  <Clock className="inline h-4 w-4 mr-1" />
                  Expires in <strong>{user.daysRemaining} days</strong>
                </div>
              )}
              <Button
                render={<Link href="/membership/renewals" />}
                className="bg-teal text-white hover:bg-teal-dark"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Renew Membership
              </Button>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Download Certificate
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Receipt className="h-4.5 w-4.5 text-teal" />
            Payment History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="pb-2 text-left font-medium">Date</th>
                  <th className="pb-2 text-left font-medium">Description</th>
                  <th className="pb-2 text-right font-medium">Amount</th>
                  <th className="pb-2 text-center font-medium">Status</th>
                  <th className="pb-2 text-right font-medium">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {mockPayments.map((payment) => (
                  <tr key={payment.id}>
                    <td className="py-3 text-navy">
                      {new Date(payment.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-3">{payment.description}</td>
                    <td className="py-3 text-right font-medium text-navy">
                      ₹{payment.amount.toLocaleString()}
                    </td>
                    <td className="py-3 text-center">
                      <Badge
                        className={
                          payment.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : payment.status === "pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                        }
                      >
                        {payment.status === "completed" ? (
                          <CheckCircle className="mr-1 h-3 w-3" />
                        ) : null}
                        {payment.status.charAt(0).toUpperCase() +
                          payment.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="py-3 text-right">
                      {payment.receiptUrl && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs h-7"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
