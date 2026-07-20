import Link from "next/link";
import { breadcrumbSchema, JsonLd } from "@/lib/seo";

const PAGE_IMAGES: Record<string, string> = {
  about:
    "/sliders/vitaly-gariev-y7xUr3aDLX.jpg",
  services:
    "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
  projects:
    "/gallery/christina-wocintechchat-com-m-bPVM4nOy0Rg.jpg",
  blog:
    "/gallery/krakenimages-376KN_ISplE.jpg",
  contact:
    "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
  privacy:
    "/gallery/sebastian-herrmann-O2o1hzDA7iE.jpg",
  terms:
    "/gallery/sebastian-herrmann-O2o1hzDA7iE.jpg",
  gallery:
    "/sliders/vitaly-gariev-y7xUr3aDLX.jpg",
  default:
    "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
};

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  page?: string;
  image?: string;
  breadcrumbs?: Crumb[];
}

export default function PageHero({
  title,
  subtitle,
  page = "default",
  image,
  breadcrumbs,
}: PageHeroProps) {
  const bg = image ?? PAGE_IMAGES[page] ?? PAGE_IMAGES.default;

  const crumbs: Crumb[] = breadcrumbs ?? [
    { label: "Home", href: "/" },
    { label: title },
  ];

  return (
    <section
      className="relative flex items-end w-full overflow-hidden"
      style={{ minHeight: "clamp(320px, 42vw, 500px)" }}
    >
      <JsonLd
        data={breadcrumbSchema(
          crumbs
            .filter((c) => c.href || c.label === title)
            .map((c) => ({
              name: c.label,
              url: c.href ?? "#",
            }))
        )}
      />
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#081A10]/90 via-[#0F2D1F]/65 to-[#1B4332]/40" />
      <div className="absolute inset-0 bg-noise opacity-20" />

      {/* Gold bottom border accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#C9A227] to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-10 container mx-auto pb-16 pt-24 px-4 sm:px-6">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2.5 mb-6 flex-wrap">
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-2.5">
              {i > 0 && (
                <span className="text-[#C9A227]/50 text-sm shrink-0 select-none">
                  &rsaquo;
                </span>
              )}
              {c.href ? (
                <Link
                  href={c.href}
                  className="text-sm text-white hover:text-[#C9A227] uppercase tracking-[0.12em] font-medium transition-colors whitespace-nowrap"
                >
                  {c.label}
                </Link>
              ) : (
                <span className="text-sm text-[#C9A227] uppercase tracking-[0.12em] font-medium truncate max-w-[200px] sm:max-w-none">
                  {c.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        {/* Gold rule */}
        <div className="w-14 h-[2px] bg-[#C9A227] mb-6" />

        {/* Title */}
        <h1
          className="font-heading font-extrabold text-white leading-[1.05] mb-5 break-words"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
        >
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-lg text-white max-w-xl leading-relaxed break-words">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
