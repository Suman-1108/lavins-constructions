'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Check,
  Download,
  LogOut,
  Plus,
  Shield,
  Trash2,
  Upload,
} from 'lucide-react';
import { API_BASE_URL, fetchJson, resolveMediaUrl } from '@/lib/api';
import type {
  Enquiry,
  EnquiryStatus,
  GalleryItem,
  InteriorDesign,
  Model3D,
  Project,
  Service,
  SiteSettings,
} from '@/types';

type TabKey =
  | 'overview'
  | 'enquiries'
  | 'projects'
  | 'services'
  | 'interiors'
  | 'gallery'
  | 'models'
  | 'settings';

const ENQUIRY_STATUSES: EnquiryStatus[] = [
  'New',
  'Contacted',
  'Follow-up',
  'Site Visit Scheduled',
  'Quotation Sent',
  'Converted',
  'Closed',
];

export function AdminDashboardClient() {
  const [admin, setAdmin] = useState<{ name: string; email: string; role: string } | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard Data
  const [tab, setTab] = useState<TabKey>('overview');
  const [overview, setOverview] = useState<{
    counts: Record<string, number>;
    recentEnquiries: Enquiry[];
  } | null>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [enquiryFilter, setEnquiryFilter] = useState('All');
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [interiors, setInteriors] = useState<InteriorDesign[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [models, setModels] = useState<Model3D[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [toast, setToast] = useState('');

  // Project Modal / Form State
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projTitle, setProjTitle] = useState('');
  const [projSlug, setProjSlug] = useState('');
  const [projCategory, setProjCategory] = useState<Project['category']>('Residential');
  const [projBhk, setProjBhk] = useState<Project['bhk']>('3 BHK');
  const [projLocation, setProjLocation] = useState<Project['location']>('Tirunelveli');
  const [projStatus, setProjStatus] = useState<Project['status']>('Ongoing');
  const [projBuildingType, setProjBuildingType] = useState('Independent Residence');
  const [projBuiltUpArea, setProjBuiltUpArea] = useState('2,200 Sq. Ft.');
  const [projSummary, setProjSummary] = useState('');
  const [projHeroImage, setProjHeroImage] = useState('/images/service-residential.png');
  const [projGallery, setProjGallery] = useState<string[]>([]);
  const [projVideos, setProjVideos] = useState<string[]>([]);
  const [projGlbUrl, setProjGlbUrl] = useState('');
  const [projFeatured, setProjFeatured] = useState(false);

  // Gallery Quick Form
  const [galTitle, setGalTitle] = useState('');
  const [galCat, setGalCat] = useState<GalleryItem['category']>('Exterior');
  const [galLoc, setGalLoc] = useState<GalleryItem['location']>('Tirunelveli');
  const [galImg, setGalImg] = useState('/images/project-villa-concept.png');

  // 3D Model Quick Form
  const [modName, setModName] = useState('');
  const [modSlug, setModSlug] = useState('');
  const [modCat, setModCat] = useState<Model3D['category']>('Project Model');
  const [modUrl, setModUrl] = useState('');

  // Interior Quick Form
  const [intTitle, setIntTitle] = useState('');
  const [intSlug, setIntSlug] = useState('');
  const [intCat, setIntCat] = useState<InteriorDesign['category']>('Living Room');
  const [intDesc, setIntDesc] = useState('');
  const [intImg, setIntImg] = useState('/images/service-interiors.png');

  // Service Quick Form
  const [svcNum, setSvcNum] = useState('09');
  const [svcTitle, setSvcTitle] = useState('');
  const [svcSlug, setSvcSlug] = useState('');
  const [svcDesc, setSvcDesc] = useState('');
  const [svcImg, setSvcImg] = useState('/images/service-planning.png');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const loadAllData = useCallback(async () => {
    try {
      const [ov, enq, proj, svc, intr, gal, mod, set] = await Promise.all([
        fetchJson<{ counts: Record<string, number>; recentEnquiries: Enquiry[] }>('/dashboard/overview'),
        fetchJson<{ enquiries: Enquiry[] }>('/enquiries'),
        fetchJson<{ projects: Project[] }>('/projects'),
        fetchJson<{ services: Service[] }>('/services/admin/all'),
        fetchJson<{ interiors: InteriorDesign[] }>('/interiors'),
        fetchJson<{ items: GalleryItem[] }>('/gallery'),
        fetchJson<{ models: Model3D[] }>('/models/admin/all'),
        fetchJson<{ settings: SiteSettings }>('/settings'),
      ]);
      setOverview(ov);
      setEnquiries(enq.enquiries);
      setProjects(proj.projects);
      setServices(svc.services);
      setInteriors(intr.interiors);
      setGallery(gal.items);
      setModels(mod.models);
      setSettings(set.settings);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchJson<{ admin: { name: string; email: string; role: string } }>(
          '/auth/me'
        );
        setAdmin(res.admin);
        await loadAllData();
      } catch {
        setAdmin(null);
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [loadAllData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetchJson<{ admin: { name: string; email: string; role: string } }>(
        '/auth/login',
        {
          method: 'POST',
          body: JSON.stringify({ email: loginEmail, password: loginPassword }),
        }
      );
      setAdmin(res.admin);
      await loadAllData();
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetchJson('/auth/logout', { method: 'POST' });
    setAdmin(null);
  };

  const handleUploadFiles = async (files: FileList | null, folder: string) => {
    if (!files || !files.length) return [];
    const fd = new FormData();
    fd.append('folder', folder);
    Array.from(files).forEach((f) => fd.append('files', f));
    const res = await fetchJson<{ files: { url: string; originalName: string }[] }>('/upload', {
      method: 'POST',
      body: fd,
    });
    return res.files.map((f) => f.url);
  };

  const resetProjectForm = () => {
    setEditingProjectId(null);
    setProjTitle('');
    setProjSlug('');
    setProjCategory('Residential');
    setProjBhk('3 BHK');
    setProjLocation('Tirunelveli');
    setProjStatus('Ongoing');
    setProjBuildingType('Independent Residence');
    setProjBuiltUpArea('2,200 Sq. Ft.');
    setProjSummary('');
    setProjHeroImage('/images/service-residential.png');
    setProjGallery([]);
    setProjVideos([]);
    setProjGlbUrl('');
    setProjFeatured(false);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug =
      projSlug.trim() ||
      projTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const payload = {
      title: projTitle,
      slug,
      category: projCategory,
      bhk: projBhk,
      location: projLocation,
      status: projStatus,
      isConceptDesign: projStatus === 'Concept Design',
      buildingType: projBuildingType,
      builtUpArea: projBuiltUpArea,
      summary: projSummary || `${projBuildingType} located in ${projLocation}.`,
      overview: projSummary || `${projBuildingType} executed by LAVINS Constructions & Interiors.`,
      heroImage: projHeroImage,
      galleryImages: projGallery.length ? projGallery : [projHeroImage],
      videos: projVideos,
      glbModelUrl: projGlbUrl,
      featured: projFeatured,
    };

    if (editingProjectId) {
      await fetchJson(`/projects/${editingProjectId}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      notify('Project updated successfully');
    } else {
      await fetchJson('/projects', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      notify('Project created successfully');
    }
    resetProjectForm();
    await loadAllData();
  };

  const handleDeleteProject = async (id?: string) => {
    if (!id || !window.confirm('Are you sure you want to delete this project?')) return;
    await fetchJson(`/projects/${id}`, { method: 'DELETE' });
    notify('Project deleted');
    await loadAllData();
  };

  const handleToggleFeatured = async (proj: Project) => {
    if (!proj._id) return;
    await fetchJson(`/projects/${proj._id}`, {
      method: 'PUT',
      body: JSON.stringify({ featured: !proj.featured }),
    });
    await loadAllData();
  };

  const handleUpdateProjectStatus = async (id: string, status: Project['status']) => {
    await fetchJson(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status, isConceptDesign: status === 'Concept Design' }),
    });
    notify('Project status updated');
    await loadAllData();
  };

  const handleEnquiryStatus = async (id: string, status: EnquiryStatus) => {
    await fetchJson(`/enquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    notify('Enquiry status updated');
    await loadAllData();
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!window.confirm('Delete this enquiry record?')) return;
    await fetchJson(`/enquiries/${id}`, { method: 'DELETE' });
    notify('Enquiry deleted');
    await loadAllData();
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    await fetchJson('/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
    notify('Settings saved and published');
    await loadAllData();
  };

  if (checkingAuth) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center bg-[#F8F8F8]">
        <p className="text-xs uppercase tracking-[0.2em] text-[#686868]">
          Verifying Admin Session...
        </p>
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="pt-28 pb-20 min-h-screen flex items-center justify-center bg-[#F8F8F8] px-5">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-white border border-[#E5E5E5] p-8 sm:p-10 space-y-6"
        >
          <div className="space-y-2 border-b border-[#E5E5E5] pb-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#AC1A2D]">
              <Shield className="h-4 w-4" />
              <span>Secure Admin Portal</span>
            </div>
            <h1 className="font-heading text-2xl font-bold text-[#171717]">
              LAVINS Dashboard Sign In
            </h1>
            <p className="text-xs text-[#686868]">
              Protected with HTTP-only session cookies and server-side access control.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="admin@lavinsconstructions.local"
              className="w-full border border-[#D9D9D9] px-4 py-3 text-sm focus:border-[#AC1A2D] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
              Password
            </label>
            <input
              type="password"
              required
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              className="w-full border border-[#D9D9D9] px-4 py-3 text-sm focus:border-[#AC1A2D] focus:outline-none"
            />
          </div>

          {loginError && (
            <div className="border border-[#AC1A2D] bg-[#AC1A2D]/5 px-4 py-2.5 text-xs text-[#AC1A2D]">
              {loginError}
            </div>
          )}

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full bg-[#AC1A2D] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#750F20] transition-colors"
          >
            {loggingIn ? 'Authenticating...' : 'Sign In to Dashboard'}
          </button>
        </form>
      </div>
    );
  }

  const filteredEnquiries =
    enquiryFilter === 'All'
      ? enquiries
      : enquiries.filter((e) => e.status === enquiryFilter);

  return (
    <div className="pt-20 min-h-screen bg-[#F8F8F8]">
      {/* Admin Header */}
      <div className="bg-[#171717] text-white border-b border-[#2A2A2A]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#AC1A2D]">
              LAVINS Administration
            </span>
            <h1 className="font-heading text-2xl font-bold">
              Welcome, {admin.name}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {toast && (
              <span className="inline-flex items-center gap-1.5 bg-[#AC1A2D] px-3.5 py-1.5 text-xs font-semibold">
                <Check className="h-3.5 w-3.5" />
                {toast}
              </span>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 border border-white/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] hover:border-[#AC1A2D]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex overflow-x-auto gap-1">
          {(
            [
              ['overview', 'Overview'],
              ['enquiries', 'Enquiries'],
              ['projects', 'Projects'],
              ['services', 'Services'],
              ['interiors', 'Interiors'],
              ['gallery', 'Gallery'],
              ['models', '3D Models'],
              ['settings', 'Stats & SEO'],
            ] as [TabKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] border-b-2 whitespace-nowrap transition-colors ${
                tab === key
                  ? 'border-[#AC1A2D] text-white bg-white/5'
                  : 'border-transparent text-[#B8B8B8] hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-10 space-y-8">
        {/* OVERVIEW TAB */}
        {tab === 'overview' && overview && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {[
                { label: 'Total Enquiries', value: overview.counts.totalEnquiries },
                { label: 'New Enquiries', value: overview.counts.newEnquiries },
                { label: 'Portfolio & Concepts', value: overview.counts.totalProjects },
                { label: '3D Models Active', value: overview.counts.totalModels },
              ].map((card) => (
                <div key={card.label} className="bg-white border border-[#E5E5E5] p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#686868]">
                    {card.label}
                  </span>
                  <span className="block text-4xl font-bold text-[#171717] mt-2">
                    {card.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#E5E5E5] p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-lg font-bold">Recent Enquiries</h2>
                <button
                  type="button"
                  onClick={() => setTab('enquiries')}
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-[#AC1A2D]"
                >
                  Manage All
                </button>
              </div>
              {overview.recentEnquiries.length === 0 ? (
                <p className="text-sm text-[#686868]">No enquiries received yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="border-b border-[#E5E5E5] text-xs uppercase text-[#686868]">
                      <tr>
                        <th className="py-2 pr-4">ID</th>
                        <th className="py-2 pr-4">Client</th>
                        <th className="py-2 pr-4">Location</th>
                        <th className="py-2 pr-4">Service</th>
                        <th className="py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E5E5]">
                      {overview.recentEnquiries.map((e) => (
                        <tr key={e._id}>
                          <td className="py-3 pr-4 font-semibold text-[#AC1A2D]">{e.enquiryId}</td>
                          <td className="py-3 pr-4">{e.personalInfo.fullName}</td>
                          <td className="py-3 pr-4">{e.projectInfo?.location || '—'}</td>
                          <td className="py-3 pr-4">{e.projectInfo?.serviceRequired || e.type}</td>
                          <td className="py-3 font-medium">{e.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {tab === 'enquiries' && (
          <div className="bg-white border border-[#E5E5E5] p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {['All', ...ENQUIRY_STATUSES].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setEnquiryFilter(st)}
                    className={`px-3 py-1.5 text-xs font-semibold border ${
                      enquiryFilter === st
                        ? 'bg-[#AC1A2D] border-[#AC1A2D] text-white'
                        : 'bg-white border-[#D9D9D9]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <a
                href={`${API_BASE_URL}/enquiries/export/csv`}
                className="inline-flex items-center gap-2 bg-[#171717] text-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                <Download className="h-3.5 w-3.5" />
                Export CSV
              </a>
            </div>

            {filteredEnquiries.length === 0 ? (
              <p className="text-sm text-[#686868] py-8">No enquiries in this status.</p>
            ) : (
              <div className="space-y-4">
                {filteredEnquiries.map((e) => (
                  <div key={e._id} className="border border-[#E5E5E5] p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-[#AC1A2D] mr-3">{e.enquiryId}</span>
                        <span className="font-bold text-[#171717]">{e.personalInfo.fullName}</span>
                        <span className="text-xs text-[#686868] ml-3">
                          {e.personalInfo.mobile} • {e.personalInfo.email}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={e.status}
                          onChange={(ev) =>
                            handleEnquiryStatus(e._id, ev.target.value as EnquiryStatus)
                          }
                          className="border border-[#D9D9D9] px-3 py-1.5 text-xs font-semibold"
                        >
                          {ENQUIRY_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteEnquiry(e._id)}
                          className="p-2 text-[#AC1A2D] hover:bg-[#F8F8F8]"
                          aria-label="Delete enquiry"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="text-xs text-[#686868] flex flex-wrap gap-4">
                      {e.projectInfo?.location && <span>Location: {e.projectInfo.location}</span>}
                      {e.projectInfo?.serviceRequired && (
                        <span>Service: {e.projectInfo.serviceRequired}</span>
                      )}
                      {e.budgetTimeline?.budgetInr && (
                        <span>Budget: {e.budgetTimeline.budgetInr}</span>
                      )}
                      {e.documents && e.documents.length > 0 && (
                        <span>Attachments: {e.documents.length}</span>
                      )}
                    </div>
                    {(e.message || e.budgetTimeline?.additionalRequirements) && (
                      <p className="text-xs bg-[#F8F8F8] p-3 border-l-2 border-[#AC1A2D]">
                        {e.message || e.budgetTimeline?.additionalRequirements}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PROJECTS TAB */}
        {tab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveProject}
              className="lg:col-span-5 bg-white border border-[#E5E5E5] p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
                <h2 className="font-heading text-lg font-bold">
                  {editingProjectId ? 'Edit Project' : 'Add Project'}
                </h2>
                {editingProjectId && (
                  <button
                    type="button"
                    onClick={resetProjectForm}
                    className="text-xs text-[#AC1A2D] underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <input
                type="text"
                required
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder="Project Title"
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              />
              <input
                type="text"
                value={projSlug}
                onChange={(e) => setProjSlug(e.target.value)}
                placeholder="URL Slug (auto-generated if blank)"
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={projCategory}
                  onChange={(e) => setProjCategory(e.target.value as Project['category'])}
                  className="border border-[#D9D9D9] px-3 py-2.5 text-sm"
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Villas">Villas</option>
                  <option value="Duplex Houses">Duplex Houses</option>
                  <option value="Interior Designs">Interior Designs</option>
                </select>
                <select
                  value={projBhk}
                  onChange={(e) => setProjBhk(e.target.value as Project['bhk'])}
                  className="border border-[#D9D9D9] px-3 py-2.5 text-sm"
                >
                  <option value="2 BHK">2 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="4 BHK">4 BHK</option>
                  <option value="5 BHK">5 BHK</option>
                  <option value="N/A">N/A</option>
                </select>
                <select
                  value={projLocation}
                  onChange={(e) => setProjLocation(e.target.value as Project['location'])}
                  className="border border-[#D9D9D9] px-3 py-2.5 text-sm"
                >
                  <option value="Tirunelveli">Tirunelveli</option>
                  <option value="Thoothukudi">Thoothukudi</option>
                  <option value="Nagercoil">Nagercoil</option>
                </select>
                <select
                  value={projStatus}
                  onChange={(e) => setProjStatus(e.target.value as Project['status'])}
                  className="border border-[#D9D9D9] px-3 py-2.5 text-sm"
                >
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                  <option value="Concept Design">Concept Design</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={projBuildingType}
                  onChange={(e) => setProjBuildingType(e.target.value)}
                  placeholder="Building Type"
                  className="border border-[#D9D9D9] px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  value={projBuiltUpArea}
                  onChange={(e) => setProjBuiltUpArea(e.target.value)}
                  placeholder="Built-up Area"
                  className="border border-[#D9D9D9] px-3 py-2.5 text-sm"
                />
              </div>
              <textarea
                rows={3}
                value={projSummary}
                onChange={(e) => setProjSummary(e.target.value)}
                placeholder="Project summary & architectural overview"
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              />

              {/* Multi-image / Video / GLB Uploaders */}
              <div className="space-y-2 text-xs">
                <label className="block font-semibold">Upload Images (Hero + Gallery)</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={async (e) => {
                    const urls = await handleUploadFiles(e.target.files, 'lavins/projects');
                    if (urls.length) {
                      setProjHeroImage(urls[0]);
                      setProjGallery((prev) => [...prev, ...urls]);
                      notify(`Uploaded ${urls.length} image(s)`);
                    }
                  }}
                  className="block w-full text-xs"
                />
              </div>

              <div className="space-y-2 text-xs">
                <label className="block font-semibold">Upload Video / GLB 3D Model</label>
                <input
                  type="file"
                  accept=".mp4,.webm,.glb,.gltf"
                  onChange={async (e) => {
                    const urls = await handleUploadFiles(e.target.files, 'lavins/models');
                    if (urls[0]) {
                      if (urls[0].endsWith('.mp4') || urls[0].endsWith('.webm')) {
                        setProjVideos((prev) => [...prev, urls[0]]);
                      } else {
                        setProjGlbUrl(urls[0]);
                      }
                      notify('Media uploaded');
                    }
                  }}
                  className="block w-full text-xs"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-medium">
                <input
                  type="checkbox"
                  checked={projFeatured}
                  onChange={(e) => setProjFeatured(e.target.checked)}
                  className="accent-[#AC1A2D]"
                />
                Feature on Homepage
              </label>

              <button
                type="submit"
                className="w-full bg-[#AC1A2D] text-white py-3 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                {editingProjectId ? 'Update Project' : 'Create Project'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {projects.map((proj) => (
                <div
                  key={proj._id || proj.slug}
                  className="bg-white border border-[#E5E5E5] p-5 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={resolveMediaUrl(proj.heroImage)}
                      alt={proj.title}
                      className="h-16 w-24 object-cover border border-[#E5E5E5]"
                    />
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#AC1A2D]">
                        {proj.category} • {proj.location}
                      </span>
                      <h3 className="font-bold text-sm text-[#171717]">{proj.title}</h3>
                      <p className="text-xs text-[#686868]">{proj.builtUpArea}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {proj._id && (
                      <select
                        value={proj.status}
                        onChange={(e) =>
                          handleUpdateProjectStatus(proj._id!, e.target.value as Project['status'])
                        }
                        className="border border-[#D9D9D9] px-2.5 py-1 text-xs"
                      >
                        <option value="Ongoing">Ongoing</option>
                        <option value="Completed">Completed</option>
                        <option value="Concept Design">Concept Design</option>
                      </select>
                    )}
                    <button
                      type="button"
                      onClick={() => handleToggleFeatured(proj)}
                      className={`px-2.5 py-1 text-xs border ${
                        proj.featured ? 'bg-[#171717] text-white border-[#171717]' : 'border-[#D9D9D9]'
                      }`}
                    >
                      {proj.featured ? 'Featured' : 'Feature'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProjectId(proj._id || null);
                        setProjTitle(proj.title);
                        setProjSlug(proj.slug);
                        setProjCategory(proj.category);
                        setProjBhk(proj.bhk);
                        setProjLocation(proj.location);
                        setProjStatus(proj.status);
                        setProjBuildingType(proj.buildingType);
                        setProjBuiltUpArea(proj.builtUpArea);
                        setProjSummary(proj.summary);
                        setProjHeroImage(proj.heroImage);
                        setProjGallery(proj.galleryImages || []);
                        setProjGlbUrl(proj.glbModelUrl || '');
                        setProjFeatured(proj.featured);
                      }}
                      className="px-2.5 py-1 text-xs border border-[#D9D9D9] hover:border-[#171717]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(proj._id)}
                      className="p-1.5 text-[#AC1A2D]"
                      aria-label="Delete project"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {tab === 'services' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const slug =
                  svcSlug.trim() ||
                  svcTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                await fetchJson('/services', {
                  method: 'POST',
                  body: JSON.stringify({
                    number: svcNum,
                    title: svcTitle,
                    slug,
                    shortDescription: svcDesc,
                    introduction: svcDesc,
                    heroImage: svcImg,
                    order: services.length + 1,
                  }),
                });
                setSvcTitle('');
                setSvcSlug('');
                setSvcDesc('');
                notify('Service added');
                await loadAllData();
              }}
              className="lg:col-span-4 bg-white border border-[#E5E5E5] p-6 space-y-4"
            >
              <h2 className="font-heading text-lg font-bold">Add Service</h2>
              <input
                type="text"
                required
                value={svcNum}
                onChange={(e) => setSvcNum(e.target.value)}
                placeholder="Number (e.g. 09)"
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={svcTitle}
                onChange={(e) => setSvcTitle(e.target.value)}
                placeholder="Service Title"
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                required
                value={svcDesc}
                onChange={(e) => setSvcDesc(e.target.value)}
                placeholder="Short description"
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full bg-[#AC1A2D] text-white py-3 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                <Plus className="inline h-3.5 w-3.5 mr-1" />
                Save Service
              </button>
            </form>

            <div className="lg:col-span-8 space-y-3">
              {services.map((s) => (
                <div
                  key={s._id || s.slug}
                  className="bg-white border border-[#E5E5E5] p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-xs font-bold text-[#AC1A2D] mr-2">{s.number}</span>
                    <span className="font-bold text-sm">{s.title}</span>
                    <p className="text-xs text-[#686868] mt-1">{s.shortDescription}</p>
                  </div>
                  {s._id && (
                    <button
                      type="button"
                      onClick={async () => {
                        if (!window.confirm('Delete this service?')) return;
                        await fetchJson(`/services/${s._id}`, { method: 'DELETE' });
                        notify('Service deleted');
                        await loadAllData();
                      }}
                      className="p-2 text-[#AC1A2D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INTERIORS TAB */}
        {tab === 'interiors' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const slug =
                  intSlug.trim() ||
                  intTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                await fetchJson('/interiors', {
                  method: 'POST',
                  body: JSON.stringify({
                    title: intTitle,
                    slug,
                    category: intCat,
                    description: intDesc,
                    afterImage: intImg,
                    beforeImage: '/images/interior-shell-before.png',
                  }),
                });
                setIntTitle('');
                setIntSlug('');
                setIntDesc('');
                notify('Interior design added');
                await loadAllData();
              }}
              className="lg:col-span-4 bg-white border border-[#E5E5E5] p-6 space-y-4"
            >
              <h2 className="font-heading text-lg font-bold">Add Interior Concept</h2>
              <input
                type="text"
                required
                value={intTitle}
                onChange={(e) => setIntTitle(e.target.value)}
                placeholder="Interior Title"
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              />
              <select
                value={intCat}
                onChange={(e) => setIntCat(e.target.value as InteriorDesign['category'])}
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              >
                {[
                  'Living Room',
                  'Bedroom',
                  'Modular Kitchen',
                  'Dining Room',
                  'TV Unit',
                  'Wardrobe',
                  'False Ceiling',
                  'Bathroom',
                  'Office Interiors',
                ].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <textarea
                rows={3}
                required
                value={intDesc}
                onChange={(e) => setIntDesc(e.target.value)}
                placeholder="Design description"
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              />
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const urls = await handleUploadFiles(e.target.files, 'lavins/interiors');
                  if (urls[0]) setIntImg(urls[0]);
                }}
                className="text-xs w-full"
              />
              <button
                type="submit"
                className="w-full bg-[#AC1A2D] text-white py-3 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Save Interior Design
              </button>
            </form>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {interiors.map((item) => (
                <div key={item._id || item.slug} className="bg-white border border-[#E5E5E5] p-4 flex justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-semibold uppercase text-[#AC1A2D]">
                      {item.category}
                    </span>
                    <h3 className="font-bold text-sm">{item.title}</h3>
                    <p className="text-xs text-[#686868] mt-1 line-clamp-2">{item.description}</p>
                  </div>
                  {item._id && (
                    <button
                      type="button"
                      onClick={async () => {
                        if (!window.confirm('Delete interior item?')) return;
                        await fetchJson(`/interiors/${item._id}`, { method: 'DELETE' });
                        await loadAllData();
                      }}
                      className="text-[#AC1A2D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GALLERY TAB */}
        {tab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await fetchJson('/gallery', {
                  method: 'POST',
                  body: JSON.stringify({
                    title: galTitle,
                    category: galCat,
                    location: galLoc,
                    imageUrl: galImg,
                  }),
                });
                setGalTitle('');
                notify('Gallery item added');
                await loadAllData();
              }}
              className="lg:col-span-4 bg-white border border-[#E5E5E5] p-6 space-y-4"
            >
              <h2 className="font-heading text-lg font-bold">Add Gallery Media</h2>
              <input
                type="text"
                required
                value={galTitle}
                onChange={(e) => setGalTitle(e.target.value)}
                placeholder="Caption / Title"
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              />
              <select
                value={galCat}
                onChange={(e) => setGalCat(e.target.value as GalleryItem['category'])}
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              >
                <option value="Exterior">Exterior</option>
                <option value="Interiors">Interiors</option>
                <option value="Construction">Construction</option>
                <option value="3D Concepts">3D Concepts</option>
                <option value="Surveying">Surveying</option>
              </select>
              <select
                value={galLoc}
                onChange={(e) => setGalLoc(e.target.value as GalleryItem['location'])}
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              >
                <option value="Tirunelveli">Tirunelveli</option>
                <option value="Thoothukudi">Thoothukudi</option>
                <option value="Nagercoil">Nagercoil</option>
              </select>
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const urls = await handleUploadFiles(e.target.files, 'lavins/gallery');
                  if (urls[0]) setGalImg(urls[0]);
                }}
                className="text-xs w-full"
              />
              <button
                type="submit"
                className="w-full bg-[#AC1A2D] text-white py-3 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Add to Gallery
              </button>
            </form>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {gallery.map((g, idx) => (
                <div key={g._id || idx} className="bg-white border border-[#E5E5E5] p-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={resolveMediaUrl(g.imageUrl)}
                      alt={g.title}
                      className="h-14 w-20 object-cover"
                    />
                    <div>
                      <span className="text-[10px] font-semibold text-[#AC1A2D]">{g.category}</span>
                      <p className="text-xs font-bold">{g.title}</p>
                    </div>
                  </div>
                  {g._id && (
                    <button
                      type="button"
                      onClick={async () => {
                        if (!window.confirm('Delete gallery item?')) return;
                        await fetchJson(`/gallery/${g._id}`, { method: 'DELETE' });
                        await loadAllData();
                      }}
                      className="text-[#AC1A2D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3D MODELS TAB */}
        {tab === 'models' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const slug =
                  modSlug.trim() ||
                  modName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                await fetchJson('/models', {
                  method: 'POST',
                  body: JSON.stringify({
                    name: modName,
                    slug,
                    category: modCat,
                    sourceType: modUrl.startsWith('procedural:') ? 'procedural' : 'glb',
                    modelUrl: modUrl || 'procedural:hero-villa',
                  }),
                });
                setModName('');
                setModSlug('');
                setModUrl('');
                notify('3D model registered');
                await loadAllData();
              }}
              className="lg:col-span-4 bg-white border border-[#E5E5E5] p-6 space-y-4"
            >
              <h2 className="font-heading text-lg font-bold">Register GLB / 3D Model</h2>
              <input
                type="text"
                required
                value={modName}
                onChange={(e) => setModName(e.target.value)}
                placeholder="Model Name"
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              />
              <select
                value={modCat}
                onChange={(e) => setModCat(e.target.value as Model3D['category'])}
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              >
                <option value="Hero Villa">Hero Villa</option>
                <option value="Construction Sequence">Construction Sequence</option>
                <option value="Interior Room">Interior Room</option>
                <option value="Project Model">Project Model</option>
              </select>
              <div className="space-y-2 text-xs">
                <label className="block font-semibold">
                  <Upload className="inline h-3.5 w-3.5 mr-1 text-[#AC1A2D]" />
                  Upload Draco-Compressed .GLB
                </label>
                <input
                  type="file"
                  accept=".glb,.gltf"
                  onChange={async (e) => {
                    const urls = await handleUploadFiles(e.target.files, 'lavins/glb');
                    if (urls[0]) {
                      setModUrl(urls[0]);
                      notify('GLB uploaded');
                    }
                  }}
                  className="text-xs w-full"
                />
              </div>
              <input
                type="text"
                value={modUrl}
                onChange={(e) => setModUrl(e.target.value)}
                placeholder="Model URL (or procedural:hero-villa)"
                className="w-full border border-[#D9D9D9] px-3 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full bg-[#AC1A2D] text-white py-3 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Save 3D Model
              </button>
            </form>

            <div className="lg:col-span-8 space-y-3">
              {models.map((m) => (
                <div key={m._id || m.slug} className="bg-white border border-[#E5E5E5] p-4 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-semibold uppercase text-[#AC1A2D]">
                      {m.category} • {m.sourceType}
                    </span>
                    <h3 className="font-bold text-sm">{m.name}</h3>
                    <p className="text-xs text-[#686868] truncate max-w-md">{m.modelUrl}</p>
                  </div>
                  {m._id && (
                    <button
                      type="button"
                      onClick={async () => {
                        if (!window.confirm('Delete 3D model entry?')) return;
                        await fetchJson(`/models/${m._id}`, { method: 'DELETE' });
                        await loadAllData();
                      }}
                      className="text-[#AC1A2D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS / STATS / CONTACT / SOCIAL / SEO TAB */}
        {tab === 'settings' && settings && (
          <form onSubmit={handleSaveSettings} className="bg-white border border-[#E5E5E5] p-8 space-y-8">
            <div>
              <h2 className="font-heading text-xl font-bold mb-4">Company Statistics</h2>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                {[
                  ['establishedYear', 'Established Year'],
                  ['yearsExperience', 'Years Experience'],
                  ['housesCompleted', 'Houses Completed'],
                  ['projectsCompleted', 'Projects Completed'],
                  ['ongoingProjects', 'Ongoing Projects'],
                ].map(([field, label]) => (
                  <div key={field}>
                    <label className="block text-xs font-semibold mb-1.5">{label}</label>
                    <input
                      type="number"
                      value={settings.stats[field as keyof SiteSettings['stats']]}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          stats: {
                            ...settings.stats,
                            [field]: Number(e.target.value),
                          },
                        })
                      }
                      className="w-full border border-[#D9D9D9] px-3 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5E5E5]">
              <h2 className="font-heading text-xl font-bold mb-4">Contact & Social Media</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={settings.contact.email}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        contact: { ...settings.contact, email: e.target.value },
                      })
                    }
                    className="w-full border border-[#D9D9D9] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Official Phone Number (enables Call button)
                  </label>
                  <input
                    type="text"
                    value={settings.contact.phone}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        contact: { ...settings.contact, phone: e.target.value },
                      })
                    }
                    className="w-full border border-[#D9D9D9] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    WhatsApp Number (enables WhatsApp button)
                  </label>
                  <input
                    type="text"
                    value={settings.contact.whatsapp}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        contact: { ...settings.contact, whatsapp: e.target.value },
                      })
                    }
                    className="w-full border border-[#D9D9D9] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Business Hours</label>
                  <input
                    type="text"
                    value={settings.contact.businessHours}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        contact: { ...settings.contact, businessHours: e.target.value },
                      })
                    }
                    placeholder="e.g., Mon–Sat: 9:30 AM – 6:30 PM"
                    className="w-full border border-[#D9D9D9] px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1.5">Office Address</label>
                  <input
                    type="text"
                    value={settings.contact.address}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        contact: { ...settings.contact, address: e.target.value },
                      })
                    }
                    className="w-full border border-[#D9D9D9] px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1.5">
                    Google Maps Embed URL
                  </label>
                  <input
                    type="url"
                    value={settings.contact.googleMapsEmbedUrl}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        contact: { ...settings.contact, googleMapsEmbedUrl: e.target.value },
                      })
                    }
                    className="w-full border border-[#D9D9D9] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Instagram URL</label>
                  <input
                    type="url"
                    value={settings.social.instagram}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        social: { ...settings.social, instagram: e.target.value },
                      })
                    }
                    className="w-full border border-[#D9D9D9] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Facebook URL</label>
                  <input
                    type="url"
                    value={settings.social.facebook}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        social: { ...settings.social, facebook: e.target.value },
                      })
                    }
                    className="w-full border border-[#D9D9D9] px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5E5E5]">
              <h2 className="font-heading text-xl font-bold mb-4">SEO Metadata</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Default Page Title</label>
                  <input
                    type="text"
                    value={settings.seo.defaultTitle}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        seo: { ...settings.seo, defaultTitle: e.target.value },
                      })
                    }
                    className="w-full border border-[#D9D9D9] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Default Meta Description</label>
                  <textarea
                    rows={3}
                    value={settings.seo.defaultDescription}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        seo: { ...settings.seo, defaultDescription: e.target.value },
                      })
                    }
                    className="w-full border border-[#D9D9D9] px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="bg-[#AC1A2D] text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#750F20]"
            >
              Save All Settings
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
