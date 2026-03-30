export function SkipLinks() {
  return (
    <div className="sr-only focus-within:not-sr-only focus-within:fixed focus-within:top-0 focus-within:left-0 focus-within:z-[100] focus-within:flex focus-within:gap-2 focus-within:bg-white focus-within:p-2 focus-within:shadow-lg">
      <a
        href="#main-content"
        className="rounded-md bg-teal px-4 py-2 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to main content
      </a>
      <a
        href="#site-nav"
        className="rounded-md bg-navy px-4 py-2 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to navigation
      </a>
      <a
        href="#site-footer"
        className="rounded-md bg-navy px-4 py-2 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to footer
      </a>
    </div>
  );
}
