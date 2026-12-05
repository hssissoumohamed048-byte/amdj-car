import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import {
  DEFAULT_CARS,
  DEFAULT_FAQS,
  DEFAULT_SETTINGS,
  DEFAULT_TERMS,
  REAL_GALLERY_IMAGES,
} from './src/data/defaultData.ts';
import type {
  AgencySettings,
  BookingConfirmation,
  CarItem,
  FaqItem,
  GalleryImageOption,
  Language,
  LocalizedText,
  PrivateBookingRecord,
  RentalTermItem,
} from './src/types/rental.ts';

interface AdminAuthState {
  passHash: string | null;
  claimedAt: string | null;
}

const CURRENT_SCHEMA_VERSION = 4;

interface StoreSchema {
  schemaVersion: number;
  cars: CarItem[];
  settings: AgencySettings;
  faqs: FaqItem[];
  terms: RentalTermItem[];
  bookings: PrivateBookingRecord[];
  customImages: GalleryImageOption[];
  adminAuth: AdminAuthState;
}

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'amdj-store.json');
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const UPLOADS_DIR = path.resolve(PUBLIC_DIR, 'uploads');

const SESSION_SECRET =
  process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

function ensureDirectories() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

function createInitialStore(): StoreSchema {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    cars: structuredClone(DEFAULT_CARS),
    settings: structuredClone(DEFAULT_SETTINGS),
    faqs: structuredClone(DEFAULT_FAQS),
    terms: structuredClone(DEFAULT_TERMS),
    bookings: [],
    customImages: [],
    adminAuth: {
      passHash: null,
      claimedAt: null,
    },
  };
}

function loadStore(): StoreSchema {
  ensureDirectories();
  if (!fs.existsSync(STORE_FILE)) {
    const initial = createInitialStore();
    saveStore(initial);
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreSchema>;
    const base = createInitialStore();

    // Upgrade older stores cleanly while keeping adminAuth, bookings, and custom edits
    if (!parsed.schemaVersion || parsed.schemaVersion < CURRENT_SCHEMA_VERSION) {
      const upgradedCars =
        parsed.schemaVersion && parsed.schemaVersion >= 2 && Array.isArray(parsed.cars)
          ? parsed.cars.map((car) => {
              const baseMatch = base.cars.find((b) => b.id === car.id);
              return baseMatch ? { ...car, images: baseMatch.images } : car;
            })
          : base.cars;

      const upgraded: StoreSchema = {
        schemaVersion: CURRENT_SCHEMA_VERSION,
        cars: upgradedCars,
        settings:
          parsed.schemaVersion && parsed.schemaVersion >= 3 && parsed.settings
            ? parsed.settings
            : base.settings,
        faqs: base.faqs,
        terms: Array.isArray(parsed.terms) ? parsed.terms : base.terms,
        bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
        customImages: Array.isArray(parsed.customImages)
          ? parsed.customImages
          : [],
        adminAuth: parsed.adminAuth ?? base.adminAuth,
      };
      saveStore(upgraded);
      return upgraded;
    }

    return {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      cars: Array.isArray(parsed.cars) ? parsed.cars : base.cars,
      settings: parsed.settings ? parsed.settings : base.settings,
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : base.faqs,
      terms: Array.isArray(parsed.terms) ? parsed.terms : base.terms,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      customImages: Array.isArray(parsed.customImages)
        ? parsed.customImages
        : [],
      adminAuth: parsed.adminAuth ?? base.adminAuth,
    };
  } catch {
    const initial = createInitialStore();
    saveStore(initial);
    return initial;
  }
}

