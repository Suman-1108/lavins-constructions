import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { getProjectBySlugSafe, resolveMediaUrl } from '@/lib/api';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { ProjectModelViewer } from '@/components/ProjectModelViewer';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { project } = await getProjectBySlugSafe(slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { project, related } = await getProjectBySlugSafe(slug);

  if (!project) notFound();

  return (
    <div className="pt-20 bg-white">
      {/* Full-Width Cinematic Hero Image */}
      <section className="relative h-[420px] sm:h-[560px] w-full bg-[#171717] overflow-hidden">
        <img
          src={resolveMediaUrl(project.heroImage)}
          alt={project.title}
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14 text-white">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5E5E5] hover:text-white mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#AC1A2D]" />
            Back to Projects
          </Link>
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="bg-[#AC1A2D] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]">
              {project.status}
            </span>
            <span className="bg-white/15 backdrop-blur-sm px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[#E5E5E5]">
              <MapPin className="h-3.5 w-3.5 text-[#AC1A2D]" />
              {project.location}
            </span>
          </div>
          <h1 className="display-section text-white max-w-4xl">{project.title}</h1>
        </div>
      </section>

      {/* Project Overview & Specifications */}
      <section className="py-16 lg:py-24 border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AC1A2D]">
              Project Overview
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171717]">
              {project.buildingType}
            </h2>
            <p className="text-base leading-relaxed text-[#686868]">{project.summary}</p>
            <p className="text-sm sm:text-base leading-relaxed text-[#686868]">
              {project.overview}
            </p>

            {project.constructionProgress && (
              <div className="pt-4 border-t border-[#E5E5E5] space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-[0.14em] text-[#171717]">
                    Stage: {project.constructionProgress.stage}
                  </span>
                  <span className="font-bold text-[#AC1A2D]">
                    {project.constructionProgress.percentage}%
                  </span>
                </div>
                <div className="h-1.5 w-full bg-[#E5E5E5]">
                  <div
                    className="h-full bg-[#AC1A2D]"
                    style={{ width: `${project.constructionProgress.percentage}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-7 sm:p-8 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171717] pb-3 border-b border-[#E5E5E5]">
                Project Specifications
              </h3>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4 py-1.5 border-b border-[#E5E5E5]">
                  <dt className="text-[#686868]">Location</dt>
                  <dd className="font-semibold text-[#171717]">{project.location}</dd>
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-[#E5E5E5]">
                  <dt className="text-[#686868]">Built-up Area</dt>
                  <dd className="font-semibold text-[#171717]">{project.builtUpArea}</dd>
                </div>
                {project.plotArea && (
                  <div className="flex justify-between gap-4 py-1.5 border-b border-[#E5E5E5]">
                    <dt className="text-[#686868]">Plot Area</dt>
                    <dd className="font-semibold text-[#171717]">{project.plotArea}</dd>
                  </div>
                )}
                {project.floors && (
                  <div className="flex justify-between gap-4 py-1.5 border-b border-[#E5E5E5]">
                    <dt className="text-[#686868]">Levels</dt>
                    <dd className="font-semibold text-[#171717]">{project.floors}</dd>
                  </div>
                )}
                {project.specifications?.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between gap-4 py-1.5 border-b border-[#E5E5E5]"
                  >
                    <dt className="text-[#686868]">{spec.label}</dt>
                    <dd className="font-semibold text-[#171717] text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="pt-4">
                <Link
                  href={`/get-a-quote?location=${encodeURIComponent(project.location)}`}
                  className="flex w-full items-center justify-center gap-2 bg-[#AC1A2D] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#750F20] transition-colors"
                >
                  Enquire About Similar Build
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery, Floor Plans, Before/After & 3D Viewer */}
      <section className="py-16 lg:py-24 bg-[#F8F8F8] border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16">
          {project.galleryImages?.length > 0 && (
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-bold text-[#171717]">Image Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.galleryImages.map((img, i) => (
                  <img
                    key={i}
                    src={resolveMediaUrl(img)}
                    alt={`${project.title} view ${i + 1}`}
                    className="w-full h-80 object-cover border border-[#E5E5E5]"
                  />
                ))}
              </div>
            </div>
          )}

          {project.floorPlans && project.floorPlans.length > 0 && (
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-bold text-[#171717]">Floor Plans</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.floorPlans.map((fp, i) => (
                  <img
                    key={i}
                    src={resolveMediaUrl(fp)}
                    alt={`${project.title} floor plan ${i + 1}`}
                    className="w-full h-96 object-contain bg-white border border-[#E5E5E5] p-4"
                  />
                ))}
              </div>
            </div>
          )}

          {project.beforeAfter?.beforeImage && project.beforeAfter?.afterImage && (
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-bold text-[#171717]">
                Before & After Comparison
              </h2>
              <BeforeAfterSlider
                beforeImage={resolveMediaUrl(project.beforeAfter.beforeImage)}
                afterImage={resolveMediaUrl(project.beforeAfter.afterImage)}
              />
            </div>
          )}

          {project.glbModelUrl && <ProjectModelViewer modelUrl={project.glbModelUrl} />}
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-8">
            <h2 className="font-heading text-2xl font-bold text-[#171717]">
              Related Projects & Concepts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group border border-[#E5E5E5] bg-white overflow-hidden hover:border-[#171717] transition-colors"
                >
                  <img
                    src={resolveMediaUrl(item.heroImage)}
                    alt={item.title}
                    className="h-56 w-full object-cover"
                  />
                  <div className="p-5 space-y-1.5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#AC1A2D]">
                      {item.location} • {item.status}
                    </span>
                    <h3 className="font-heading font-bold text-[#171717] group-hover:text-[#AC1A2D]">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
