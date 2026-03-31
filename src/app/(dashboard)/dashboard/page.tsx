"use client";

import Link from "next/link";
import {
  RefreshCw,
  User,
  FileText,
  Calendar,
  MessageCircle,
  Upload,
  GraduationCap,
  Landmark,
  Newspaper,
  CalendarCheck,
  Bell,
  ChevronRight,
  Download,
  Building2,
  MapPin,
  Phone,
  Mail,
  TrendingUp,
  Users,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import {
  mockActivities,
  mockEnrolledTraining,
  mockCertificates,
  mockAnalytics,
} from "@/lib/mock-data-dashboard";

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  const statusColor =
    user.membershipStatus === "active"
      ? "border-t-green-500"
      : user.membershipStatus === "expiring"
        ? "border-t-yellow-500"
        : "border-t-red-500";

  const statusBadgeVariant =
    user.membershipStatus === "active"
      ? "bg-green-100 text-green-700"
      : user.membershipStatus === "expiring"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-red-100 text-red-700";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy">
          Welcome back, {user.firstName}!
        </h1>
        <p className="text-sm text-muted-foreground">
          Here&apos;s your dashboard overview
        </p>
      </div>

      {/* Widget Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Widget 1: Membership Status */}
        <Card className={`border-t-4 ${statusColor}`}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between text-base">
              Membership Status
              <Badge className={statusBadgeVariant}>
                {user.membershipStatus === "active"
                  ? "Active"
                  : user.membershipStatus === "expiring"
                    ? "Expiring Soon"
                    : "Expired"}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Membership Number
              </p>
              <p className="font-heading text-xl font-bold text-navy">
                {user.membershipNumber}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-muted-foreground">Joined</p>
                <p className="font-medium">
                  {new Date(user.joinDate).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Expires</p>
                <p className="font-medium">
                  {new Date(user.membershipExpiry).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
            {user.daysRemaining <= 90 && (
              <p className="text-sm text-amber-600 font-medium">
                ⏰ Expires in {user.daysRemaining} days
              </p>
            )}
            <div className="flex gap-2">
              <Button
                render={<Link href="/membership/renewals" />}
                className="flex-1 bg-teal text-white hover:bg-teal-dark text-xs"
                size="sm"
              >
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                Renew
              </Button>
              <Button variant="outline" size="sm" className="flex-1 text-xs">
                <Download className="mr-1.5 h-3.5 w-3.5" />
                Certificate
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Widget 2: Apartment Information */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Building2 className="h-4.5 w-4.5 text-teal" />
              My Apartment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <h3 className="font-heading text-lg font-semibold text-navy">
              {user.apartmentName}
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-muted-foreground shrink-0" />
                <span>{user.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span>{user.units} units · Reg: {user.apartmentRegistration}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>Ward: {user.wardName}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <Badge variant="outline" className="text-xs">
                {user.cluster}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {user.clusterZone} Zone
              </Badge>
            </div>
            <Button
              render={<Link href="/about/cluster-council" />}
              variant="outline"
              size="sm"
              className="w-full text-xs mt-2"
            >
              View Cluster Info
              <ChevronRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </CardContent>
        </Card>

        {/* Widget 3: Quick Actions */}
        <Card className="md:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: RefreshCw, label: "Renew Membership", href: "/membership/renewals", color: "text-green-600 bg-green-50" },
                { icon: User, label: "Update Profile", href: "/dashboard/profile", color: "text-blue-600 bg-blue-50" },
                { icon: FileText, label: "My Documents", href: "/dashboard/documents", color: "text-purple-600 bg-purple-50" },
                { icon: Calendar, label: "Register for Events", href: "/dashboard/events", color: "text-orange-600 bg-orange-50" },
                { icon: MessageCircle, label: "Submit Query", href: "/dashboard/support", color: "text-pink-600 bg-pink-50" },
                { icon: Upload, label: "Upload Documents", href: "/dashboard/documents", color: "text-indigo-600 bg-indigo-50" },
                { icon: GraduationCap, label: "Training Programs", href: "/training", color: "text-teal bg-teal/10" },
                { icon: Landmark, label: "KAOMA Info", href: "/kaoma", color: "text-amber-600 bg-amber-50" },
              ].map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex flex-col items-center gap-2 rounded-lg border p-4 text-center transition-colors hover:bg-gray-50 hover:border-teal/30"
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${action.color}`}>
                    <action.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-gray-700">
                    {action.label}
                  </span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Widget 4: Recent Activity Feed */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockActivities.slice(0, 5).map((activity) => {
                const iconMap: Record<string, React.ElementType> = {
                  newspaper: Newspaper,
                  calendar: Calendar,
                  "file-text": FileText,
                  "calendar-check": CalendarCheck,
                  bell: Bell,
                  "graduation-cap": GraduationCap,
                  "message-circle": MessageCircle,
                };
                const Icon = iconMap[activity.icon] || Bell;
                const timeAgo = getTimeAgo(activity.date);

                return (
                  <div
                    key={activity.id}
                    className={`flex gap-3 rounded-lg p-2 text-sm ${
                      activity.read ? "" : "bg-blue-50/50"
                    }`}
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100">
                      <Icon className="h-4 w-4 text-gray-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-navy truncate">
                        {activity.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {timeAgo}
                      </p>
                    </div>
                    {activity.actionUrl && (
                      <Link
                        href={activity.actionUrl}
                        className="shrink-0 self-center text-xs font-medium text-teal hover:underline"
                      >
                        {activity.actionText}
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
            <Button
              variant="outline"
              size="sm"
              className="mt-3 w-full text-xs"
            >
              View All Activity
            </Button>
          </CardContent>
        </Card>

        {/* Widget 5: Training & Programs */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <GraduationCap className="h-4.5 w-4.5 text-teal" />
              Training & Certificates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Enrolled */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Enrolled
              </p>
              {mockEnrolledTraining.map((t) => (
                <div key={t.id} className="rounded-lg border p-3 mb-2">
                  <p className="text-sm font-medium text-navy">{t.name}</p>
                  {t.status === "in_progress" && (
                    <>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex-1 h-2 rounded-full bg-gray-100">
                          <div
                            className="h-2 rounded-full bg-teal"
                            style={{ width: `${t.progress}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-teal">
                          {t.progress}%
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Current: {t.currentModule}
                      </p>
                    </>
                  )}
                  {t.status === "upcoming" && (
                    <Badge variant="outline" className="mt-1 text-xs">
                      Starts{" "}
                      {new Date(t.nextSession!).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </Badge>
                  )}
                </div>
              ))}
            </div>

            {/* Certificates */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Certificates ({mockCertificates.length})
              </p>
              {mockCertificates.slice(0, 2).map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between py-1.5 text-sm"
                >
                  <span className="truncate text-gray-700">{c.name}</span>
                  <Button variant="ghost" size="sm" className="shrink-0 text-xs h-7">
                    <Download className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ))}
            </div>
            <Button
              render={<Link href="/dashboard/training" />}
              variant="outline"
              size="sm"
              className="w-full text-xs"
            >
              View All Training
              <ChevronRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </CardContent>
        </Card>

        {/* Widget 6: Support & Help */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <MessageCircle className="h-4.5 w-4.5 text-teal" />
              Support & Help
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/dashboard/support"
                className="flex flex-col items-center gap-1.5 rounded-lg border p-3 text-center hover:bg-gray-50 transition-colors"
              >
                <MessageCircle className="h-5 w-5 text-teal" />
                <span className="text-xs font-medium">Submit Query</span>
              </Link>
              <Link
                href="/faq"
                className="flex flex-col items-center gap-1.5 rounded-lg border p-3 text-center hover:bg-gray-50 transition-colors"
              >
                <FileText className="h-5 w-5 text-blue-500" />
                <span className="text-xs font-medium">FAQs</span>
              </Link>
              <Link
                href="/programs/parihara"
                className="flex flex-col items-center gap-1.5 rounded-lg border p-3 text-center hover:bg-gray-50 transition-colors"
              >
                <User className="h-5 w-5 text-purple-500" />
                <span className="text-xs font-medium">Parihara Session</span>
              </Link>
              <Link
                href="/contact"
                className="flex flex-col items-center gap-1.5 rounded-lg border p-3 text-center hover:bg-gray-50 transition-colors"
              >
                <Phone className="h-5 w-5 text-orange-500" />
                <span className="text-xs font-medium">Contact Us</span>
              </Link>
            </div>
            <div className="rounded-lg bg-gray-50 p-3 text-xs text-muted-foreground space-y-1">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" />
                <span>support@baf.org.in</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" />
                <span>+91 99003 95000</span>
              </div>
              <p className="text-[10px] text-muted-foreground/70">
                Mon-Fri: 9 AM - 6 PM · Response time: 48 hours
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Widget 7: Analytics (MC Members Only) */}
        {(user.role === "mc_member" || user.role === "admin") && (
          <Card className="md:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <BarChart3 className="h-4.5 w-4.5 text-teal" />
                Association Analytics
                <Badge className="bg-purple-100 text-purple-700 text-[10px]">
                  Admin
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-4">
                <div className="rounded-lg border p-3 text-center">
                  <Users className="mx-auto h-5 w-5 text-blue-500 mb-1" />
                  <p className="text-2xl font-bold text-navy">
                    {mockAnalytics.totalMembers.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">Total Members</p>
                </div>
                <div className="rounded-lg border p-3 text-center">
                  <TrendingUp className="mx-auto h-5 w-5 text-green-500 mb-1" />
                  <p className="text-2xl font-bold text-navy">
                    {mockAnalytics.activeThisMonth}
                  </p>
                  <p className="text-xs text-muted-foreground">Active This Month</p>
                </div>
                <div className="rounded-lg border p-3 text-center">
                  <BarChart3 className="mx-auto h-5 w-5 text-purple-500 mb-1" />
                  <p className="text-2xl font-bold text-navy">
                    {mockAnalytics.avgLoginFreq}x
                  </p>
                  <p className="text-xs text-muted-foreground">Avg. Login/Week</p>
                </div>
                <div className="rounded-lg border p-3 text-center">
                  <TrendingUp className="mx-auto h-5 w-5 text-teal mb-1" />
                  <p className="text-2xl font-bold text-navy">
                    +{mockAnalytics.memberGrowth}%
                  </p>
                  <p className="text-xs text-muted-foreground">Member Growth</p>
                </div>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Top Downloads
                  </p>
                  {mockAnalytics.topDocuments.map((doc) => (
                    <div
                      key={doc.name}
                      className="flex items-center justify-between py-1.5 text-sm"
                    >
                      <span className="text-gray-700 truncate">{doc.name}</span>
                      <span className="text-xs text-muted-foreground shrink-0 ml-2">
                        {doc.downloads}
                      </span>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Monthly Logins
                  </p>
                  <div className="flex items-end gap-2 h-24">
                    {mockAnalytics.monthlyLogins.map((m) => {
                      const maxCount = Math.max(
                        ...mockAnalytics.monthlyLogins.map((l) => l.count)
                      );
                      const height = (m.count / maxCount) * 100;
                      return (
                        <div key={m.month} className="flex flex-1 flex-col items-center gap-1">
                          <div
                            className="w-full rounded-t bg-teal/70"
                            style={{ height: `${height}%` }}
                            title={`${m.month}: ${m.count}`}
                          />
                          <span className="text-[10px] text-muted-foreground">
                            {m.month}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function getTimeAgo(dateStr: string): string {
  const now = new Date("2026-03-28T12:00:00Z"); // Mock "now" for demo
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return `${Math.floor(diffDays / 30)} months ago`;
}
