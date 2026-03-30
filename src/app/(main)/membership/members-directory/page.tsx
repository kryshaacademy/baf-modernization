"use client";

import { useState, useMemo } from "react";
import { Search, Download, ChevronUp, ChevronDown, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";
import { Pagination } from "@/components/shared";
import type { Member } from "@/types";

// ── Mock member directory data ──────────────────────────────

const wards = [
  "Ward 56 – Whitefield", "Ward 85 – Mahadevapura", "Ward 72 – Marathahalli",
  "Ward 150 – Sarjapur Road", "Ward 110 – Koramangala", "Ward 95 – HSR Layout",
  "Ward 120 – Bellandur", "Ward 45 – Yelahanka", "Ward 30 – Hebbal",
  "Ward 60 – KR Puram", "Ward 80 – Varthur", "Ward 100 – BTM Layout",
];
const clusters = [
  "Whitefield", "Mahadevapura", "Marathahalli", "Sarjapur Road",
  "Koramangala", "HSR Layout", "Bellandur", "Yelahanka",
  "Hebbal", "KR Puram", "Varthur", "BTM Layout",
];
const zones = ["East", "South", "North", "West"];

function generateMembers(count: number): Member[] {
  const names = [
    "Prestige Lakeside Habitat", "Sobha Dream Acres", "Brigade Gateway",
    "Purva Venezia", "Salarpuria Sattva", "Mantri Serenity",
    "Embassy Springs", "Godrej Woodsman Estate", "Total Environment Windmills",
    "RMZ Galleria", "Manyata Residency", "Shriram Greenfield",
    "Adarsh Palm Retreat", "Mahindra Luminare", "DLF Westend Heights",
    "Hiranandani Parks", "Nitesh Columbus Square", "Jain Heights",
    "Phoenix One Bangalore", "Assetz Marq", "NCC Urban One",
    "SNN Raj Serenity", "Century Indus", "Gopalan Grandeur",
  ];

  return Array.from({ length: count }, (_, i) => {
    const apartmentName = names[i % names.length] + (i >= names.length ? ` – Phase ${Math.floor(i / names.length) + 1}` : "");
    return {
      id: String(i + 1),
      name: `RWA – ${apartmentName}`,
      apartmentName,
      ward: wards[i % wards.length],
      cluster: clusters[i % clusters.length],
      zone: zones[i % zones.length],
      membershipType: i % 5 === 0 ? "Life" as const : "Annual" as const,
      memberSince: `${2014 + (i % 12)}`,
    };
  });
}

const allMembers = generateMembers(72);

type SortKey = "apartmentName" | "ward" | "cluster" | "zone";
type SortDir = "asc" | "desc";

const PAGE_SIZE = 20;

export default function MembersDirectoryPage() {
  const [search, setSearch] = useState("");
  const [wardFilter, setWardFilter] = useState("");
  const [clusterFilter, setClusterFilter] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("apartmentName");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = allMembers;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (m) =>
          m.apartmentName.toLowerCase().includes(q) ||
          m.ward.toLowerCase().includes(q) ||
          m.cluster.toLowerCase().includes(q)
      );
    }
    if (wardFilter) list = list.filter((m) => m.ward === wardFilter);
    if (clusterFilter) list = list.filter((m) => m.cluster === clusterFilter);

    list = [...list].sort((a, b) => {
      const aVal = a[sortKey].toLowerCase();
      const bVal = b[sortKey].toLowerCase();
      return sortDir === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });

    return list;
  }, [search, wardFilter, clusterFilter, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  }

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return null;
    return sortDir === "asc" ? (
      <ChevronUp className="ml-1 inline h-3.5 w-3.5" />
    ) : (
      <ChevronDown className="ml-1 inline h-3.5 w-3.5" />
    );
  }

  return (
    <>
      <PageHeader
        title="Members Directory"
        description={`Explore all ${allMembers.length} BAF member associations across Bangalore's wards and clusters.`}
        breadcrumbs={[
          { label: "Membership", href: "/membership/new" },
          { label: "Members Directory" },
        ]}
      />

      {/* Filters */}
      <section className="border-b py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            {/* Search */}
            <div className="flex-1">
              <label className="mb-1 block text-sm font-medium text-navy">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by apartment name, ward, or cluster..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                  className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-3 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                />
              </div>
            </div>

            {/* Ward filter */}
            <div className="sm:w-48">
              <label className="mb-1 block text-sm font-medium text-navy">Ward</label>
              <select
                value={wardFilter}
                onChange={(e) => { setWardFilter(e.target.value); setPage(1); }}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
              >
                <option value="">All Wards</option>
                {wards.map((w) => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
            </div>

            {/* Cluster filter */}
            <div className="sm:w-44">
              <label className="mb-1 block text-sm font-medium text-navy">Cluster</label>
              <select
                value={clusterFilter}
                onChange={(e) => { setClusterFilter(e.target.value); setPage(1); }}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
              >
                <option value="">All Clusters</option>
                {clusters.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Export stub */}
            <Button variant="outline" size="sm" className="gap-1.5">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>

          <p className="mt-3 text-sm text-muted-foreground">
            Showing {paged.length} of {filtered.length} member{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>
      </section>

      {/* Table – Desktop */}
      <section className="py-6 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Desktop table */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  {([
                    ["apartmentName", "Apartment / Association"],
                    ["ward", "Ward"],
                    ["cluster", "Cluster"],
                    ["zone", "Zone"],
                  ] as [SortKey, string][]).map(([key, label]) => (
                    <th
                      key={key}
                      className="cursor-pointer select-none py-3 text-left font-semibold text-navy hover:text-teal"
                      onClick={() => toggleSort(key)}
                    >
                      {label}
                      <SortIcon col={key} />
                    </th>
                  ))}
                  <th className="py-3 text-left font-semibold text-navy">Type</th>
                </tr>
              </thead>
              <tbody>
                {paged.map((m) => (
                  <tr key={m.id} className="border-b last:border-0 hover:bg-muted/50">
                    <td className="py-3 font-medium text-navy">{m.apartmentName}</td>
                    <td className="py-3 text-muted-foreground">{m.ward}</td>
                    <td className="py-3 text-muted-foreground">{m.cluster}</td>
                    <td className="py-3">
                      <Badge variant="secondary">{m.zone}</Badge>
                    </td>
                    <td className="py-3">
                      <Badge variant={m.membershipType === "Life" ? "default" : "outline"}>
                        {m.membershipType}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile card view */}
          <div className="space-y-3 sm:hidden">
            {paged.map((m) => (
              <Card key={m.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <h3 className="font-medium text-navy">{m.apartmentName}</h3>
                    <Badge variant={m.membershipType === "Life" ? "default" : "outline"} className="shrink-0 ml-2">
                      {m.membershipType}
                    </Badge>
                  </div>
                  <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                    <p><span className="font-medium text-navy">Ward:</span> {m.ward}</p>
                    <p><span className="font-medium text-navy">Cluster:</span> {m.cluster}</p>
                    <p><span className="font-medium text-navy">Zone:</span> {m.zone}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex justify-center">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </div>
          )}
        </div>
      </section>

      {/* Stats footer */}
      <section className="border-t bg-muted/30 py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-8 px-4 sm:px-6 lg:px-8">
          {[
            { label: "Total Members", value: allMembers.length },
            { label: "Life Members", value: allMembers.filter((m) => m.membershipType === "Life").length },
            { label: "Clusters", value: new Set(allMembers.map((m) => m.cluster)).size },
            { label: "Wards Covered", value: new Set(allMembers.map((m) => m.ward)).size },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading text-2xl font-bold text-navy">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
