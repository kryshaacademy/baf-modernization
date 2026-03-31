"use client";

import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    lines: [
      { label: "General", value: "members@baf.org.in" },
      { label: "KAOMA", value: "kaoma@baf.org.in" },
      { label: "Hopcoms", value: "hopcoms@baf.org.in" },
    ],
  },
  {
    icon: Phone,
    title: "Phone",
    lines: [
      { label: "Main Line", value: "+91 99003 95000" },
    ],
  },
  {
    icon: MapPin,
    title: "Address",
    lines: [
      { label: "", value: "Bangalore Apartments' Federation" },
      { label: "", value: "Bangalore, Karnataka, India" },
    ],
  },
  {
    icon: Clock,
    title: "Office Hours",
    lines: [
      { label: "Mon–Fri", value: "10:00 AM – 6:00 PM" },
      { label: "Saturday", value: "10:00 AM – 1:00 PM" },
      { label: "Sunday", value: "Closed" },
    ],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        description="Get in touch with BAF — we're here to help your apartment community."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 className="font-heading text-2xl font-bold text-navy">
                Send Us a Message
              </h2>
              <Card className="mt-6">
                <CardContent className="p-6">
                  <form
                    className="space-y-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      alert("Message sent! (Demo only — no backend connected)");
                    }}
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-navy">Name *</label>
                        <input
                          type="text"
                          required
                          className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy">Email *</label>
                        <input
                          type="email"
                          required
                          className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                        />
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-navy">Phone</label>
                        <input
                          type="tel"
                          className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy">
                          Apartment Association
                        </label>
                        <input
                          type="text"
                          className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy">
                        BAF Membership #
                      </label>
                      <input
                        type="text"
                        className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy">Message *</label>
                      <textarea
                        rows={5}
                        required
                        className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy">
                        Preferred Language
                      </label>
                      <div className="mt-1 flex gap-4">
                        <label className="flex items-center gap-2 text-sm text-muted-foreground">
                          <input type="radio" name="lang" value="en" defaultChecked className="accent-teal" />
                          English
                        </label>
                        <label className="flex items-center gap-2 text-sm text-muted-foreground">
                          <input type="radio" name="lang" value="kn" className="accent-teal" />
                          ಕನ್ನಡ
                        </label>
                      </div>
                    </div>
                    <Button type="submit" className="w-full bg-teal hover:bg-teal-dark">
                      <Send className="mr-1.5 h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-4">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <Card key={info.title}>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2">
                        <Icon className="h-5 w-5 text-teal" />
                        <h3 className="font-heading font-semibold text-navy">{info.title}</h3>
                      </div>
                      <div className="mt-3 space-y-1.5">
                        {info.lines.map((line, i) => (
                          <div key={i} className="text-sm">
                            {line.label && (
                              <span className="text-muted-foreground">{line.label}: </span>
                            )}
                            {info.title === "Email" ? (
                              <a
                                href={`mailto:${line.value}`}
                                className="text-teal hover:underline"
                              >
                                {line.value}
                              </a>
                            ) : (
                              <span className="text-navy">{line.value}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
