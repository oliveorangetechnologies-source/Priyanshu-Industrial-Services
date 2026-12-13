import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Canonical indexable routes for XML Sitemap
const CANONICAL_ROUTES: { path: string; priority: string; changefreq: string }[] = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/services', priority: '0.9', changefreq: 'weekly' },
  { path: '/services/fire-safety-equipment-supply', priority: '0.9', changefreq: 'monthly' },
  { path: '/services/fire-equipment-maintenance', priority: '0.9', changefreq: 'monthly' },
  { path: '/services/fire-extinguisher-refilling', priority: '0.9', changefreq: 'monthly' },
  { path: '/services/fire-safety-amc', priority: '0.9', changefreq: 'monthly' },
  { path: '/services/fire-safety-training', priority: '0.9', changefreq: 'monthly' },
  { path: '/services/industrial-safety-manpower', priority: '0.9', changefreq: 'monthly' },
  { path: '/industries', priority: '0.8', changefreq: 'monthly' },
  { path: '/industries/chemical', priority: '0.8', changefreq: 'monthly' },
  { path: '/industries/pharmaceutical', priority: '0.8', changefreq: 'monthly' },
  { path: '/industries/manufacturing', priority: '0.8', changefreq: 'monthly' },
  { path: '/industries/oil-gas', priority: '0.8', changefreq: 'monthly' },
  { path: '/industries/warehousing', priority: '0.8', changefreq: 'monthly' },
  { path: '/projects', priority: '0.7', changefreq: 'monthly' },
  { path: '/knowledge-centre', priority: '0.8', changefreq: 'weekly' },
  {
    path: '/knowledge-centre/importance-of-fire-safety-in-chemical-industries',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/knowledge-centre/why-regular-fire-extinguisher-maintenance-matters',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/knowledge-centre/fire-hydrant-system-maintenance-industrial-guide',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/knowledge-centre/understanding-fire-safety-amc',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/knowledge-centre/importance-of-fire-safety-training-for-factory-employees',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/knowledge-centre/fire-safety-equipment-required-in-industrial-facilities',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/knowledge-centre/industrial-emergency-preparedness-and-mock-drills',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/knowledge-centre/understanding-fire-protection-systems',
    priority: '0.7',
    changefreq: 'monthly',
  },
  { path: '/locations/bharuch', priority: '0.8', changefreq: 'monthly' },
  { path: '/locations/ankleshwar', priority: '0.8', changefreq: 'monthly' },
  { path: '/locations/dahej', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', priority: '0.8', changefreq: 'monthly' },
  { path: '/request-a-quote', priority: '0.9', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms-and-conditions', priority: '0.3', changefreq: 'yearly' },
];

// Simple sliding-window IP rate limiter for enquiry submission
const rateLimitStore = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

function resolveBaseUrl(req: Request): string {
  const envUrl = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (envUrl && /^https?:\/\//i.test(envUrl) && !envUrl.includes('MY_APP_URL')) {
    return envUrl;
  }
  const proto = (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim() || req.protocol;
  const host = (req.headers['x-forwarded-host'] as string)?.split(',')[0]?.trim() || req.get('host');
  return `${proto}://${host}`;
}

function isSafeWebhookUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  // Technical SEO: dynamic robots.txt
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`,
    );
  });

  // Technical SEO: dynamic canonical XML sitemap
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const urlEntries = CANONICAL_ROUTES.map(
      (r) =>
        `  <url>\n    <loc>${baseUrl}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`,
    ).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
    res.type('application/xml').send(xml);
  });

  // Health probe
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'priyanshu-industrial-services' });
  });

  // Real Industrial Enquiry / Quotation Endpoint
  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const ip = req.ip || 'unknown';
    if (isRateLimited(ip)) {
      res.status(429).json({
        error: 'Too many enquiry requests from this address. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const name = cleanString(body.name, 120);
    const companyName = cleanString(body.companyName, 160);
    const designation = cleanString(body.designation, 120);
    const phone = cleanString(body.phone, 30);
    const email = cleanString(body.email, 160);
    const industrialLocation = cleanString(body.industrialLocation, 140);
    const requiredService = cleanString(body.requiredService, 140);
    const requirementDescription = cleanString(body.requirementDescription, 2000);
    const sourcePage = cleanString(body.sourcePage, 200) || '/';

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) fieldErrors.name = 'Full name is required.';
    if (companyName.length < 2) fieldErrors.companyName = 'Company name is required.';
    if (designation.length < 2) fieldErrors.designation = 'Designation is required.';
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      fieldErrors.phone = 'Provide a valid 10–15 digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = 'Provide a valid work email address.';
    }
    if (industrialLocation.length < 2) {
      fieldErrors.industrialLocation = 'Industrial location is required.';
    }
    if (requiredService.length < 2) {
      fieldErrors.requiredService = 'Please select a required service.';
    }
    if (requirementDescription.length < 12) {
      fieldErrors.requirementDescription =
        'Please include at least 12 characters describing your requirement.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please correct the highlighted fields before submitting.',
        fieldErrors,
      });
      return;
    }

    const submittedAt = new Date().toISOString();
    const randomToken = crypto.randomBytes(3).toString('hex').toUpperCase();
    const referenceId = `PIS-${new Date().getFullYear()}-${randomToken}`;

    const record = {
      referenceId,
      submittedAt,
      name,
      companyName,
      designation,
      phone,
      email,
      industrialLocation,
      requiredService,
      requirementDescription,
      sourcePage,
    };

    try {
      // Strictly path-confined append-only NDJSON storage inside workspace/data
      const dataDir = path.resolve(__dirname, 'data');
      const targetFile = path.resolve(dataDir, 'enquiries.ndjson');
      if (!targetFile.startsWith(dataDir + path.sep)) {
        throw new Error('Invalid storage path boundary');
      }
      await fs.promises.mkdir(dataDir, { recursive: true });
      await fs.promises.appendFile(targetFile, `${JSON.stringify(record)}\n`, 'utf8');

      // Optional outbound CRM/email webhook forwarding when configured via server env
      const rawWebhook = (process.env.ENQUIRY_WEBHOOK_URL || '').trim();
      const safeWebhook = rawWebhook ? isSafeWebhookUrl(rawWebhook) : null;
      if (safeWebhook) {
        fetch(safeWebhook.toString(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
          signal: AbortSignal.timeout(5000),
        }).catch(() => {
          // Non-blocking webhook notification; enquiry is already persisted locally
        });
      }

      res.status(201).json({
        referenceId,
        submittedAt,
        message:
          'Your industrial enquiry has been recorded by our server. Keep your reference number for correspondence with the Priyanshu Industrial Services team.',
      });
    } catch {
      res.status(500).json({
        error:
          'The server could not persist your enquiry at this moment. Please try again or reach our Bharuch office directly.',
      });
    }
  });

  // Unknown API routes return clean 404 JSON
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { maxAge: '7d', index: false }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Priyanshu Industrial Services server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
