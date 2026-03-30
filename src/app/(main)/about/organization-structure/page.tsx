import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

const orgLevels = [
  {
    title: "General Body",
    description: "All 1,269+ member apartment associations with voting rights at the AGM.",
    sub: null,
  },
  {
    title: "Governing Council",
    description: "21 elected members providing strategic oversight and policy direction.",
    sub: [
      "President",
      "Vice President",
      "Secretary General",
      "Treasurer",
      "Joint Secretary",
      "16 GC Members",
    ],
  },
  {
    title: "Executive Committee",
    description: "Day-to-day operations and program management.",
    sub: [
      "President",
      "Vice President",
      "Secretary General",
      "Treasurer",
      "Joint Secretary",
    ],
  },
  {
    title: "Cluster Councils (12)",
    description: "Geographic groupings for local governance and community building.",
    sub: [
      "Cluster President",
      "Cluster Secretary",
      "Cluster Members",
    ],
  },
  {
    title: "Working Committees",
    description: "Thematic committees for focused advocacy and program delivery.",
    sub: [
      "Water & Sustainability",
      "Legal & Compliance",
      "Training & Capacity Building",
      "Events & Communication",
      "Technology & Digital",
      "Finance & Audit",
    ],
  },
];

export default function OrganizationStructurePage() {
  return (
    <>
      <PageHeader
        title="Organization Structure"
        description="BAF's governance model ensures representative leadership, transparent operations, and community-driven decision making."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Organization Structure" },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Hierarchy */}
          <div className="relative space-y-0">
            {orgLevels.map((level, i) => (
              <div key={level.title} className="relative pb-8 last:pb-0">
                {/* Connector line */}
                {i < orgLevels.length - 1 && (
                  <div className="absolute left-6 top-14 h-full w-0.5 bg-teal/20" />
                )}

                <div className="relative flex gap-4">
                  {/* Node */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal text-lg font-bold text-white">
                    {i + 1}
                  </div>

                  <Card className="flex-1 border">
                    <CardContent className="p-5">
                      <h3 className="font-heading text-lg font-semibold text-navy">
                        {level.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {level.description}
                      </p>
                      {level.sub && (
                        <ul className="mt-3 space-y-1">
                          {level.sub.map((s) => (
                            <li
                              key={s}
                              className="flex items-center gap-2 text-sm text-muted-foreground"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                              {s}
                            </li>
                          ))}
                        </ul>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
