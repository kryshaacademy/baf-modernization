"use client";

import { useState } from "react";
import {
  FileText,
  Download,
  Upload,
  Search,
  Filter,
  Award,
  Receipt,
  File,
  CloudUpload,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { mockUserDocuments } from "@/lib/mock-data-dashboard";

const typeIcons: Record<string, React.ElementType> = {
  certificate: Award,
  receipt: Receipt,
  template: File,
  uploaded: CloudUpload,
};

const categories = ["All", "Membership", "Payments", "Compliance", "Training", "Templates", "Reports"];

export default function DocumentsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = mockUserDocuments.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat =
      selectedCategory === "All" || doc.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">
            My Documents
          </h1>
          <p className="text-sm text-muted-foreground">
            View, download, and manage your documents
          </p>
        </div>
        <Button className="bg-teal text-white hover:bg-teal-dark">
          <Upload className="mr-2 h-4 w-4" />
          Upload Document
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? "bg-teal text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Documents List */}
      <Card>
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="py-12 text-center">
              <FileText className="mx-auto h-10 w-10 text-muted-foreground/30" />
              <p className="mt-2 text-sm text-muted-foreground">No documents found</p>
            </div>
          ) : (
            <div className="divide-y">
              {filtered.map((doc) => {
                const Icon = typeIcons[doc.type] || FileText;
                return (
                  <div
                    key={doc.id}
                    className="flex items-center gap-4 px-4 py-3 sm:px-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                      <Icon className="h-5 w-5 text-gray-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-navy truncate">
                        {doc.name}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge variant="outline" className="text-[10px]">
                          {doc.category}
                        </Badge>
                        <span className="text-[10px] text-muted-foreground">
                          {new Date(doc.uploadDate).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          {doc.fileSize}
                        </span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="shrink-0 text-xs">
                      <Download className="mr-1.5 h-3.5 w-3.5" />
                      Download
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
