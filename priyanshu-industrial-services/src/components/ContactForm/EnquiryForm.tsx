import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { trackConversionEvent } from '../../utils/analytics';

interface EnquiryFormProps {
  defaultService?: string;
  defaultLocation?: string;
  selectedScopeItems?: string[];
  heading?: string;
  subheading?: string;
  sourcePage?: string;
}

interface FormValues {
  name: string;
  companyName: string;
  designation: string;
  phone: string;
  email: string;
  industrialLocation: string;
  requiredService: string;
  requirementDescription: string;
}

interface SubmissionSuccess {
  referenceId: string;
  submittedAt: string;
  message: string;
}

const SERVICE_OPTIONS = [
  'Fire & Safety Equipment Supply',
  'Fire Equipment & System Maintenance',
  'Fire Extinguisher Refilling & Hydro-Testing',
  'Fire Safety Annual Maintenance Contract (AMC)',
  'Fire Safety Training & Mock Drills',
  'Industrial Firefighting & Safety Manpower',
  'Multiple Services / Complete Plant Assessment',
];

const LOCATION_SUGGESTIONS = [
  'Bharuch',
  'Ankleshwar GIDC',
  'Dahej PCPIR',
  'Jhagadia GIDC',
  'Panoli GIDC',
  'Saykha GIDC',
  'Vadodara',
  'Surat',
  'Vapi GIDC',
  'Ahmedabad',
  'Other Gujarat Location',
];

