import { Briefcase, GraduationCap, Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/PageHeader";
import { siteConfig } from "@/config/site";

const openings = [
  {
    id: "1",
    title: "Program Coordinator – Training & Capacity Building",
    type: "Full-time",
    location: "Bangalore",
    description: "Coordinate IIMB governance program logistics, fire safety workshops, and cluster training events.",
  },
  {
    id: "2",
    title: "Digital Communications Executive",
    type: "Full-time",
    location: "Bangalore",
    description: "Manage BAF's digital presence, social media content, newsletters, and member communications.",
  },
];

const internships = [
  {
    id: "i1",
    title: "Policy Research Intern",
    duration: "3 months",
    description: "Research apartment governance policies, KAOMA implementation, and best practices from other states.",
  },
  {
    id: "i2",
    title: "Community Engagement Intern",
    duration: "3 months",
    description: "Support cluster meetings, event coordination, and member outreach activities.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        title="Careers & Internships"
        description="Join the BAF team and contribute to the mission of empowering apartment communities across Bangalore."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Careers" },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Current openings */}
          <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-navy">
            <Briefcase className="h-6 w-6 text-teal" />
            Current Openings
          </h2>
          <div className="mt-6 space-y-4">
            {openings.map((job) => (
              <Card key={job.id} className="border hover:shadow-card-hover transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-navy">
                        {job.title}
                      </h3>
                      <div className="mt-1 flex flex-wrap gap-2">
                        <Badge variant="secondary">{job.type}</Badge>
                        <Badge variant="outline">{job.location}</Badge>
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">
                        {job.description}
                      </p>
                    </div>
                    <a
                      href={`mailto:${siteConfig.email}?subject=Application: ${job.title}`}
                      className="inline-flex items-center gap-1.5 rounded-md bg-teal px-4 py-2 text-sm font-medium text-white hover:bg-teal-dark transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      Apply
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Internships */}
          <h2 className="mt-14 flex items-center gap-2 font-heading text-2xl font-bold text-navy">
            <GraduationCap className="h-6 w-6 text-teal" />
            Internship Programs
          </h2>
          <div className="mt-6 space-y-4">
            {internships.map((intern) => (
              <Card key={intern.id} className="border hover:shadow-card-hover transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-navy">
                        {intern.title}
                      </h3>
                      <Badge variant="outline" className="mt-1">
                        {intern.duration}
                      </Badge>
                      <p className="mt-3 text-sm text-muted-foreground">
                        {intern.description}
                      </p>
                    </div>
                    <a
                      href={`mailto:${siteConfig.email}?subject=Internship Application: ${intern.title}`}
                      className="inline-flex items-center gap-1.5 rounded-md bg-teal px-4 py-2 text-sm font-medium text-white hover:bg-teal-dark transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      Apply
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
