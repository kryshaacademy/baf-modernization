import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";
import { NewsCard } from "@/components/news/NewsCard";
import { SocialShare } from "@/components/news/SocialShare";
import { mockNews } from "@/lib/mock-data";

interface NewsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = mockNews.find((n) => n.slug === slug);
  return {
    title: article?.title ?? "News Article",
    description: article?.excerpt ?? "Latest news from BAF.",
  };
}

export function generateStaticParams() {
  return mockNews.map((article) => ({ slug: article.slug }));
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = mockNews.find((n) => n.slug === slug);

  if (!article) notFound();

  const related = mockNews
    .filter((n) => n.id !== article.id && n.category === article.category)
    .slice(0, 2);

  return (
    <>
      <PageHeader
        title={article.title}
        breadcrumbs={[
          { label: "News", href: "/news" },
          { label: article.title },
        ]}
      />

      <article className="py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="bg-teal text-white">{article.category}</Badge>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              <time dateTime={article.publishedAt}>
                {new Date(article.publishedAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </time>
            </div>
            {article.author && (
              <span className="text-sm text-muted-foreground">
                by {article.author}
              </span>
            )}
          </div>

          {/* Featured image placeholder */}
          <div className="mt-8 aspect-video rounded-xl bg-muted flex items-center justify-center">
            <span className="text-6xl">📰</span>
          </div>

          {/* Content */}
          <div className="prose prose-slate mt-8 max-w-none">
            <p className="text-lg leading-relaxed text-foreground">
              {article.content}
            </p>
            <p className="text-muted-foreground">
              This is placeholder content for the full news article. In production, this
              will be rich content from the Sanity CMS with support for images, embeds,
              and bilingual content.
            </p>
          </div>

          {/* Actions */}
          <div className="mt-8">
            <SocialShare title={article.title} />
          </div>

          <Separator className="my-12" />

          {/* Back link */}
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-teal hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to News
          </Link>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t bg-muted/30 py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 font-heading text-2xl font-bold text-navy">
              Related News
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {related.map((r) => (
                <NewsCard key={r.id} article={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
