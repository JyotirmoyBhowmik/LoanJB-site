import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { PolicyConfig } from '../data/policyConfig';

interface ContactRequestCardProps {
  config: PolicyConfig;
}

type RequestType = 'access' | 'deletion' | 'question';

const REQUEST_OPTIONS: { id: RequestType; label: string; subject: string; bodyPrefix: string }[] = [
  {
    id: 'access',
    label: 'Data Access',
    subject: 'Privacy Data Access Request',
    bodyPrefix: 'I would like to request a copy of any personal data held in connection with',
  },
  {
    id: 'deletion',
    label: 'Data Deletion',
    subject: 'Privacy Data Deletion Request',
    bodyPrefix: 'I would like to request deletion of any personal data or correspondence held in connection with',
  },
  {
    id: 'question',
    label: 'General Inquiry',
    subject: 'Privacy Policy Inquiry',
    bodyPrefix: 'I have a question regarding the privacy practices for',
  },
];

export function ContactRequestCard({ config }: ContactRequestCardProps) {
  const [requestType, setRequestType] = useState<RequestType>('question');
  const [senderNote, setSenderNote] = useState('');
  const [copied, setCopied] = useState(false);

  const selected = REQUEST_OPTIONS.find((item) => item.id === requestType) ?? REQUEST_OPTIONS[2];

  const buildEmailBody = () => {
    const lines = [
      `Hello ${config.ownerName},`,
      '',
      `${selected.bodyPrefix} ${config.serviceName} (${config.canonicalUrl}).`,
    ];
    if (senderNote.trim()) {
      lines.push('', 'Additional details:', senderNote.trim());
    }
    lines.push('', 'Thank you.');
    return lines.join('\n');
  };

  const mailtoHref = `mailto:${encodeURIComponent(config.contactEmail)}?subject=${encodeURIComponent(
    `${selected.subject} — ${config.domain}`
  )}&body=${encodeURIComponent(buildEmailBody())}`;

  const handleCopyTemplate = async () => {
    const formatted = `To: ${config.contactEmail}\nSubject: ${selected.subject} — ${config.domain}\n\n${buildEmailBody()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-6 space-y-6">
      <dl className="grid grid-cols-1 gap-x-8 gap-y-5 rounded-lg border border-[#E4E7EC] bg-white p-6 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium text-[#667085]">Site Owner</dt>
          <dd className="mt-1 text-sm font-medium text-[#111315]">{config.ownerName}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-[#667085]">Covered Service</dt>
          <dd className="mt-1 text-sm font-medium text-[#111315]">{config.serviceName}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-[#667085]">Canonical Policy URL</dt>
          <dd className="mt-1 font-mono text-xs text-[#1E3A8A] break-all">
            <a href={config.canonicalUrl} className="hover:underline underline-offset-4">
              {config.canonicalUrl}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-[#667085]">Privacy Contact</dt>
          <dd className="mt-1 text-sm font-medium text-[#1E3A8A] break-all">
            <a href={`mailto:${config.contactEmail}`} className="hover:underline underline-offset-4">
              {config.contactEmail}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-[#667085]">Jurisdiction Coverage</dt>
          <dd className="mt-1 text-sm text-[#111315]">{config.jurisdiction}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-[#667085]">Response Commitment</dt>
          <dd className="mt-1 text-sm text-[#111315] tabular-nums">{config.responseDays}</dd>
        </div>
      </dl>

      <div className="no-print rounded-lg border border-[#E4E7EC] bg-white p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-serif text-base font-medium text-[#111315]">
              Prepare a Privacy Request
            </h3>
            <p className="mt-0.5 text-xs text-[#667085]">
              Generate a structured email directly in your mail client or copy it to your clipboard.
            </p>
          </div>
          <div
            role="tablist"
            aria-label="Request type"
            className="inline-flex items-center gap-1 rounded-lg bg-[#F2F4F7] p-1 self-start sm:self-auto"
          >
            {REQUEST_OPTIONS.map((option) => {
              const active = option.id === requestType;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRequestType(option.id)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-white text-[#111315] shadow-xs'
                      : 'text-[#475467] hover:text-[#111315]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="privacy-request-note"
            className="block text-xs font-medium text-[#475467]"
          >
            Optional details (nothing is stored on this page)
          </label>
          <textarea
            id="privacy-request-note"
            rows={3}
            value={senderNote}
            onChange={(e) => setSenderNote(e.target.value)}
            placeholder="Include any relevant date, email address, or specific question..."
            className="mt-1.5 w-full rounded-lg border border-[#D0D5DD] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#111315] placeholder:text-[#98A2B3] focus:border-[#1E3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#172E6E] whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Email Draft</span>
          </a>
          <button
            type="button"
            onClick={handleCopyTemplate}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D0D5DD] bg-white px-4 py-2 text-xs font-semibold text-[#344054] transition-colors duration-150 hover:bg-[#F9FAFB] whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                <span>Copied Request</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
                <span>Copy Request Text</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
