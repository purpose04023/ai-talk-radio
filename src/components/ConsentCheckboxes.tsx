import React from 'react';
import { ShieldCheck, Info, ExternalLink } from 'lucide-react';

export interface ConsentState {
  aiProcessing: boolean;
  accountQuota: boolean;
  cloudSharing: boolean;
  analytics: boolean;
}

interface ConsentCheckboxesProps {
  consent: ConsentState;
  onChange: (updated: ConsentState) => void;
  onOpenPrivacyNotice: () => void;
  showError?: boolean;
}

export const ConsentCheckboxes: React.FC<ConsentCheckboxesProps> = ({
  consent,
  onChange,
  onOpenPrivacyNotice,
  showError = false,
}) => {
  const toggle = (key: keyof ConsentState) => {
    onChange({
      ...consent,
      [key]: !consent[key],
    });
  };

  return (
    <div className="w-full bg-zinc-900/90 border border-white/10 rounded-2xl p-4 md:p-5 space-y-3.5 text-left text-xs font-sans">
      <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-bold text-white uppercase tracking-wider text-[11px]">
            Data Consent & DPDP Act (India) Compliance
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenPrivacyNotice}
          className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 text-[11px] font-semibold cursor-pointer"
        >
          <span>Privacy Notice</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>

      <p className="text-zinc-400 text-[11px] leading-relaxed">
        Under the <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>, your consent must be free, specific, informed, unconditional, and unambiguous. Please check the purpose(s) for which you authorize data processing:
      </p>

      <div className="space-y-2.5">
        {/* Purpose 1: AI Content Generation (Mandatory for generation) */}
        <label className="flex items-start gap-3 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors cursor-pointer border border-white/5">
          <input
            type="checkbox"
            checked={consent.aiProcessing}
            onChange={() => toggle('aiProcessing')}
            className="mt-0.5 w-4 h-4 rounded border-zinc-700 bg-zinc-800 text-blue-500 focus:ring-blue-400 focus:ring-offset-zinc-900 cursor-pointer"
          />
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-zinc-200">
                1. AI Script Synthesis & Voice Generation
              </span>
              <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-400/10 px-1.5 py-0.2 rounded">
                Required for Shows
              </span>
            </div>
            <p className="text-zinc-400 text-[11px]">
              I consent to processing my prompt, audio preferences, and uploaded files via Google Gemini API to research, draft scripts, and synthesize voice broadcasts.
            </p>
          </div>
        </label>

        {/* Purpose 2: Account & Quota Tracking */}
        <label className="flex items-start gap-3 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors cursor-pointer border border-white/5">
          <input
            type="checkbox"
            checked={consent.accountQuota}
            onChange={() => toggle('accountQuota')}
            className="mt-0.5 w-4 h-4 rounded border-zinc-700 bg-zinc-800 text-blue-500 focus:ring-blue-400 focus:ring-offset-zinc-900 cursor-pointer"
          />
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-zinc-200">
                2. User Identity & Daily Quota Management
              </span>
              <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-400/10 px-1.5 py-0.2 rounded">
                Required for Accounts
              </span>
            </div>
            <p className="text-zinc-400 text-[11px]">
              I consent to verifying my Google/Firebase account details (name, email, UID) and hashing my user ID to enforce fair daily usage limits.
            </p>
          </div>
        </label>

        {/* Purpose 3: Cloud Storage & Public Sharing (Optional) */}
        <label className="flex items-start gap-3 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors cursor-pointer border border-white/5">
          <input
            type="checkbox"
            checked={consent.cloudSharing}
            onChange={() => toggle('cloudSharing')}
            className="mt-0.5 w-4 h-4 rounded border-zinc-700 bg-zinc-800 text-emerald-500 focus:ring-emerald-400 focus:ring-offset-zinc-900 cursor-pointer"
          />
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-zinc-200">
                3. Google Cloud Storage for Public Sharing
              </span>
              <span className="text-[10px] uppercase font-bold text-zinc-400 bg-white/10 px-1.5 py-0.2 rounded">
                Optional
              </span>
            </div>
            <p className="text-zinc-400 text-[11px]">
              I consent to storing my generated radio audio, transcript, and cover art on Google Cloud Storage (GCS) when I explicitly choose to share a broadcast.
            </p>
          </div>
        </label>
      </div>

      {showError && (!consent.aiProcessing || !consent.accountQuota) && (
        <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-[11px] flex items-center gap-2">
          <Info className="w-4 h-4 shrink-0 text-rose-400" />
          <span>
            Please check the required consent boxes above to proceed with radio show generation.
          </span>
        </div>
      )}

      <div className="text-[10px] text-zinc-500 flex items-center justify-between pt-1">
        <span>You may withdraw your consent at any time via the Privacy & Rights menu.</span>
        <span>Notice Version: DPDP-2026.1</span>
      </div>
    </div>
  );
};
