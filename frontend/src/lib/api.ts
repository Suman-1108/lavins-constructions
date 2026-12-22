import type {
  GalleryItem,
  InteriorDesign,
  Model3D,
  Project,
  Service,
  SiteSettings,
} from '@/types';
import {
  FALLBACK_GALLERY,
  FALLBACK_INTERIORS,
  FALLBACK_MODELS,
  FALLBACK_PROJECTS,
  FALLBACK_SERVICES,
  FALLBACK_SETTINGS,
} from './fallbackData';

export function getApiBaseUrl(): string {
  if (typeof window === 'undefined') {
    // Runtime server-side (SSR / Server Components): use Vercel Services binding when injected
    if (process.env.BACKEND_INTERNAL_URL) {
      return new URL('/api', process.env.BACKEND_INTERNAL_URL).toString().replace(/\/$/, '');
    }
    if (process.env.NEXT_PUBLIC_API_URL?.startsWith('http')) {
      return process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, '');
    }
    return 'http://127.0.0.1:5000/api';
  }

  // Client-side browser: default to relative '/api' on same-origin Vercel Services deployments
  return (process.env.NEXT_PUBLIC_API_URL || '/api').replace(/\/$/, '');
}

export function getApiUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (typeof window === 'undefined' && process.env.BACKEND_INTERNAL_URL) {
    return new URL(`/api${cleanPath}`, process.env.BACKEND_INTERNAL_URL).toString();
  }
  return `${getApiBaseUrl()}${cleanPath}`;
}

export function resolveMediaUrl(url?: string): string {
  if (!url) return '';
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('/images/') ||
    url.startsWith('/logo/') ||
    url.startsWith('/lanvins-frames-webp/') ||
    url.startsWith('procedural:')
  ) {
    return url;
  }
  if (url.startsWith('/uploads/')) {
    const base = getApiBaseUrl();
    if (base.startsWith('http')) {
      const origin = base.replace(/\/api\/?$/, '');
      return `${origin}${url}`;
    }
    // Same-origin Vercel Services rewrite (/uploads/* -> backend)
    return url;
  }
  return url;
}

async function fetchJson<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(getApiUrl(path), {
    ...options,
    credentials: 'include',
    headers: {
      ...(options?.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(options?.headers || {}),
    },
  });
  if (!res.ok) {
    let errMsg = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.error) errMsg = data.error;
    } catch {
      // ignore json parse error
    }
    throw new Error(errMsg);
  }
  return res.json() as Promise<T>;
}

export async function getSettingsSafe(): Promise<SiteSettings> {
  try {
    const data = await fetchJson<{ settings: SiteSettings }>('/settings', {
      cache: 'no-store',
    });
    return data.settings;
  } catch {
    return FALLBACK_SETTINGS;
  }
}

export async function getServicesSafe(): Promise<Service[]> {
  try {
    const data = await fetchJson<{ services: Service[] }>('/services', {
      cache: 'no-store',
    });
    return data.services?.length ? data.services : FALLBACK_SERVICES;
  } catch {
    return FALLBACK_SERVICES;
  }
}

export async function getServiceBySlugSafe(
  slug: string
): Promise<{ service: Service | null; relatedProjects: Project[] }> {
  try {
    return await fetchJson<{ service: Service; relatedProjects: Project[] }>(
      `/services/${slug}`,
      { cache: 'no-store' }
    );
  } catch {
    const service = FALLBACK_SERVICES.find((s) => s.slug === slug) || null;
    const relatedProjects = service?.relatedProjectSlugs?.length
      ? FALLBACK_PROJECTS.filter((p) => service.relatedProjectSlugs?.includes(p.slug))
      : FALLBACK_PROJECTS.slice(0, 2);
    return { service, relatedProjects };
  }
}

export async function getProjectsSafe(query?: Record<string, string>): Promise<Project[]> {
  try {
    const params = new URLSearchParams(query || {});
    const qs = params.toString() ? `?${params.toString()}` : '';
    const data = await fetchJson<{ projects: Project[] }>(`/projects${qs}`, {
      cache: 'no-store',
    });
    return data.projects?.length ? data.projects : FALLBACK_PROJECTS;
  } catch {
    return FALLBACK_PROJECTS;
  }
}

export async function getProjectBySlugSafe(
  slug: string
): Promise<{ project: Project | null; related: Project[] }> {
  try {
    return await fetchJson<{ project: Project; related: Project[] }>(
      `/projects/${slug}`,
      { cache: 'no-store' }
    );
  } catch {
    const project = FALLBACK_PROJECTS.find((p) => p.slug === slug) || null;
    const related = FALLBACK_PROJECTS.filter((p) => p.slug !== slug).slice(0, 3);
    return { project, related };
  }
}

export async function getInteriorsSafe(): Promise<InteriorDesign[]> {
  try {
    const data = await fetchJson<{ interiors: InteriorDesign[] }>('/interiors', {
      cache: 'no-store',
    });
    return data.interiors?.length ? data.interiors : FALLBACK_INTERIORS;
  } catch {
    return FALLBACK_INTERIORS;
  }
}

export async function getGallerySafe(): Promise<GalleryItem[]> {
  try {
    const data = await fetchJson<{ items: GalleryItem[] }>('/gallery', {
      cache: 'no-store',
    });
    return data.items?.length ? data.items : FALLBACK_GALLERY;
  } catch {
    return FALLBACK_GALLERY;
  }
}

export async function getModelsSafe(): Promise<Model3D[]> {
  try {
    const data = await fetchJson<{ models: Model3D[] }>('/models', {
      cache: 'no-store',
    });
    return data.models?.length ? data.models : FALLBACK_MODELS;
  } catch {
    return FALLBACK_MODELS;
  }
}

export async function submitEnquiry(formData: FormData) {
  return fetchJson<{
    success: boolean;
    enquiryId: string;
    message: string;
  }>('/enquiries', {
    method: 'POST',
    body: formData,
  });
}

export { fetchJson };
