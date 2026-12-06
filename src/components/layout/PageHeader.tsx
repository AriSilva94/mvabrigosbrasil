import type { JSX } from "react";
import Link from "next/link";
import clsx from "clsx";

import JsonLd from "@/components/seo/JsonLd";
import AppImage from "@/components/ui/AppImage";
import { Heading } from "@/components/ui/typography";
import { getSiteUrl } from "@/lib/site-url";

type Breadcrumb = {
  label: string;
  href?: string;
  allowActiveLink?: boolean;
};

type PageHeaderProps = {
  title: string;
  breadcrumbs?: Breadcrumb[];
  backgroundImage?: string;
  className?: string;
  id?: string;
  maxTitleLength?: number;
};

const DEFAULT_BG = "/assets/img/bg_intro.jpg";
const DEFAULT_MAX_TITLE_LENGTH = 80;

export default function PageHeader({
  title,
  breadcrumbs = [],
  backgroundImage = DEFAULT_BG,
  className,
  id,
  maxTitleLength = DEFAULT_MAX_TITLE_LENGTH,
}: PageHeaderProps): JSX.Element {
  const isTruncated = title.length > maxTitleLength;
  const displayTitle = isTruncated
    ? `${title.slice(0, maxTitleLength).trimEnd()}…`
    : title;

  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      ...(crumb.href && { item: `${siteUrl}${crumb.href}` }),
    })),
  };

  return (
    <section
      id={id}
      className={clsx(
        "relative isolate overflow-hidden bg-brand-primary text-white h-40",
        className
      )}
      aria-labelledby="page-header-title"
    >
      {breadcrumbs.length > 1 && <JsonLd data={breadcrumbJsonLd} />}
      <AppImage
        src={backgroundImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="container mx-auto px-6 py-12">
        <div className="mx-auto max-w-4xl text-center">
          <Heading
            as="h1"
            id="page-header-title"
            className="font-30 uppercase tracking-[0.06em] text-white"
            title={isTruncated ? title : undefined}
          >
            {displayTitle}
          </Heading>

          {breadcrumbs.length > 0 && (
            <nav className="mt-3" aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-white md:text-base">
                {breadcrumbs.map((crumb, index) => {
                  const isLast = index === breadcrumbs.length - 1;
                  const shouldLink =
                    Boolean(crumb.href) &&
                    (!isLast || crumb.allowActiveLink === true);

                  const content = shouldLink ? (
                    <Link
                      href={crumb.href as string}
                      className="transition text-white hover:text-brand-accent"
                      aria-current={isLast ? "page" : undefined}
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current={isLast ? "page" : undefined}>
                      {crumb.label}
                    </span>
                  );

                  return (
                    <li
                      key={`${crumb.label}-${index}`}
                      className="flex items-center gap-2"
                    >
                      {content}
                      {!isLast && (
                        <span aria-hidden className="opacity-80">
                          ›
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
