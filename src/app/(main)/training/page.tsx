import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, GraduationCap, Calendar, Users, Award,
  Star, Clock, MapPin, CreditCard,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Training Programs",
  description: "BAF's training programs in apartment governance, fire safety, electrical safety, and RWA management — in partnership with IIM Bangalore and experts.",
};
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";
import { mockTrainings, trainingStats } from "@/lib/mock-data-phase3";

const categoryLabels: Record<string, { label: string; color: string }> = {
  governance: { label: "Governance", color: "bg-purple-100 text-purple-700" },
  safety: { label: "Safety", color: "bg-red-100 text-red-700" },
  management: { label: "Management", color: "bg-blue-100 text-blue-700" },
  technical: { label: "Technical", color: "bg-amber-100 text-amber-700" },
};

export default function TrainingPage() {
  return (
    <>
      <PageHeader
        title="Training Programs"
        description="BAF offers comprehensive training programs for apartment committee members, managers, and residents — from governance and finance to fire safety and compliance."
        breadcrumbs={[{ label: "Training" }]}
      />

      {/* Stats */}
      <section className="border-b py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-8 px-4 sm:px-6 lg:px-8">
          {[
            { icon: Users, label: "Participants Trained", value: trainingStats.totalParticipants.toLocaleString() },
            { icon: GraduationCap, label: "Programs Conducted", value: trainingStats.programsConducted },
            { icon: Award, label: "Certifications Issued", value: trainingStats.certificationsIssued.toLocaleString() },
            { icon: Star, label: "Satisfaction Rating", value: `${trainingStats.satisfactionRating}/5` },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center">
                <Icon className="mx-auto h-6 w-6 text-teal" />
                <div className="mt-1 font-heading text-2xl font-bold text-navy">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Programs */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Upcoming Programs
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {mockTrainings.map((training) => {
              const cat = categoryLabels[training.category];
              return (
                <Link
                  key={training.id}
                  href={`/training/${training.slug}`}
                  className="group"
                >
                  <Card className="h-full transition-shadow hover:shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <Badge className={`${cat.color}`}>{cat.label}</Badge>
                        {training.registrationOpen ? (
                          <Badge className="bg-green-100 text-green-700">Open</Badge>
                        ) : (
                          <Badge variant="outline">Closed</Badge>
                        )}
                      </div>
                      <h3 className="mt-3 font-heading text-lg font-semibold text-navy group-hover:text-teal transition-colors">
                        {training.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                        {training.description}
                      </p>

                      <Separator className="my-4" />

                      <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <GraduationCap className="h-3.5 w-3.5" />
                          {training.provider.split("+")[0].trim()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {training.duration}
                        </span>
                        {training.date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {training.date}
                          </span>
                        )}
                        {training.venue && (
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {training.venue.length > 20 ? training.venue.slice(0, 20) + "…" : training.venue}
                          </span>
                        )}
                      </div>

                      {training.fee != null && (
                        <div className="mt-3 flex items-center gap-1 text-sm">
                          <CreditCard className="h-3.5 w-3.5 text-teal" />
                          <span className="font-medium text-navy">
                            ₹{training.fee} (members)
                          </span>
                        </div>
                      )}

                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-teal">
                        View details
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Resources CTA */}
      <section className="border-t bg-muted/30 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { title: "Downloadable Handbooks", desc: "Slides, templates, checklists from past programs", icon: "📚" },
              { title: "Video Resources", desc: "Recorded sessions and tutorials", icon: "🎥" },
              { title: "Self-Paced Modules", desc: "Online courses with quizzes and certificates", icon: "💻" },
            ].map((item) => (
              <Card key={item.title}>
                <CardContent className="p-5 text-center">
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="mt-2 font-heading text-sm font-semibold text-navy">{item.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
