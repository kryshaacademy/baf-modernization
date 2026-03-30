import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";
import { mockGoverningCouncil } from "@/lib/mock-data";
import type { GoverningCouncilMember } from "@/types";

const positionColors: Record<string, string> = {
  President: "#7C3AED",
  "Vice President": "#2563EB",
  "Secretary General": "#059669",
  Treasurer: "#DC2626",
  "Joint Secretary": "#F59E0B",
  "GC Member": "#64748B",
};

function isExecutive(m: GoverningCouncilMember) {
  return m.position !== "GC Member";
}

export default function GoverningCouncilPage() {
  const executives = mockGoverningCouncil.filter(isExecutive);
  const members = mockGoverningCouncil.filter((m) => !isExecutive(m));

  return (
    <>
      <PageHeader
        title="Governing Council 2025–27"
        description="The elected leadership driving BAF's mission, advocacy, and strategic direction for apartment communities."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Governing Council" },
        ]}
      />

      {/* Executive positions */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Executive Committee
          </h2>
          <p className="mt-2 text-muted-foreground">
            The core leadership team responsible for BAF&apos;s operations and strategy.
          </p>

          <div className="mt-8 space-y-8">
            {executives.map((member) => (
              <ExecutiveCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* GC Members grid */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Governing Council Members
          </h2>
          <p className="mt-2 text-muted-foreground">
            Elected representatives from across Bangalore&apos;s apartment communities.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {members.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ExecutiveCard({ member }: { member: GoverningCouncilMember }) {
  const color = positionColors[member.position];

  return (
    <Card className="overflow-hidden border">
      <CardContent className="flex flex-col gap-6 p-6 sm:flex-row">
        {/* Photo placeholder */}
        <div
          className="flex h-48 w-48 shrink-0 items-center justify-center rounded-xl bg-muted/50 text-5xl"
          style={{ borderLeft: `4px solid ${color}` }}
        >
          👤
        </div>
        <div className="flex-1">
          <Badge style={{ backgroundColor: color, color: "#fff" }}>
            {member.position}
          </Badge>
          <h3 className="mt-2 font-heading text-xl font-bold text-navy">
            {member.name}
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {member.apartment}
          </p>

          {member.bio && (
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {member.bio}
            </p>
          )}

          {member.vision && (
            <div className="mt-4">
              <h4 className="text-sm font-semibold text-navy">Vision</h4>
              <p className="mt-1 text-sm text-muted-foreground italic">
                &ldquo;{member.vision}&rdquo;
              </p>
            </div>
          )}

          {member.focus && member.focus.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {member.focus.map((f) => (
                <Badge key={f} variant="outline" className="text-xs">
                  {f}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function MemberCard({ member }: { member: GoverningCouncilMember }) {
  return (
    <Card className="border transition-all hover:shadow-card-hover">
      <CardContent className="flex gap-5 p-5">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-muted/50 text-3xl">
          👤
        </div>
        <div>
          <Badge
            variant="secondary"
            className="text-xs"
            style={{ color: positionColors["GC Member"] }}
          >
            {member.position}
          </Badge>
          <h3 className="mt-1 font-heading font-semibold text-navy">
            {member.name}
          </h3>
          <p className="text-xs text-muted-foreground">{member.apartment}</p>
          {member.bio && (
            <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
              {member.bio}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