function saveStore(store: StoreSchema) {
  ensureDirectories();
  const tempFile = `${STORE_FILE}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tempFile, STORE_FILE);
}

function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

function verifyPasswordScrypt(password: string, storedHash: string): boolean {
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') {
    return false;
  }
  const salt = parts[1];
  const expectedHex = parts[2];
  if (!salt || !expectedHex) {
    return false;
  }
  const derived = crypto.scryptSync(password, salt, 64);
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, expectedBuf);
}

function verifyEnvPasscode(input: string, envPasscode: string): boolean {
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(envPasscode).digest();
  return crypto.timingSafeEqual(a, b);
}

function signSessionToken(): string {
  const payload = {
    role: 'owner',
    exp: Date.now() + SESSION_TTL_MS,
    jti: crypto.randomUUID(),
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url'
  );
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token: string): boolean {
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) {
    return false;
  }
  const encoded = token.slice(0, dotIdx);
  const providedSig = token.slice(dotIdx + 1);
  if (!encoded || !providedSig) {
    return false;
  }
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  const a = Buffer.from(providedSig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }
  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as { role?: string; exp?: number };
    return (
      parsed.role === 'owner' &&
      typeof parsed.exp === 'number' &&
      parsed.exp > Date.now()
    );
  } catch {
    return false;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Invalid or expired session' });
    return;
  }
  next();
}

function sanitizeString(value: unknown, maxLen = 400): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().slice(0, maxLen);
}

function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.length > 500) {
    return false;
  }
  if (trimmed.startsWith('/assets/') || trimmed.startsWith('/uploads/')) {
    return !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function sanitizeLocalizedText(
  input: unknown,
  fallback: LocalizedText
): LocalizedText {
  if (!input || typeof input !== 'object') {
    return fallback;
  }
  const obj = input as Partial<LocalizedText>;
  return {
    ar: sanitizeString(obj.ar, 1000) || fallback.ar,
    fr: sanitizeString(obj.fr, 1000) || fallback.fr,
    en: sanitizeString(obj.en, 1000) || fallback.en,
  };
}

function sanitizeCarInput(input: unknown, existing?: CarItem): CarItem | null {
  if (!input || typeof input !== 'object') {
    return null;
  }
  const raw = input as Partial<CarItem>;
  const name = sanitizeString(raw.name, 120);
  const modelYear = sanitizeString(raw.modelYear, 20) || '2026';
  const price = Number(raw.pricePerDay);
  if (!name || !Number.isFinite(price) || price < 50 || price > 20000) {
    return null;
  }
  const category =
    raw.category === 'economy' ||
    raw.category === 'suv' ||
    raw.category === 'sedan' ||
    raw.category === 'compact'
      ? raw.category
      : 'economy';
  const transmission =
    raw.transmission === 'automatic' ? 'automatic' : 'manual';
  const fuel =
    raw.fuel === 'petrol' || raw.fuel === 'hybrid' ? raw.fuel : 'diesel';
  const seatsNum = Number(raw.seats);
  const seats =
    Number.isFinite(seatsNum) && seatsNum >= 2 && seatsNum <= 12
      ? Math.round(seatsNum)
      : 5;

  const images = Array.isArray(raw.images)
    ? raw.images.filter(
        (img): img is string => typeof img === 'string' && isSafeImageUrl(img)
      )
    : [];
  const finalImages =
    images.length > 0
      ? images.slice(0, 6)
      : existing?.images.length
        ? existing.images
        : [REAL_GALLERY_IMAGES[0].url];

  const badgeObj =
    raw.badge && typeof raw.badge === 'object'
      ? {
          ar: sanitizeString(raw.badge.ar, 60),
          fr: sanitizeString(raw.badge.fr, 60),
          en: sanitizeString(raw.badge.en, 60),
        }
      : undefined;
  const hasBadge =
    badgeObj && (badgeObj.ar || badgeObj.fr || badgeObj.en);

  return {
    id:
      existing?.id ||
      sanitizeString(raw.id, 80) ||
      `car-${crypto.randomUUID().slice(0, 8)}`,
    name,
    modelYear,
    category,
    pricePerDay: Math.round(price),
    transmission,
    fuel,
    seats,
    airConditioned:
      typeof raw.airConditioned === 'boolean' ? raw.airConditioned : true,
    images: finalImages,
    badge: hasBadge ? badgeObj : undefined,
    description: sanitizeLocalizedText(
      raw.description,
      existing?.description || {
        ar: name,
        fr: name,
        en: name,
      }
    ),
    available: typeof raw.available === 'boolean' ? raw.available : true,
    featured: typeof raw.featured === 'boolean' ? raw.featured : false,
  };
}

function getBranchLabel(branchId: string, lang: Language): string {
  const labels: Record<string, LocalizedText> = {
    ouarzazate: {
      ar: 'ورزازات - مقر الوكالة (حي تكمي الجديد قرب محطة أفريقيا)',
      fr: 'Ouarzazate - Agence (Tagmi Jdid, près station Afriquia)',
      en: 'Ouarzazate - Agency (Tagmi Jdid, near Afriquia Station)',
    },
    'ouarzazate-airport': {
      ar: 'مطار ورزازات الدولي (OZZ)',
      fr: 'Aéroport de Ouarzazate (OZZ)',
      en: 'Ouarzazate Airport (OZZ)',
    },
    'marrakech-airport': {
      ar: 'توصيل لمطار مراكش الدولي (RAK) — بالاتفاق',
      fr: 'Livraison Aéroport de Marrakech (RAK) — sur accord',
      en: 'Marrakech Airport Delivery (RAK) — by arrangement',
    },
    'agadir-airport': {
      ar: 'توصيل لمطار أكادير المسيرة (AGA) — بالاتفاق',
      fr: 'Livraison Aéroport d’Agadir (AGA) — sur accord',
      en: 'Agadir Airport Delivery (AGA) — by arrangement',
    },
    'all-morocco': {
      ar: 'توصيل لمدينة أخرى بالمغرب (بالاتفاق على مصاريف التوصيل)',
      fr: 'Livraison autre ville au Maroc (frais selon accord)',
      en: 'Delivery to another city in Morocco (delivery fee agreed)',
    },
  };
  const found = labels[branchId] || labels.ouarzazate;
  return found[lang] || found.fr;
}

function computeRentalDays(pickupDate: string, returnDate: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(pickupDate) || !/^\d{4}-\d{2}-\d{2}$/.test(returnDate)) {
    return null;
  }
  const start = new Date(`${pickupDate}T00:00:00Z`).getTime();
  const end = new Date(`${returnDate}T00:00:00Z`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) {
    return null;
  }
  const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays);
}

async function startServer() {
  ensureDirectories();
  const app = express();
  app.use(express.json({ limit: '8mb' }));
  app.use('/uploads', express.static(UPLOADS_DIR));

  // Public data endpoint - NEVER leaks private customer bookings or adminAuth
  app.get('/api/public-data', (_req, res) => {
    const store = loadStore();
    res.json({
      cars: store.cars,
      settings: store.settings,
      faqs: store.faqs,
      terms: store.terms,
      gallery: [...REAL_GALLERY_IMAGES, ...store.customImages],
    });
  });

  // Public booking submission - returns ONLY this customer's personal confirmation
  app.post('/api/bookings', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const customerName = sanitizeString(body.customerName, 120);
    const customerPhone = sanitizeString(body.customerPhone, 40);
    const branchId = sanitizeString(body.branchId, 40);
    const carId = sanitizeString(body.carId, 80);
    const pickupDate = sanitizeString(body.pickupDate, 20);
    const returnDate = sanitizeString(body.returnDate, 20);
    const notes = sanitizeString(body.notes, 400);
    const language: Language =
      body.language === 'ar' || body.language === 'fr' || body.language === 'en'
        ? body.language
        : 'ar';

    if (customerName.length < 2) {
      res.status(400).json({ error: 'Invalid customer name' });
      return;
    }
    if (!/^[+\d\s()-]{6,30}$/.test(customerPhone)) {
      res.status(400).json({ error: 'Invalid phone number' });
      return;
    }
    const days = computeRentalDays(pickupDate, returnDate);
    if (!days) {
      res.status(400).json({ error: 'Invalid rental dates' });
      return;
    }

    const store = loadStore();
    const car = store.cars.find((c) => c.id === carId);
    if (!car) {
      res.status(404).json({ error: 'Selected vehicle not found' });
      return;
    }

    const validBranches = new Set([
      'ouarzazate',
      'ouarzazate-airport',
      'marrakech-airport',
      'agadir-airport',
      'all-morocco',
    ]);
    const safeBranch = validBranches.has(branchId) ? branchId : 'ouarzazate';
    const branchLabel = getBranchLabel(safeBranch, language);
    const estimatedTotal = days * car.pricePerDay;
    const referenceCode = `AMDJ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const createdAt = new Date().toISOString();

    const record: PrivateBookingRecord = {
      id: crypto.randomUUID(),
      referenceCode,
      customerName,
      customerPhone,
      branchId: safeBranch,
      branchLabel,
      carId: car.id,
      carName: car.name,
      carModelYear: car.modelYear,
      dailyRate: car.pricePerDay,
      pickupDate,
      returnDate,
      days,
      estimatedTotal,
      notes: notes || undefined,
      status: 'new',
      createdAt,
    };

    store.bookings.unshift(record);
    if (store.bookings.length > 500) {
      store.bookings = store.bookings.slice(0, 500);
    }
    saveStore(store);

    const confirmation: BookingConfirmation = {
      referenceCode: record.referenceCode,
      customerName: record.customerName,
      customerPhone: record.customerPhone,
      branchLabel: record.branchLabel,
      carName: record.carName,
      carModelYear: record.carModelYear,
      dailyRate: record.dailyRate,
      pickupDate: record.pickupDate,
      returnDate: record.returnDate,
      days: record.days,
      estimatedTotal: record.estimatedTotal,
      createdAt: record.createdAt,
    };

    res.status(201).json({ confirmation });
  });

  // Admin auth status
  app.get('/api/admin/status', (_req, res) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim() || '';
    if (envPasscode.length > 0) {
      res.json({ configured: true, mode: 'env' });
      return;
    }
    const store = loadStore();
    if (store.adminAuth.passHash) {
      res.json({ configured: true, mode: 'claimed' });
      return;
    }
    res.json({ configured: false, mode: 'unclaimed' });
  });

  // One-time first-run admin password claim (only when ADMIN_PASSCODE env var is unset and no hash exists)
  app.post('/api/admin/claim', (req, res) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim() || '';
    if (envPasscode.length > 0) {
      res.status(403).json({ error: 'Admin passcode is managed by environment secret' });
      return;
    }
    const store = loadStore();
    if (store.adminAuth.passHash) {
      res.status(403).json({ error: 'Owner password has already been claimed' });
      return;
    }
    const password =
      typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (password.length < 6 || password.length > 128) {
      res.status(400).json({ error: 'Password must be at least 6 characters' });
      return;
    }
    store.adminAuth = {
      passHash: hashPasswordScrypt(password),
      claimedAt: new Date().toISOString(),
    };
    saveStore(store);
    res.json({ token: signSessionToken(), mode: 'claimed' });
  });

  // Admin login
  app.post('/api/admin/login', (req, res) => {
    const password =
      typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password) {
      res.status(400).json({ error: 'Password is required' });
      return;
    }
    const envPasscode = process.env.ADMIN_PASSCODE?.trim() || '';
    if (envPasscode.length > 0) {
      if (!verifyEnvPasscode(password, envPasscode)) {
        res.status(401).json({ error: 'Invalid password' });
        return;
      }
      res.json({ token: signSessionToken(), mode: 'env' });
      return;
    }

    const store = loadStore();
    if (!store.adminAuth.passHash) {
      res.status(409).json({ error: 'Owner password not claimed yet' });
      return;
    }
    if (!verifyPasswordScrypt(password, store.adminAuth.passHash)) {
      res.status(401).json({ error: 'Invalid password' });
      return;
    }
    res.json({ token: signSessionToken(), mode: 'claimed' });
  });

  // Change owner password (when using claimed auth)
  app.post('/api/admin/change-password', requireAdmin, (req, res) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim() || '';
    if (envPasscode.length > 0) {
      res.status(400).json({
        error: 'Passcode is set via environment secret and cannot be changed here',
      });
      return;
    }
    const newPassword =
      typeof req.body?.newPassword === 'string'
        ? req.body.newPassword.trim()
        : '';
    if (newPassword.length < 6 || newPassword.length > 128) {
      res.status(400).json({ error: 'Password must be at least 6 characters' });
      return;
    }
    const store = loadStore();
    store.adminAuth = {
      passHash: hashPasswordScrypt(newPassword),
      claimedAt: new Date().toISOString(),
    };
    saveStore(store);
    res.json({ ok: true });
  });

  // Protected Admin Dashboard data
  app.get('/api/admin/dashboard', requireAdmin, (_req, res) => {
    const store = loadStore();
    res.json({
      cars: store.cars,
      settings: store.settings,
      faqs: store.faqs,
      terms: store.terms,
      bookings: store.bookings,
      gallery: [...REAL_GALLERY_IMAGES, ...store.customImages],
    });
  });

  // Create car
  app.post('/api/admin/cars', requireAdmin, (req, res) => {
    const car = sanitizeCarInput(req.body);
    if (!car) {
      res.status(400).json({ error: 'Invalid car payload' });
      return;
    }
    const store = loadStore();
    store.cars.unshift(car);
    saveStore(store);
    res.status(201).json({ cars: store.cars, car });
  });

  // Update car
  app.put('/api/admin/cars/:id', requireAdmin, (req, res) => {
    const carId = sanitizeString(req.params.id, 80);
    const store = loadStore();
    const index = store.cars.findIndex((c) => c.id === carId);
    if (index === -1) {
      res.status(404).json({ error: 'Car not found' });
      return;
    }
    const updated = sanitizeCarInput(req.body, store.cars[index]);
    if (!updated) {
      res.status(400).json({ error: 'Invalid car update payload' });
      return;
    }
    store.cars[index] = updated;
    saveStore(store);
    res.json({ cars: store.cars, car: updated });
  });

  // Delete car
  app.delete('/api/admin/cars/:id', requireAdmin, (req, res) => {
    const carId = sanitizeString(req.params.id, 80);
    const store = loadStore();
    store.cars = store.cars.filter((c) => c.id !== carId);
    saveStore(store);
    res.json({ cars: store.cars });
  });

  // Update contact & agency settings
  app.put('/api/admin/settings', requireAdmin, (req, res) => {
    const body = req.body as Partial<AgencySettings>;
    const store = loadStore();
    const prev = store.settings;

    const nextSettings: AgencySettings = {
      brandName: sanitizeString(body.brandName, 80) || prev.brandName,
      brandSubtitle:
        sanitizeString(body.brandSubtitle, 100) || prev.brandSubtitle,
      logoUrl:
        typeof body.logoUrl === 'string' && isSafeImageUrl(body.logoUrl)
          ? body.logoUrl.trim()
          : prev.logoUrl,
      phonePrimary: sanitizeString(body.phonePrimary, 40) || prev.phonePrimary,
      phoneSecondary:
        sanitizeString(body.phoneSecondary, 40) || prev.phoneSecondary,
      whatsappPrimary:
        sanitizeString(body.whatsappPrimary, 30).replace(/[^\d]/g, '') ||
        prev.whatsappPrimary,
      whatsappSecondary:
        sanitizeString(body.whatsappSecondary, 30).replace(/[^\d]/g, '') ||
        prev.whatsappSecondary,
      email: sanitizeString(body.email, 120) || prev.email,
      website: sanitizeString(body.website, 120) || prev.website,
      instagramHandle:
        sanitizeString(body.instagramHandle, 80).replace(/^@/, '') ||
        prev.instagramHandle,
      instagramUrl:
        typeof body.instagramUrl === 'string' &&
        (body.instagramUrl.startsWith('https://') ||
          body.instagramUrl.startsWith('http://'))
          ? body.instagramUrl.trim().slice(0, 500)
          : prev.instagramUrl,
      promoBannerUrl:
        typeof body.promoBannerUrl === 'string' &&
        isSafeImageUrl(body.promoBannerUrl)
          ? body.promoBannerUrl.trim()
          : prev.promoBannerUrl,
      heroTitle: sanitizeLocalizedText(body.heroTitle, prev.heroTitle),
      heroSubtitle: sanitizeLocalizedText(body.heroSubtitle, prev.heroSubtitle),
      aboutTitle: sanitizeLocalizedText(body.aboutTitle, prev.aboutTitle),
      aboutBody: sanitizeLocalizedText(body.aboutBody, prev.aboutBody),
      termsNote: sanitizeLocalizedText(body.termsNote, prev.termsNote),
      branches: Array.isArray(body.branches) && body.branches.length === 2
        ? body.branches.map((b, i) => {
            const prevB = prev.branches[i];
            return {
              id: prevB.id,
              city: sanitizeLocalizedText(b.city, prevB.city),
              district: sanitizeLocalizedText(b.district, prevB.district),
              address: sanitizeLocalizedText(b.address, prevB.address),
              airportCoverage: sanitizeLocalizedText(
                b.airportCoverage,
                prevB.airportCoverage
              ),
              hours: sanitizeLocalizedText(b.hours, prevB.hours),
              image:
                typeof b.image === 'string' && isSafeImageUrl(b.image)
                  ? b.image.trim()
                  : prevB.image,
            };
          })
        : prev.branches,
    };

    store.settings = nextSettings;
    saveStore(store);
    res.json({ settings: store.settings });
  });

  // Update FAQs
  app.put('/api/admin/faqs', requireAdmin, (req, res) => {
    const list = Array.isArray(req.body?.faqs) ? req.body.faqs : null;
    if (!list) {
      res.status(400).json({ error: 'Invalid FAQs array' });
      return;
    }
    const cleanFaqs: FaqItem[] = list
      .slice(0, 40)
      .map((item: Partial<FaqItem>, idx: number) => ({
        id: sanitizeString(item.id, 60) || `faq-${idx}-${Date.now()}`,
        question: sanitizeLocalizedText(item.question, {
          ar: 'سؤال',
          fr: 'Question',
          en: 'Question',
        }),
        answer: sanitizeLocalizedText(item.answer, {
          ar: 'إجابة',
          fr: 'Réponse',
          en: 'Answer',
        }),
      }));
    const store = loadStore();
    store.faqs = cleanFaqs;
    saveStore(store);
    res.json({ faqs: store.faqs });
  });

  // Update Rental Terms
  app.put('/api/admin/terms', requireAdmin, (req, res) => {
    const list = Array.isArray(req.body?.terms) ? req.body.terms : null;
    if (!list) {
      res.status(400).json({ error: 'Invalid terms array' });
      return;
    }
    const cleanTerms: RentalTermItem[] = list
      .slice(0, 40)
      .map((item: Partial<RentalTermItem>, idx: number) => ({
        id: sanitizeString(item.id, 60) || `term-${idx}-${Date.now()}`,
        title: sanitizeLocalizedText(item.title, {
          ar: 'شرط',
          fr: 'Condition',
          en: 'Term',
        }),
        description: sanitizeLocalizedText(item.description, {
          ar: 'تفاصيل الشرط',
          fr: 'Détails',
          en: 'Details',
        }),
      }));
    const store = loadStore();
    store.terms = cleanTerms;
    if (req.body?.termsNote) {
      store.settings.termsNote = sanitizeLocalizedText(
        req.body.termsNote,
        store.settings.termsNote
      );
    }
    saveStore(store);
    res.json({ terms: store.terms, termsNote: store.settings.termsNote });
  });

  // Update / Delete private booking request
  app.patch('/api/admin/bookings/:id', requireAdmin, (req, res) => {
    const id = sanitizeString(req.params.id, 80);
    const status =
      req.body?.status === 'confirmed' ||
      req.body?.status === 'archived' ||
      req.body?.status === 'new'
        ? req.body.status
        : null;
    if (!status) {
      res.status(400).json({ error: 'Invalid booking status' });
      return;
    }
    const store = loadStore();
    const found = store.bookings.find((b) => b.id === id);
    if (!found) {
      res.status(404).json({ error: 'Booking not found' });
      return;
    }
    found.status = status;
    saveStore(store);
    res.json({ bookings: store.bookings });
  });

  app.delete('/api/admin/bookings/:id', requireAdmin, (req, res) => {
    const id = sanitizeString(req.params.id, 80);
    const store = loadStore();
    store.bookings = store.bookings.filter((b) => b.id !== id);
    saveStore(store);
    res.json({ bookings: store.bookings });
  });

  // Safe image upload for owner (JPEG/PNG/WEBP, max 5MB)
  app.post('/api/admin/upload', requireAdmin, (req, res) => {
    const dataUrl =
      typeof req.body?.dataUrl === 'string' ? req.body.dataUrl : '';
    const label = sanitizeString(req.body?.label, 80) || 'Uploaded Vehicle Photo';
    const match = dataUrl.match(
      /^data:image\/(jpeg|jpg|png|webp);base64,([A-Za-z0-9+/=]+)$/
    );
    if (!match) {
      res.status(400).json({
        error: 'Only JPEG, PNG, or WEBP images are allowed',
      });
      return;
    }
    const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.length === 0 || buffer.length > 5 * 1024 * 1024) {
      res.status(400).json({ error: 'Image must be under 5 MB' });
      return;
    }
    const filename = `car-${crypto.randomUUID()}.${ext}`;
    const resolvedTarget = path.resolve(UPLOADS_DIR, filename);
    if (!resolvedTarget.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid target path' });
      return;
    }
    fs.writeFileSync(resolvedTarget, buffer);
    const publicUrl = `/uploads/${filename}`;
    const store = loadStore();
    store.customImages.unshift({ url: publicUrl, label });
    saveStore(store);
    res.status(201).json({
      url: publicUrl,
      gallery: [...REAL_GALLERY_IMAGES, ...store.customImages],
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AMDJ CAR server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
