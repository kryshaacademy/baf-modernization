import Link from "next/link";
import { Calendar, ArrowRight, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { News } from "@/types";

interface NewsCardProps {
  article: News;
}

export function NewsCard({ article }: NewsCardProps) {
  return (
    <Link href={`/news/${article.slug}`}>
      <Card className="group h-full overflow-hidden border transition-all hover:-translate-y-1 hover:shadow-card-hover">
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden bg-muted">
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <span className="text-4xl">📰</span>
          </div>
          <Badge className="absolute left-3 top-3 bg-teal text-white">
            {article.category}
          </Badge>
        </div>

        <CardContent className="p-5">
          <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            <time dateTime={article.publishedAt}>
              {new Date(article.publishedAt).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </time>
            {article.author && (
              <>
                <span>·</span>
                <span>{article.author}</span>
              </>
            )}
          </div>

          <h3 className="font-heading text-lg font-semibold text-navy transition-colors group-hover:text-teal line-clamp-2">
            {article.title}
          </h3>

          <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
            {article.excerpt}
          </p>

          <div className="mt-4 flex items-center gap-1 text-sm font-medium text-teal">
            Read More
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
