import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Programs & Initiatives",
  description: "Explore BAF's programs including E-Vaahana, Hasiru, Parihara expert consultations, KYCS cluster coordination, Kannada Kaliyona, and more.",
};
import { programs } from "@/config/programs";

export default function ProgramsPage() {
  const legacy = programs.filter((p) => p.category === "legacy");
  const v2 = programs.filter((p) => p.category === "v2");

  return (
    <>
      <PageHeader
        title="Programs & Initiatives"
        description="BAF runs a wide range of programs to empower apartment communities — from EV adoption and green certification to expert advisory and cultural enrichment."
        breadcrumbs={[{ label: "Programs" }]}
      />

      {/* v2 Programs */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              New Programs
            </h2>
            <Badge className="bg-teal text-white">New</Badge>
          </div>
          <p className="mt-2 text-muted-foreground">
            Launched as part of BAF&apos;s expanded service offering for member communities.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {v2.map((prog) => {
              const Icon = prog.icon;
              return (
                <Link
                  key={prog.slug}
                  href={`/programs/${prog.slug}`}
                  className="group"
                >
                  <Card className="h-full transition-shadow hover:shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${prog.bgColor}`}>
                          <Icon className={`h-6 w-6 ${prog.color}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-heading text-lg font-semibold text-navy group-hover:text-teal transition-colors">
                            {prog.name}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-teal">
                            {prog.tagline}
                          </p>
                          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                            {prog.description}
                          </p>
                          <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal">
                            Learn more
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Legacy Programs */}
      <section className="border-t bg-muted/30 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
            Established Programs
          </h2>
          <p className="mt-2 text-muted-foreground">
            Long-running BAF campaigns and certification programs making an impact across Bangalore.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {legacy.map((prog) => {
              const Icon = prog.icon;
              return (
                <Link
                  key={prog.slug}
                  href={`/programs/${prog.slug}`}
                  className="group"
                >
                  <Card className="h-full transition-shadow hover:shadow-lg">
                    <CardContent className="p-5">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${prog.bgColor}`}>
                        <Icon className={`h-5 w-5 ${prog.color}`} />
                      </div>
                      <h3 className="mt-3 font-heading text-base font-semibold text-navy group-hover:text-teal transition-colors">
                        {prog.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                        {prog.tagline}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal">
                        View program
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
    </>
  );
}
