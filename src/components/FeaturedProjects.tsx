"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { getProjects } from "@/app/actions";
import { useEffect, useState } from "react";

const mockProjects = [
  {
    id: "midtown-commercial-refinance",
    title: "Midtown Tower Refinance",
    category: "Commercial Real Estate",
    location: "New York, NY",
    dealSize: "$24M",
    media: [
      {
        url: "/sliders/vitaly-gariev-g-kAqqIRM78-unsplash.jpg",
      },
    ],
  },
  {
    id: "healthcare-platform-acquisition",
    title: "Premier Healthcare Acquisition",
    category: "Business Capital",
    location: "Nashville, TN",
    dealSize: "$15M",
    media: [
      {
        url: "/sliders/vitaly-gariev-y7xUr3aDLX.jpg",
      },
    ],
  },
  {
    id: "luxury-resort-development",
    title: "Coastal Luxury Resort Development",
    category: "Commercial Real Estate",
    location: "Santa Barbara, CA",
    dealSize: "$42M",
    media: [
      {
        url: "/sliders/vitaly-gariev-y7xUr3aDLX.jpg",
      },
    ],
  },
  {
    id: "bridge-to-stabilization-multifamily",
    title: "Garden City Multifamily Bridge",
    category: "Private Lending",
    location: "Phoenix, AZ",
    dealSize: "$9M",
    media: [
      {
        url: "/gallery/christina-wocintechchat-com-m-bPVM4nOy0Rg.jpg",
      },
    ],
  },
];

export default function FeaturedProjects() {
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    getProjects().then((data) => {
      if (data && data.length > 0) setProjects(data);
    });
  }, []);

  const display = projects.length > 0 ? projects.slice(0, 4) : mockProjects;

  return (
    <section
      className="py-28 lg:py-40 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 60% 50% at 50% 100%, #1B4332 0%, #0F2D1F 50%, #081A10 100%)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/3 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, #2D6A4F 0%, transparent 70%)",
            opacity: 0.12,
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, #C9A227 0%, transparent 70%)",
            opacity: 0.03,
          }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 lg:mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div
                className="w-12 h-[2px]"
                style={{
                  background:
                    "linear-gradient(90deg, #C9A227 0%, #D4B44A 100%)",
                }}
              />
              <span className="text-[#C9A227] text-xs font-semibold tracking-[0.25em] uppercase">
                Deal Portfolio
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-heading font-bold text-white leading-[1.15]"
            >
              Featured Transactions
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#C9A227] uppercase tracking-[0.25em] transition-colors pb-1 border-b border-transparent hover:border-[#C9A227]"
            >
              View All Deals
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {display.map((project, index) => {
            const imageUrl = Array.isArray(project.media)
              ? project.media[0]?.url
              : project.media || project.coverImage;

            const isFeature = index === 0;
            const colSpan =
              index === 0 || index === 3
                ? "md:col-span-7"
                : "md:col-span-5";
            const height =
              index === 0
                ? "h-[540px]"
                : "h-[300px]";

            return (
              <Link
                href={`/projects/${project.id}`}
                key={project.id || index}
                className={colSpan}
              >
                <DealCard
                  project={project}
                  imageUrl={imageUrl}
                  height={height}
                  index={index}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function DealCard({
  project,
  imageUrl,
  height,
  index,
}: {
  project: any;
  imageUrl: string;
  height: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className={`group relative ${height} overflow-hidden bg-[#081A10]/60 cursor-pointer w-full`}
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,26,16,0.15) 0%, rgba(8,26,16,0) 35%, rgba(8,26,16,0.65) 65%, rgba(8,26,16,0.95) 100%)",
        }}
      />

      <div className="absolute bottom-0 left-0 right-0 p-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[#C9A227] text-[11px] font-semibold uppercase tracking-[0.25em]">
            {project.category}
          </span>
          {project.dealSize && (
            <>
              <span className="w-1 h-1 rounded-full bg-white/25" />
              <span className="text-white text-sm font-semibold font-heading">
                {project.dealSize}
              </span>
            </>
          )}
        </div>

        <h3 className="text-white font-heading font-bold text-xl lg:text-2xl leading-snug mb-2">
          {project.title}
        </h3>

        {project.location && (
          <div className="flex items-center gap-1.5 text-white text-sm font-medium">
            <MapPin size={12} strokeWidth={1.5} />
            {project.location}
          </div>
        )}
      </div>

      <div className="absolute top-6 right-6 w-10 h-10 bg-[#C9A227] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
        <ArrowUpRight size={18} className="text-[#1B4332]" strokeWidth={2.5} />
      </div>
    </motion.div>
  );
}
