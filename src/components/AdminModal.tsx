import { useCallback, useEffect, useState } from 'react';
import {
  Check,
  KeyRound,
  LogOut,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type {
  AgencySettings,
  CarCategory,
  CarItem,
  FaqItem,
  FuelType,
  GalleryImageOption,
  Language,
  PrivateBookingRecord,
  RentalTermItem,
  TransmissionType,
} from '../types/rental';
import type { TranslationDictionary } from '../i18n/translations';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  language: Language;
  t: TranslationDictionary;
  onPublicDataUpdated: () => void;
}

type AdminTab = 'fleet' | 'contact' | 'terms' | 'faqs' | 'requests' | 'security';

interface AdminStatus {
  configured: boolean;
  mode: 'env' | 'claimed' | 'unclaimed';
}

const EMPTY_CAR_DRAFT: Omit<CarItem, 'id'> = {
  name: '',
  modelYear: '2026',
  category: 'economy',
  pricePerDay: 300,
  transmission: 'manual',
  fuel: 'diesel',
  seats: 5,
  airConditioned: true,
  images: ['/assets/aistudio/Gemini_Generated_Image_gj7ymwgj7ymwgj7y_438db545.jpg'],
  badge: { ar: '', fr: '', en: '' },
  description: { ar: '', fr: '', en: '' },
  available: true,
  featured: false,
};