export default function EnquiryForm({
  defaultService = '',
  defaultLocation = '',
  selectedScopeItems,
  heading = 'Request an Industrial Quotation',
  subheading = 'Share your facility location and fire safety requirements. All enquiries are recorded directly by our server for technical review.',
  sourcePage = '/',
}: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    companyName: '',
    designation: '',
    phone: '',
    email: '',
    industrialLocation: defaultLocation,
    requiredService: defaultService || SERVICE_OPTIONS[0],
    requirementDescription: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    if (defaultLocation) {
      setValues((prev) =>
        prev.industrialLocation ? prev : { ...prev, industrialLocation: defaultLocation },
      );
    }
  }, [defaultLocation]);

  useEffect(() => {
    if (!selectedScopeItems || selectedScopeItems.length === 0) return;
    const summaryLine = `Requested items: ${selectedScopeItems.join('; ')}.`;
    setValues((prev) => {
      const cleaned = prev.requirementDescription.replace(/^Requested items:[^\n]*\n?/, '').trim();
      const nextDesc = cleaned ? `${summaryLine}\n${cleaned}` : summaryLine;
      return { ...prev, requirementDescription: nextDesc };
    });
  }, [selectedScopeItems]);

  const validate = (): Partial<Record<keyof FormValues, string>> => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (values.name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (values.companyName.trim().length < 2) {
      nextErrors.companyName = 'Please enter your company or plant name.';
    }
    if (values.designation.trim().length < 2) {
      nextErrors.designation = 'Please enter your role or designation.';
    }
    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Enter a valid 10–15 digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid work email address.';
    }
    if (values.industrialLocation.trim().length < 2) {
      nextErrors.industrialLocation = 'Specify your industrial estate or city in Gujarat.';
    }
    if (!values.requiredService.trim()) {
      nextErrors.requiredService = 'Select a required service.';
    }
    if (values.requirementDescription.trim().length < 12) {
      nextErrors.requirementDescription =
        'Provide brief technical details (equipment scope, system type, or headcount).';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const fieldErrors = validate();
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, sourcePage }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.referenceId) {
        if (payload?.fieldErrors && typeof payload.fieldErrors === 'object') {
          setErrors(payload.fieldErrors);
        }
        setServerError(
          payload?.error ||
            'Unable to submit your enquiry right now. Please verify your entries or contact our Bharuch office directly.',
        );
        return;
      }

      setSuccess({
        referenceId: payload.referenceId,
        submittedAt: payload.submittedAt,
        message: payload.message,
      });

      trackConversionEvent('quote_submitted', {
        service: values.requiredService,
        location: values.industrialLocation,
        source_page: sourcePage,
      });
    } catch {
      setServerError(
        'Connection error while submitting your enquiry. Please check your network and try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div
        className="rounded-sm border border-[#E2E7EE] bg-white p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <h3 className="font-display text-xl font-bold text-[#101C2C]">
              Enquiry Logged Successfully
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#252B33]">{success.message}</p>
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#E2E7EE] pt-4 text-xs sm:grid-cols-2">
              <div>
                <span className="block text-[#687385]">Reference Number</span>
                <span className="mt-0.5 block font-mono font-medium text-[#101C2C] tabular-nums">
                  {success.referenceId}
                </span>
              </div>
              <div>
                <span className="block text-[#687385]">Recorded At</span>
                <span className="mt-0.5 block font-mono text-[#101C2C] tabular-nums">
                  {new Date(success.submittedAt).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setSuccess(null);
                setValues({
                  name: '',
                  companyName: '',
                  designation: '',
                  phone: '',
                  email: '',
                  industrialLocation: '',
                  requiredService: defaultService || SERVICE_OPTIONS[0],
                  requirementDescription: '',
                });
              }}
              className="mt-6 rounded-sm border border-[#101C2C] px-4 py-2 text-xs font-semibold text-[#101C2C] transition-colors hover:bg-[#101C2C] hover:text-white"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass = (hasError?: string) =>
    `mt-1.5 block w-full rounded-sm border px-3.5 py-2.5 text-sm text-[#101C2C] placeholder:text-[#687385]/70 transition-colors focus:border-[#101C2C] focus:outline-none ${
      hasError ? 'border-red-600 bg-red-50/30' : 'border-[#CFD7E2] bg-white'
    }`;

  return (
    <div className="rounded-sm border border-[#E2E7EE] bg-white p-6 sm:p-8">
      <h3 className="font-display text-xl font-bold text-[#101C2C] sm:text-2xl">{heading}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#687385]">{subheading}</p>

      {serverError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-sm border border-red-200 bg-red-50 p-3.5 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enq-name" className="block text-xs font-semibold text-[#252B33]">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="enq-name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="e.g. Rajesh Patel"
              className={inputClass(errors.name)}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="enq-company" className="block text-xs font-semibold text-[#252B33]">
              Company Name <span className="text-red-600">*</span>
            </label>
            <input
              id="enq-company"
              type="text"
              autoComplete="organization"
              value={values.companyName}
              onChange={(e) => handleChange('companyName', e.target.value)}
              placeholder="e.g. Gujarat Process Industries Ltd."
              className={inputClass(errors.companyName)}
              aria-invalid={Boolean(errors.companyName)}
            />
            {errors.companyName && (
              <p className="mt-1 text-xs text-red-700">{errors.companyName}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enq-designation" className="block text-xs font-semibold text-[#252B33]">
              Designation <span className="text-red-600">*</span>
            </label>
            <input
              id="enq-designation"
              type="text"
              autoComplete="organization-title"
              value={values.designation}
              onChange={(e) => handleChange('designation', e.target.value)}
              placeholder="e.g. EHS Manager / Plant Engineer"
              className={inputClass(errors.designation)}
              aria-invalid={Boolean(errors.designation)}
            />
            {errors.designation && (
              <p className="mt-1 text-xs text-red-700">{errors.designation}</p>
            )}
          </div>

          <div>
            <label htmlFor="enq-phone" className="block text-xs font-semibold text-[#252B33]">
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id="enq-phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className={inputClass(errors.phone)}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enq-email" className="block text-xs font-semibold text-[#252B33]">
              Work Email <span className="text-red-600">*</span>
            </label>
            <input
              id="enq-email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="name@company.com"
              className={inputClass(errors.email)}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="enq-location" className="block text-xs font-semibold text-[#252B33]">
              Industrial Location <span className="text-red-600">*</span>
            </label>
            <input
              id="enq-location"
              type="text"
              list="gujarat-industrial-locations"
              value={values.industrialLocation}
              onChange={(e) => handleChange('industrialLocation', e.target.value)}
              placeholder="e.g. Ankleshwar GIDC, Dahej, Bharuch"
              className={inputClass(errors.industrialLocation)}
              aria-invalid={Boolean(errors.industrialLocation)}
            />
            <datalist id="gujarat-industrial-locations">
              {LOCATION_SUGGESTIONS.map((loc) => (
                <option key={loc} value={loc} />
              ))}
            </datalist>
            {errors.industrialLocation && (
              <p className="mt-1 text-xs text-red-700">{errors.industrialLocation}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="enq-service" className="block text-xs font-semibold text-[#252B33]">
            Required Service <span className="text-red-600">*</span>
          </label>
          <select
            id="enq-service"
            value={values.requiredService}
            onChange={(e) => handleChange('requiredService', e.target.value)}
            className={inputClass(errors.requiredService)}
            aria-invalid={Boolean(errors.requiredService)}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.requiredService && (
            <p className="mt-1 text-xs text-red-700">{errors.requiredService}</p>
          )}
        </div>

        <div>
          <label htmlFor="enq-desc" className="block text-xs font-semibold text-[#252B33]">
            Requirement Description <span className="text-red-600">*</span>
          </label>
          <textarea
            id="enq-desc"
            rows={4}
            value={values.requirementDescription}
            onChange={(e) => handleChange('requirementDescription', e.target.value)}
            placeholder="Describe your facility type, fire system scope (hydrant, sprinkler, deluge, extinguishers), training batch size, or manpower requirement."
            className={inputClass(errors.requirementDescription)}
            aria-invalid={Boolean(errors.requirementDescription)}
          />
          {errors.requirementDescription && (
            <p className="mt-1 text-xs text-red-700">{errors.requirementDescription}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#F36B21] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#D95A16] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>{submitting ? 'Submitting Enquiry...' : 'Submit Quotation Request'}</span>
        </button>
      </form>
    </div>
  );
}
