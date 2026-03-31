import Link from "next/link";
import {
  ArrowLeft, Languages, Music, BookOpen, Palette,
  MapPin, Trophy, Calendar, Users,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";

const eventCategories = [
  {
    title: "Kannada Rajyotsava Celebrations",
    icon: "🎉",
    color: "bg-red-50 text-red-600",
    items: ["Cultural programs", "Traditional performances", "Food festivals", "Traditional games"],
    when: "November 1st — annual",
  },
  {
    title: "Language Learning Initiatives",
    icon: "📚",
    color: "bg-blue-50 text-blue-600",
    items: ["Conversation classes", "Script workshops", "Language exchange", "Children's programs", "Online resources"],
  },
  {
    title: "Cultural Performances",
    icon: "🎭",
    color: "bg-purple-50 text-purple-600",
    items: ["Classical music", "Bharatanatyam", "Yakshagana", "Folk art", "Drama & theatre", "Poetry"],
  },
  {
    title: "Heritage Walks & Tours",
    icon: "🏛️",
    color: "bg-amber-50 text-amber-600",
    items: ["Bangalore heritage tours", "Temple visits", "Historical sites", "Museums"],
  },
  {
    title: "Traditional Crafts & Arts",
    icon: "🎨",
    color: "bg-emerald-50 text-emerald-600",
    items: ["Exhibitions", "Artisan workshops", "Handicraft sales", "Skill demos"],
  },
  {
    title: "Competitions & Contests",
    icon: "🏆",
    color: "bg-orange-50 text-orange-600",
    items: ["Essay writing", "Poetry", "Storytelling", "Singing", "Art competitions"],
  },
];

const objectives = [
  "Celebrate and promote Kannada culture within apartment communities",
  "Provide Kannada language learning opportunities",
  "Foster cultural awareness and appreciation",
  "Build inter-community bonds through shared cultural experiences",
  "Support local artisans and artists",
];

export default function KannadaKaliyonaPage() {
  return (
    <>
      <PageHeader
        title="Kannada Kaliyona"
        description="ಕನ್ನಡ ಕಲಿಯೋಣ — Let's learn Kannada! Celebrating Kannada culture & language in apartment communities."
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: "Kannada Kaliyona" },
        ]}
      />

      {/* About */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50">
                  <Languages className="h-6 w-6 text-orange-600" />
                </div>
                <Badge className="bg-orange-100 text-orange-700">Cultural Program</Badge>
              </div>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Kannada Kaliyona is BAF&apos;s Kannada language and culture promotion program.
                It brings together apartment communities through cultural events, language
                learning initiatives, heritage walks, traditional crafts, and social
                cohesion activities — celebrating the rich heritage of Karnataka.
              </p>
              <h3 className="mt-6 font-heading text-lg font-semibold text-navy">
                Program Objectives
              </h3>
              <div className="mt-3 space-y-2">
                {objectives.map((obj) => (
                  <div key={obj} className="flex items-start gap-2">
                    <span className="mt-0.5 text-orange-500">●</span>
                    <span className="text-sm text-muted-foreground">{obj}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-orange-200 bg-orange-50/30">
                <CardContent className="p-5">
                  <h3 className="font-heading font-semibold text-navy">Get Involved</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Volunteer, perform, learn, or sponsor — there are many ways to participate
                    in Kannada Kaliyona.
                  </p>
                  <div className="mt-4 space-y-2">
                    <Button size="sm" className="w-full bg-orange-600 hover:bg-orange-700">
                      <Users className="mr-1.5 h-4 w-4" />
                      Volunteer
                    </Button>
                    <Button size="sm" variant="outline" className="w-full">
                      <Music className="mr-1.5 h-4 w-4" />
                      Perform / Teach
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Event Categories */}
      <section className="border-t bg-muted/30 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Events & Activities
          </h2>
          <p className="mt-2 text-muted-foreground">
            Our events span six categories, with activities throughout the year.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {eventCategories.map((cat) => (
              <Card key={cat.title}>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{cat.icon}</span>
                    {cat.when && (
                      <Badge variant="outline" className="text-xs">
                        <Calendar className="mr-1 h-3 w-3" />
                        {cat.when}
                      </Badge>
                    )}
                  </div>
                  <h3 className="mt-3 font-heading text-base font-semibold text-navy">
                    {cat.title}
                  </h3>
                  <div className="mt-2 space-y-1">
                    {cat.items.map((item) => (
                      <div key={item} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <span className="h-1 w-1 rounded-full bg-orange-400" />
                        {item}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Resources
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: BookOpen, label: "Learning Materials", desc: "Kannada primers, worksheets & audio" },
              { icon: MapPin, label: "Heritage Trail Maps", desc: "Self-guided Bangalore heritage walks" },
              { icon: Music, label: "Music & Literature", desc: "Curated playlists & reading lists" },
              { icon: Palette, label: "Traditional Recipes", desc: "Karnataka cuisine recipe collection" },
            ].map((resource) => {
              const Icon = resource.icon;
              return (
                <Card key={resource.label}>
                  <CardContent className="p-4 text-center">
                    <Icon className="mx-auto h-8 w-8 text-orange-500" />
                    <h4 className="mt-2 font-heading text-sm font-semibold text-navy">
                      {resource.label}
                    </h4>
                    <p className="mt-1 text-xs text-muted-foreground">{resource.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Back nav */}
      <section className="border-t py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" render={<Link href="/programs" />}>
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            All Programs
          </Button>
        </div>
      </section>
    </>
  );
}