export function AdminModal({
  open,
  onClose,
  language,
  t,
  onPublicDataUpdated,
}: AdminModalProps) {
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<AdminStatus | null>(null);
  const [authMode, setAuthMode] = useState<'loading' | 'claim' | 'login'>('loading');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmInput, setConfirmInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('fleet');
  const [cars, setCars] = useState<CarItem[]>([]);
  const [settings, setSettings] = useState<AgencySettings | null>(null);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [terms, setTerms] = useState<RentalTermItem[]>([]);
  const [bookings, setBookings] = useState<PrivateBookingRecord[]>([]);
  const [gallery, setGallery] = useState<GalleryImageOption[]>([]);

  const [editingCarId, setEditingCarId] = useState<string | null>(null);
  const [carDraft, setCarDraft] = useState<Omit<CarItem, 'id'>>(EMPTY_CAR_DRAFT);
  const [showCarForm, setShowCarForm] = useState(false);

  const [saveMessage, setSaveMessage] = useState('');
  const [saveError, setSaveError] = useState('');
  const [uploading, setUploading] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [newPasswordConfirm, setNewPasswordConfirm] = useState('');

  const flashSuccess = (msg: string) => {
    setSaveError('');
    setSaveMessage(msg);
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const fetchAdminStatus = useCallback(async () => {
    setAuthMode('loading');
    setAuthError('');
    try {
      const res = await fetch('/api/admin/status');
      const data = (await res.json()) as AdminStatus;
      setStatus(data);
      setAuthMode(data.configured ? 'login' : 'claim');
    } catch {
      setAuthMode('login');
    }
  }, []);

  const loadDashboard = useCallback(async (authToken: string) => {
    try {
      const res = await fetch('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        setToken(null);
        await fetchAdminStatus();
        return;
      }
      const data = await res.json();
      setCars(data.cars || []);
      setSettings(data.settings || null);
      setFaqs(data.faqs || []);
      setTerms(data.terms || []);
      setBookings(data.bookings || []);
      setGallery(data.gallery || []);
    } catch {
      setSaveError('Failed to load dashboard data.');
    }
  }, [fetchAdminStatus]);

  useEffect(() => {
    if (!open) return;
    if (!token) {
      fetchAdminStatus();
    } else {
      loadDashboard(token);
    }
  }, [open, token, fetchAdminStatus, loadDashboard]);

  if (!open) return null;

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passwordInput.trim().length < 6) {
      setAuthError('Password must be at least 6 characters.');
      return;
    }
    if (passwordInput !== confirmInput) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not claim owner password.');
        return;
      }
      setPasswordInput('');
      setConfirmInput('');
      setToken(data.token);
      setStatus({ configured: true, mode: 'claimed' });
      await loadDashboard(data.token);
    } catch {
      setAuthError('Network error.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Invalid password.');
        return;
      }
      setPasswordInput('');
      setToken(data.token);
      await loadDashboard(data.token);
    } catch {
      setAuthError('Network error.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    setPasswordInput('');
    fetchAdminStatus();
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onUrlReady: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file || !token) return;
    if (file.size > 5 * 1024 * 1024) {
      setSaveError('Image must be smaller than 5 MB.');
      return;
    }
    setUploading(true);
    setSaveError('');
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('File read failed'));
        reader.readAsDataURL(file);
      });
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          label: file.name.replace(/\.[^.]+$/, ''),
          dataUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setSaveError(data.error || 'Upload failed.');
        return;
      }
      if (Array.isArray(data.gallery)) {
        setGallery(data.gallery);
      }
      onUrlReady(data.url);
      flashSuccess('Photo uploaded');
    } catch {
      setSaveError('Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const openNewCarForm = () => {
    setEditingCarId(null);
    setCarDraft(structuredClone(EMPTY_CAR_DRAFT));
    setShowCarForm(true);
  };

  const openEditCarForm = (car: CarItem) => {
    setEditingCarId(car.id);
    setCarDraft({
      name: car.name,
      modelYear: car.modelYear,
      category: car.category,
      pricePerDay: car.pricePerDay,
      transmission: car.transmission,
      fuel: car.fuel,
      seats: car.seats,
      airConditioned: car.airConditioned,
      images: [...car.images],
      badge: car.badge ? { ...car.badge } : { ar: '', fr: '', en: '' },
      description: { ...car.description },
      available: car.available,
      featured: car.featured,
    });
    setShowCarForm(true);
  };

  const toggleDraftImage = (url: string) => {
    setCarDraft((prev) => {
      const exists = prev.images.includes(url);
      if (exists) {
        const remaining = prev.images.filter((i) => i !== url);
        return { ...prev, images: remaining.length > 0 ? remaining : [url] };
      }
      return { ...prev, images: [...prev.images, url].slice(0, 6) };
    });
  };

  const handleSaveCar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSaveError('');
    try {
      const endpoint = editingCarId
        ? `/api/admin/cars/${encodeURIComponent(editingCarId)}`
        : '/api/admin/cars';
      const method = editingCarId ? 'PUT' : 'POST';
      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(carDraft),
      });
      const data = await res.json();
      if (!res.ok) {
        setSaveError(data.error || 'Could not save vehicle.');
        return;
      }
      setCars(data.cars);
      setShowCarForm(false);
      onPublicDataUpdated();
      flashSuccess('Vehicle saved');
    } catch {
      setSaveError('Network error saving vehicle.');
    }
  };

  const handleQuickPriceUpdate = async (car: CarItem, newPrice: number) => {
    if (!token || !Number.isFinite(newPrice) || newPrice < 50) return;
    const res = await fetch(`/api/admin/cars/${encodeURIComponent(car.id)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ...car, pricePerDay: Math.round(newPrice) }),
    });
    if (res.ok) {
      const data = await res.json();
      setCars(data.cars);
      onPublicDataUpdated();
      flashSuccess('Price updated');
    }
  };

  const handleToggleAvailability = async (car: CarItem) => {
    if (!token) return;
    const res = await fetch(`/api/admin/cars/${encodeURIComponent(car.id)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ...car, available: !car.available }),
    });
    if (res.ok) {
      const data = await res.json();
      setCars(data.cars);
      onPublicDataUpdated();
      flashSuccess('Availability updated');
    }
  };

  const handleDeleteCar = async (carId: string) => {
    if (!token) return;
    const res = await fetch(`/api/admin/cars/${encodeURIComponent(carId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setCars(data.cars);
      onPublicDataUpdated();
      flashSuccess('Vehicle removed');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !settings) return;
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      const data = await res.json();
      setSettings(data.settings);
      onPublicDataUpdated();
      flashSuccess('Contact & branch info saved');
    } else {
      setSaveError('Failed to update settings.');
    }
  };

  const handleSaveTerms = async () => {
    if (!token || !settings) return;
    const res = await fetch('/api/admin/terms', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ terms, termsNote: settings.termsNote }),
    });
    if (res.ok) {
      const data = await res.json();
      setTerms(data.terms);
      onPublicDataUpdated();
      flashSuccess('Rental terms saved');
    } else {
      setSaveError('Failed to save rental terms.');
    }
  };

  const handleSaveFaqs = async () => {
    if (!token) return;
    const res = await fetch('/api/admin/faqs', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ faqs }),
    });
    if (res.ok) {
      const data = await res.json();
      setFaqs(data.faqs);
      onPublicDataUpdated();
      flashSuccess('FAQs saved');
    } else {
      setSaveError('Failed to save FAQs.');
    }
  };

  const handleBookingStatus = async (
    id: string,
    nextStatus: 'new' | 'confirmed' | 'archived'
  ) => {
    if (!token) return;
    const res = await fetch(`/api/admin/bookings/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      const data = await res.json();
      setBookings(data.bookings);
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/admin/bookings/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setBookings(data.bookings);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSaveError('');
    if (newPassword.trim().length < 6) {
      setSaveError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== newPasswordConfirm) {
      setSaveError('Passwords do not match.');
      return;
    }
    const res = await fetch('/api/admin/change-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ newPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setSaveError(data.error || 'Could not update password.');
      return;
    }
    setNewPassword('');
    setNewPasswordConfirm('');
    flashSuccess('Owner password updated');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.admin.portalTitle}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div className="w-full max-w-5xl bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Top Modal Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#0B121B] text-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <KeyRound className="w-4 h-4 text-cyan-400" />
            <h2 className="text-base sm:text-lg font-extrabold">
              {t.admin.portalTitle}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {token && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.admin.logout}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.admin.close}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auth Gate OR Authenticated Dashboard */}
        {!token ? (
          <div className="p-6 sm:p-10 max-w-md mx-auto w-full">
            {authMode === 'loading' && (
              <p className="text-center text-sm text-slate-500 py-8">...</p>
            )}

            {authMode === 'claim' && (
              <form onSubmit={handleClaim} className="space-y-4">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 mb-1.5">
                    {t.admin.claimTitle}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t.admin.claimSubtitle}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.admin.claimPasswordLabel}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.admin.claimConfirmLabel}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={confirmInput}
                    onChange={(e) => setConfirmInput(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-600"
                  />
                </div>

                {authError && (
                  <p className="text-sm text-rose-600 font-medium">{authError}</p>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  {t.admin.claimSubmit}
                </button>
              </form>
            )}

            {authMode === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 mb-1.5">
                    {t.admin.loginTitle}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {t.admin.loginSubtitle}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.admin.passwordLabel}
                  </label>
                  <input
                    type="password"
                    required
                    autoFocus
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-600"
                  />
                </div>

                {authError && (
                  <p className="text-sm text-rose-600 font-medium">{authError}</p>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-3 rounded-xl bg-slate-900 hover:bg-cyan-700 text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  {t.admin.loginSubmit}
                </button>
              </form>
            )}
          </div>
        ) : (
          <>
            {/* Dashboard Tabs */}
            <div className="px-5 sm:px-6 pt-3 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center gap-1.5 shrink-0">
              {(
                [
                  ['fleet', t.admin.tabs.fleet],
                  ['contact', t.admin.tabs.contact],
                  ['terms', t.admin.tabs.terms],
                  ['faqs', t.admin.tabs.faqs],
                  ['requests', `${t.admin.tabs.requests} (${bookings.length})`],
                  ['security', t.admin.tabs.security],
                ] as [AdminTab, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-t-lg border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === key
                      ? 'border-cyan-600 text-cyan-700 bg-white'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Feedback Banner */}
            {(saveMessage || saveError) && (
              <div
                className={`px-6 py-2.5 text-xs sm:text-sm font-semibold flex items-center gap-2 shrink-0 ${
                  saveError
                    ? 'bg-rose-50 text-rose-700 border-b border-rose-200'
                    : 'bg-emerald-50 text-emerald-800 border-b border-emerald-200'
                }`}
              >
                {!saveError && <Check className="w-4 h-4" />}
                <span>{saveError || saveMessage}</span>
              </div>
            )}

            {/* Scrollable Body */}
            <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
              {/* TAB 1: FLEET & PRICING */}
              {activeTab === 'fleet' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {t.admin.tabs.fleet}
                    </h3>
                    <button
                      type="button"
                      onClick={openNewCarForm}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs sm:text-sm font-bold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>
                        {language === 'ar'
                          ? 'إضافة سيارة جديدة'
                          : language === 'fr'
                            ? 'Ajouter un véhicule'
                            : 'Add New Vehicle'}
                      </span>
                    </button>
                  </div>

                  {showCarForm && (
                    <form
                      onSubmit={handleSaveCar}
                      className="border border-slate-300 rounded-2xl p-5 bg-slate-50 space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-900">
                          {editingCarId ? carDraft.name : 'New Vehicle'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setShowCarForm(false)}
                          className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                        >
                          {t.admin.close}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Model Name
                          </label>
                          <input
                            type="text"
                            required
                            value={carDraft.name}
                            onChange={(e) =>
                              setCarDraft((p) => ({ ...p, name: e.target.value }))
                            }
                            placeholder="Renault Clio 5"
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Year
                          </label>
                          <input
                            type="text"
                            required
                            value={carDraft.modelYear}
                            onChange={(e) =>
                              setCarDraft((p) => ({
                                ...p,
                                modelYear: e.target.value,
                              }))
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Daily Price (MAD)
                          </label>
                          <input
                            type="number"
                            min={50}
                            max={20000}
                            required
                            value={carDraft.pricePerDay}
                            onChange={(e) =>
                              setCarDraft((p) => ({
                                ...p,
                                pricePerDay: Number(e.target.value),
                              }))
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm tabular-nums"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Category
                          </label>
                          <select
                            value={carDraft.category}
                            onChange={(e) =>
                              setCarDraft((p) => ({
                                ...p,
                                category: e.target.value as CarCategory,
                              }))
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm"
                          >
                            <option value="economy">Economy</option>
                            <option value="suv">SUV / Family</option>
                            <option value="sedan">Sedan</option>
                            <option value="compact">Compact</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Transmission
                          </label>
                          <select
                            value={carDraft.transmission}
                            onChange={(e) =>
                              setCarDraft((p) => ({
                                ...p,
                                transmission: e.target.value as TransmissionType,
                              }))
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm"
                          >
                            <option value="manual">Manual</option>
                            <option value="automatic">Automatic</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Fuel
                          </label>
                          <select
                            value={carDraft.fuel}
                            onChange={(e) =>
                              setCarDraft((p) => ({
                                ...p,
                                fuel: e.target.value as FuelType,
                              }))
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm"
                          >
                            <option value="diesel">Diesel</option>
                            <option value="petrol">Petrol</option>
                            <option value="hybrid">Hybrid</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Seats
                          </label>
                          <input
                            type="number"
                            min={2}
                            max={12}
                            value={carDraft.seats}
                            onChange={(e) =>
                              setCarDraft((p) => ({
                                ...p,
                                seats: Number(e.target.value),
                              }))
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm"
                          />
                        </div>
                        <div className="flex items-end pb-2">
                          <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={carDraft.available}
                              onChange={(e) =>
                                setCarDraft((p) => ({
                                  ...p,
                                  available: e.target.checked,
                                }))
                              }
                            />
                            <span>Available</span>
                          </label>
                        </div>
                      </div>

                      {/* Descriptions AR/FR/EN */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Description (AR)
                          </label>
                          <input
                            type="text"
                            dir="rtl"
                            value={carDraft.description.ar}
                            onChange={(e) =>
                              setCarDraft((p) => ({
                                ...p,
                                description: { ...p.description, ar: e.target.value },
                              }))
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Description (FR)
                          </label>
                          <input
                            type="text"
                            value={carDraft.description.fr}
                            onChange={(e) =>
                              setCarDraft((p) => ({
                                ...p,
                                description: { ...p.description, fr: e.target.value },
                              }))
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Description (EN)
                          </label>
                          <input
                            type="text"
                            value={carDraft.description.en}
                            onChange={(e) =>
                              setCarDraft((p) => ({
                                ...p,
                                description: { ...p.description, en: e.target.value },
                              }))
                            }
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm"
                          />
                        </div>
                      </div>

                      {/* Photo Picker + Direct Upload */}
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-700">
                            Vehicle Photos (select from gallery or upload new)
                          </span>
                          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer hover:bg-slate-800">
                            <Upload className="w-3.5 h-3.5" />
                            <span>{uploading ? 'Uploading...' : 'Upload Photo'}</span>
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              className="hidden"
                              disabled={uploading}
                              onChange={(e) =>
                                handleImageUpload(e, (url) =>
                                  setCarDraft((p) => ({
                                    ...p,
                                    images: [url, ...p.images].slice(0, 6),
                                  }))
                                )
                              }
                            />
                          </label>
                        </div>

                        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2 max-h-44 overflow-y-auto p-1">
                          {gallery.map((img) => {
                            const selected = carDraft.images.includes(img.url);
                            return (
                              <button
                                key={img.url}
                                type="button"
                                title={img.label}
                                onClick={() => toggleDraftImage(img.url)}
                                className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 cursor-pointer ${
                                  selected
                                    ? 'border-cyan-600 ring-2 ring-cyan-500/30'
                                    : 'border-slate-200 opacity-75 hover:opacity-100'
                                }`}
                              >
                                <img
                                  src={img.url}
                                  alt={img.label}
                                  className="w-full h-full object-cover"
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowCarForm(false)}
                          className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold cursor-pointer"
                        >
                          Save Vehicle
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Existing Vehicles List */}
                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                    {cars.map((car) => (
                      <div
                        key={car.id}
                        className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white"
                      >
                        <div className="flex items-center gap-3.5">
                          <img
                            src={car.images[0]}
                            alt={car.name}
                            className="w-20 h-14 object-cover rounded-lg border border-slate-200 shrink-0"
                          />
                          <div>
                            <p className="font-bold text-slate-900">
                              {car.name}{' '}
                              <span className="text-xs text-slate-500 font-medium">
                                ({car.modelYear})
                              </span>
                            </p>
                            <p className="text-xs text-slate-500">
                              {car.category} · {car.transmission} · {car.fuel}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <div className="flex items-center gap-1">
                            <input
                              type="number"
                              min={50}
                              max={20000}
                              defaultValue={car.pricePerDay}
                              onBlur={(e) => {
                                const val = Number(e.target.value);
                                if (val !== car.pricePerDay) {
                                  handleQuickPriceUpdate(car, val);
                                }
                              }}
                              aria-label={`Price for ${car.name}`}
                              className="w-24 border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm font-bold tabular-nums"
                            />
                            <span className="text-xs font-semibold text-slate-500">
                              MAD
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleToggleAvailability(car)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                              car.available
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : 'bg-amber-50 text-amber-800 border border-amber-200'
                            }`}
                          >
                            {car.available ? t.fleet.available : t.fleet.unavailable}
                          </button>

                          <button
                            type="button"
                            onClick={() => openEditCarForm(car)}
                            className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteCar(car.id)}
                            aria-label={`Delete ${car.name}`}
                            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: CONTACT & BRANCHES */}
              {activeTab === 'contact' && settings && (
                <form onSubmit={handleSaveSettings} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Primary Phone
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={settings.phonePrimary}
                        onChange={(e) =>
                          setSettings({ ...settings, phonePrimary: e.target.value })
                        }
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Secondary Phone
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={settings.phoneSecondary}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            phoneSecondary: e.target.value,
                          })
                        }
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Primary WhatsApp Digits (e.g. 212600517150)
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={settings.whatsappPrimary}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            whatsappPrimary: e.target.value,
                          })
                        }
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Secondary WhatsApp Digits
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={settings.whatsappSecondary}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            whatsappSecondary: e.target.value,
                          })
                        }
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        dir="ltr"
                        value={settings.email}
                        onChange={(e) =>
                          setSettings({ ...settings, email: e.target.value })
                        }
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Website
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={settings.website}
                        onChange={(e) =>
                          setSettings({ ...settings, website: e.target.value })
                        }
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Instagram Handle
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={settings.instagramHandle}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            instagramHandle: e.target.value,
                          })
                        }
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Instagram URL
                      </label>
                      <input
                        type="url"
                        dir="ltr"
                        value={settings.instagramUrl}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            instagramUrl: e.target.value,
                          })
                        }
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  {/* Fixed Hero Interface Image (Owner-only customization) */}
                  <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          {language === 'ar'
                            ? 'صورة الواجهة الرئيسية (ثابتة للزبناء)'
                            : language === 'fr'
                              ? 'Image principale de la vitrine (fixe pour les clients)'
                              : 'Main Hero Interface Image (Fixed for visitors)'}
                        </h4>
                        <p className="text-xs text-slate-500">
                          {language === 'ar'
                            ? 'تظهر هذه الصورة ثابتة في أعلى الموقع ولا تتبدل إلا من خلال لوحة الإدارة.'
                            : language === 'fr'
                              ? 'Cette image reste fixe en haut du site et ne peut être modifiée que par le gérant.'
                              : 'Displayed fixed at the top of the page; only the owner can update it here.'}
                        </p>
                      </div>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer hover:bg-slate-800">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{uploading ? 'Uploading...' : 'Upload New Image'}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          disabled={uploading}
                          onChange={(e) =>
                            handleImageUpload(e, (url) =>
                              setSettings({ ...settings, promoBannerUrl: url })
                            )
                          }
                        />
                      </label>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 items-start">
                      <div className="w-full sm:w-44 aspect-square rounded-xl overflow-hidden border border-slate-300 bg-[#050C22] shrink-0">
                        <img
                          src={settings.promoBannerUrl}
                          alt="Hero Interface Preview"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex-1 grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-40 overflow-y-auto p-1 w-full">
                        {gallery.map((img) => {
                          const selected = settings.promoBannerUrl === img.url;
                          return (
                            <button
                              key={`hero-pick-${img.url}`}
                              type="button"
                              title={img.label}
                              onClick={() =>
                                setSettings({ ...settings, promoBannerUrl: img.url })
                              }
                              className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 cursor-pointer ${
                                selected
                                  ? 'border-cyan-600 ring-2 ring-cyan-500/30'
                                  : 'border-slate-200 opacity-75 hover:opacity-100'
                              }`}
                            >
                              <img
                                src={img.url}
                                alt={img.label}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Branch Editors */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {settings.branches.map((branch, idx) => (
                      <div
                        key={branch.id}
                        className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-3"
                      >
                        <h4 className="font-bold text-slate-900">
                          {branch.city[language]}
                        </h4>
                        {(['ar', 'fr', 'en'] as Language[]).map((langCode) => (
                          <div key={langCode}>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">
                              Address ({langCode.toUpperCase()})
                            </label>
                            <input
                              type="text"
                              dir={langCode === 'ar' ? 'rtl' : 'ltr'}
                              value={branch.address[langCode]}
                              onChange={(e) => {
                                const nextBranches = [...settings.branches];
                                nextBranches[idx] = {
                                  ...branch,
                                  address: {
                                    ...branch.address,
                                    [langCode]: e.target.value,
                                  },
                                };
                                setSettings({ ...settings, branches: nextBranches });
                              }}
                              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-sm"
                            />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold cursor-pointer"
                    >
                      Save Contact & Branches
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 3: RENTAL TERMS */}
              {activeTab === 'terms' && settings && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-extrabold text-slate-900">
                      {t.admin.tabs.terms}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setTerms((prev) => [
                          ...prev,
                          {
                            id: `term-${Date.now()}`,
                            title: { ar: 'شرط جديد', fr: 'Nouvelle condition', en: 'New Term' },
                            description: { ar: '', fr: '', en: '' },
                          },
                        ])
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Term</span>
                    </button>
                  </div>

                  {terms.map((term, idx) => (
                    <div
                      key={term.id}
                      className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-500">
                          #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setTerms((prev) => prev.filter((item) => item.id !== term.id))
                          }
                          className="text-rose-600 hover:text-rose-800 text-xs font-bold cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {(['ar', 'fr', 'en'] as Language[]).map((langCode) => (
                          <div key={langCode} className="space-y-2">
                            <input
                              type="text"
                              dir={langCode === 'ar' ? 'rtl' : 'ltr'}
                              placeholder={`Title (${langCode.toUpperCase()})`}
                              value={term.title[langCode]}
                              onChange={(e) => {
                                const next = [...terms];
                                next[idx] = {
                                  ...term,
                                  title: { ...term.title, [langCode]: e.target.value },
                                };
                                setTerms(next);
                              }}
                              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-sm font-semibold"
                            />
                            <textarea
                              rows={2}
                              dir={langCode === 'ar' ? 'rtl' : 'ltr'}
                              placeholder={`Details (${langCode.toUpperCase()})`}
                              value={term.description[langCode]}
                              onChange={(e) => {
                                const next = [...terms];
                                next[idx] = {
                                  ...term,
                                  description: {
                                    ...term.description,
                                    [langCode]: e.target.value,
                                  },
                                };
                                setTerms(next);
                              }}
                              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-2">
                    <label className="block text-xs font-bold text-slate-700">
                      Agency Terms Footer Note (AR / FR / EN)
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {(['ar', 'fr', 'en'] as Language[]).map((langCode) => (
                        <textarea
                          key={langCode}
                          rows={2}
                          dir={langCode === 'ar' ? 'rtl' : 'ltr'}
                          value={settings.termsNote[langCode]}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              termsNote: {
                                ...settings.termsNote,
                                [langCode]: e.target.value,
                              },
                            })
                          }
                          className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleSaveTerms}
                      className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold cursor-pointer"
                    >
                      Save Rental Terms
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 4: FAQS */}
              {activeTab === 'faqs' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-extrabold text-slate-900">
                      {t.admin.tabs.faqs}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setFaqs((prev) => [
                          ...prev,
                          {
                            id: `faq-${Date.now()}`,
                            question: { ar: 'سؤال جديد', fr: 'Nouvelle question', en: 'New Question' },
                            answer: { ar: '', fr: '', en: '' },
                          },
                        ])
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add FAQ</span>
                    </button>
                  </div>

                  {faqs.map((faq, idx) => (
                    <div
                      key={faq.id}
                      className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-500">
                          FAQ #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setFaqs((prev) => prev.filter((item) => item.id !== faq.id))
                          }
                          className="text-rose-600 hover:text-rose-800 text-xs font-bold cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {(['ar', 'fr', 'en'] as Language[]).map((langCode) => (
                          <div key={langCode} className="space-y-2">
                            <input
                              type="text"
                              dir={langCode === 'ar' ? 'rtl' : 'ltr'}
                              placeholder={`Question (${langCode.toUpperCase()})`}
                              value={faq.question[langCode]}
                              onChange={(e) => {
                                const next = [...faqs];
                                next[idx] = {
                                  ...faq,
                                  question: {
                                    ...faq.question,
                                    [langCode]: e.target.value,
                                  },
                                };
                                setFaqs(next);
                              }}
                              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-sm font-semibold"
                            />
                            <textarea
                              rows={2}
                              dir={langCode === 'ar' ? 'rtl' : 'ltr'}
                              placeholder={`Answer (${langCode.toUpperCase()})`}
                              value={faq.answer[langCode]}
                              onChange={(e) => {
                                const next = [...faqs];
                                next[idx] = {
                                  ...faq,
                                  answer: {
                                    ...faq.answer,
                                    [langCode]: e.target.value,
                                  },
                                };
                                setFaqs(next);
                              }}
                              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleSaveFaqs}
                      className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold cursor-pointer"
                    >
                      Save FAQs
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 5: PRIVATE CUSTOMER REQUESTS */}
              {activeTab === 'requests' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-500">
                    Private owner-only log of booking inquiries. Never displayed on the public website.
                  </p>
                  {bookings.length === 0 ? (
                    <div className="border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
                      No booking inquiries yet.
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                      {bookings.map((b) => (
                        <div
                          key={b.id}
                          className="p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <p className="font-bold text-slate-900">
                              {b.customerName}{' '}
                              <span
                                dir="ltr"
                                className="text-cyan-700 font-semibold ms-2 tabular-nums"
                              >
                                {b.customerPhone}
                              </span>
                            </p>
                            <p className="text-xs text-slate-600">
                              <span className="font-mono font-bold">
                                {b.referenceCode}
                              </span>{' '}
                              · {b.carName} ({b.carModelYear}) · {b.branchLabel}
                            </p>
                            <p className="text-xs text-slate-500 tabular-nums">
                              {b.pickupDate} → {b.returnDate} ({b.days}d ·{' '}
                              {b.estimatedTotal} MAD)
                            </p>
                            {b.notes && (
                              <p className="text-xs text-slate-600 italic">
                                {b.notes}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <select
                              value={b.status}
                              onChange={(e) =>
                                handleBookingStatus(
                                  b.id,
                                  e.target.value as 'new' | 'confirmed' | 'archived'
                                )
                              }
                              className="border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-semibold"
                            >
                              <option value="new">New</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="archived">Archived</option>
                            </select>

                            <button
                              type="button"
                              onClick={() => handleDeleteBooking(b.id)}
                              aria-label="Delete inquiry"
                              className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 6: SECURITY */}
              {activeTab === 'security' && (
                <div className="max-w-md space-y-4">
                  {status?.mode === 'env' ? (
                    <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700">
                      Admin passcode is managed securely via your server environment secret (<code>ADMIN_PASSCODE</code>).
                    </div>
                  ) : (
                    <form onSubmit={handleChangePassword} className="space-y-4">
                      <h3 className="font-extrabold text-slate-900">
                        Update Owner Password
                      </h3>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          New Password (min 6 characters)
                        </label>
                        <input
                          type="password"
                          minLength={6}
                          required
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Confirm New Password
                        </label>
                        <input
                          type="password"
                          minLength={6}
                          required
                          value={newPasswordConfirm}
                          onChange={(e) => setNewPasswordConfirm(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-cyan-700 text-white text-sm font-bold cursor-pointer"
                      >
                        Update Password
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
