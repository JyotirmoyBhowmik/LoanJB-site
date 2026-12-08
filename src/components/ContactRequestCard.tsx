import { ExternalLink, Mail } from 'lucide-react';
import { CONTACT_EMAIL, PolicyConfig } from '../data/policyConfig';

interface ContactRequestCardProps {
  config: PolicyConfig;
}

export function ContactRequestCard({ config }: ContactRequestCardProps) {
  return (
    <div className="mt-6">
      <dl className="grid grid-cols-1 gap-x-8 gap-y-5 rounded-xl border border-[#DFE4DC] bg-white p-6 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium text-[#535F57]">Developer</dt>
          <dd className="mt-1 text-sm font-medium text-[#141A16]">
            {config.ownerName}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-[#535F57]">
            Google Play App Name &amp; Package
          </dt>
          <dd className="mt-1 text-sm font-medium text-[#141A16]">
            {config.serviceName}
          </dd>
          <dd className="mt-0.5 font-mono text-xs text-[#3D4A41]">
            {config.appPackage} · v{config.appVersion}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-[#535F57]">
            Canonical Privacy URL
          </dt>
          <dd className="mt-1 font-mono text-xs text-[#2D5A36] break-all">
            <a
              href={config.canonicalUrl}
              className="hover:underline underline-offset-4"
            >
              {config.canonicalUrl}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-[#535F57]">
            Developer Support Email
          </dt>
          <dd className="mt-1 text-sm font-medium text-[#2D5A36] break-all">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-[#535F57]">
            Source Repository &amp; Issues
          </dt>
          <dd className="mt-1 font-mono text-xs text-[#2D5A36] break-all">
            <a
              href={config.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4"
            >
              <span>{config.repoUrl.replace(/^https?:\/\//, '')}</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-[#535F57]">
            Target Audience &amp; Response Time
          </dt>
          <dd className="mt-1 text-sm text-[#141A16] tabular-nums">
            {config.targetAudience} · Replies within {config.responseDays}
          </dd>
        </div>
      </dl>
    </div>
  );
}
