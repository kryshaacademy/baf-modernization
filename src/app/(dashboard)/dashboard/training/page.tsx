"use client";

import Link from "next/link";
import {
  GraduationCap,
  Download,
  Calendar,
  Clock,
  Award,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  mockEnrolledTraining,
  mockCertificates,
} from "@/lib/mock-data-dashboard";

const availableCourses = [
  {
    name: "IIMB Apartment Governance — Batch 13",
    duration: "8 weeks",
    startDate: "May 2026",
    fee: "₹3,500",
    category: "Governance",
  },
  {
    name: "Advanced Fire Safety Management",
    duration: "2 days",
    startDate: "Apr 2026",
    fee: "₹1,500",
    category: "Safety",
  },
  {
    name: "Water & Waste Management Workshop",
    duration: "1 day",
    startDate: "Apr 2026",
    fee: "Free",
    category: "Environmental",
  },
];

export default function TrainingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy">
          Training & Certificates
        </h1>
        <p className="text-sm text-muted-foreground">
          Track your enrolled programs, progress, and earned certificates
        </p>
      </div>

      {/* Enrolled Programs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <BookOpen className="h-4.5 w-4.5 text-teal" />
            Enrolled Programs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockEnrolledTraining.map((t) => (
            <div key={t.id} className="rounded-lg border p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-medium text-navy">{t.name}</h3>
                  <Badge
                    className={`mt-1 text-xs ${
                      t.status === "in_progress"
                        ? "bg-blue-100 text-blue-700"
                        : t.status === "upcoming"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-green-100 text-green-700"
                    }`}
                  >
                    {t.status === "in_progress"
                      ? "In Progress"
                      : t.status === "upcoming"
                        ? "Upcoming"
                        : "Completed"}
                  </Badge>
                </div>
              </div>
              {t.status === "in_progress" && (
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-teal">{t.progress}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-gray-100">
                    <div
                      className="h-2.5 rounded-full bg-teal transition-all"
                      style={{ width: `${t.progress}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" />
                      Current: {t.currentModule}
                    </span>
                    {t.nextSession && (
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        Next:{" "}
                        {new Date(t.nextSession).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    )}
                  </div>
                </div>
              )}
              {t.status === "upcoming" && t.nextSession && (
                <div className="mt-3 flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  Starts:{" "}
                  {new Date(t.nextSession).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Certificates */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Award className="h-4.5 w-4.5 text-teal" />
            Certificates Earned ({mockCertificates.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="divide-y">
            {mockCertificates.map((cert) => (
              <div
                key={cert.id}
                className="flex items-center gap-4 py-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50">
                  <Award className="h-5 w-5 text-amber-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy">{cert.name}</p>
                  <div className="flex items-center gap-3 mt-0.5 text-xs text-muted-foreground">
                    <span>#{cert.certificateNumber}</span>
                    <span>
                      Issued{" "}
                      {new Date(cert.issueDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="shrink-0 text-xs">
                  <Download className="mr-1.5 h-3.5 w-3.5" />
                  Download
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Available Courses */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <GraduationCap className="h-4.5 w-4.5 text-teal" />
            Available Courses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {availableCourses.map((course) => (
              <div
                key={course.name}
                className="rounded-lg border p-4 hover:border-teal/30 transition-colors"
              >
                <Badge variant="outline" className="text-xs mb-2">
                  {course.category}
                </Badge>
                <h3 className="text-sm font-medium text-navy">
                  {course.name}
                </h3>
                <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                  <p className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Duration: {course.duration}
                  </p>
                  <p className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    Starts: {course.startDate}
                  </p>
                  <p className="font-medium text-navy">Fee: {course.fee}</p>
                </div>
                <Button
                  size="sm"
                  className="mt-3 w-full bg-teal text-white hover:bg-teal-dark text-xs"
                >
                  Register
                </Button>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <Button
              render={<Link href="/training" />}
              variant="outline"
              size="sm"
              className="text-xs"
            >
              Browse All Programs
              <ChevronRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
