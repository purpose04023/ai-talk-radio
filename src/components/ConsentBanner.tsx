import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Settings2, X, Check, Cookie, ExternalLink } from 'lucide-react';
import { saveConsentRecord, getLatestConsent, ConsentRecord } from '../lib/clientDb';

interface ConsentBannerProps {
  onOpenPrivacyNotice: () => void;
  onOpenDataRights: () => void;
}

export const ConsentBanner: React.FC<ConsentBannerProps> = ({
  onOpenPrivacyNotice,
  onOpenDataRights,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [analyticsConsent, setAnalyticsConsent] = useState(false);

  useEffect(() => {
    const checkConsent = async () => {
      try {
        const stored = localStorage.getItem('dpdp_cookie_consent_v1');
        if (!stored) {
          const latest = await getLatestConsent();
          if (!latest) {
            setIsVisible(true);
          }
        }
      } catch (err) {
        setIsVisible(true);
      }
    };
    checkConsent();
  }, []);

  const handleAcceptAll = async () => {
    const record: ConsentRecord = {
      id: `consent-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
      timestamp: new Date().toISOString(),
      noticeVersion: "DPDP-2026.1",
      purposes: {
        aiProcessing: true,
        accountQuota: true,
        cloudSharing: true,
        analytics: true,
      },
      withdrawn: false,
    };
    await saveConsentRecord(record);
    localStorage.setItem('dpdp_cookie_consent_v1', JSON.stringify({ analytics: true, timestamp: Date.now() }));
    setIsVisible(false);
  };

  const handleAcceptEssential = async () => {
    const record: ConsentRecord = {
      id: `consent-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
      timestamp: new Date().toISOString(),
      noticeVersion: "DPDP-2026.1",
      purposes: {
        aiProcessing: true,
        accountQuota: true,
        cloudSharing: false,
        analytics: false,
      },
      withdrawn: false,
    };
    await saveConsentRecord(record);
    localStorage.setItem('dpdp_cookie_consent_v1', JSON.stringify({ analytics: false, timestamp: Date.now() }));
    setIsVisible(false);
  };

  const handleSaveCustom = async () => {
    const record: ConsentRecord = {
      id: `consent-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
      timestamp: new Date().toISOString(),
      noticeVersion: "DPDP-2026.1",
      purposes: {
        aiProcessing: true,
        accountQuota: true,
        cloudSharing: false,
        analytics: analyticsConsent,
      },
      withdrawn: false,
    };
    await saveConsentRecord(record);
    localStorage.setItem('dpdp_cookie_consent_v1', JSON.stringify({ analytics: analyticsConsent, timestamp: Date.now() }));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-xl bg-zinc-950/95 backdrop-blur-2xl border border-white/15 rounded-3xl p-5 md:p-6 shadow-[0_10px_50px_rgba(0,0,0,0.8)] z-50 text-white font-sans text-xs space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <Cookie className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
                <span>Privacy & Consent Preferences</span>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 font-mono px-2 py-0.5 rounded-full">
                  DPDP Act (India)
                </span>
              </h4>
              <p className="text-[11px] text-zinc-400">
                We process your data transparently in accordance with the Digital Personal Data Protection Act, 2023.
              </p>
            </div>
          </div>
          <button
            onClick={handleAcceptEssential}
            className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            title="Dismiss with Essential only"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-zinc-300 text-[11px] leading-relaxed">
          We use strictly essential local storage to save your shows offline and enforce fair usage quotas. Non-essential analytical telemetry is disabled by default unless you opt in.
        </p>

        {showCustomize ? (
          <div className="bg-white/5 rounded-2xl p-3.5 space-y-3 border border-white/5">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-semibold text-white text-[11px]">Strictly Essential Storage</span>
                <p className="text-[10px] text-zinc-400">Required for radio playback, offline show caching, and authentication.</p>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold uppercase bg-emerald-500/10 px-2 py-0.5 rounded">Always Active</span>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-2.5">
              <div>
                <span className="font-semibold text-white text-[11px]">Performance & Telemetry</span>
                <p className="text-[10px] text-zinc-400">Anonymous metrics to monitor generation latency and reliability.</p>
              </div>
              <input
                type="checkbox"
                checked={analyticsConsent}
                onChange={(e) => setAnalyticsConsent(e.target.checked)}
                className="w-4 h-4 rounded border-zinc-700 bg-zinc-800 text-blue-500 focus:ring-blue-400 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={handleSaveCustom}
                className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold transition-all cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-white/5">
          <div className="flex items-center gap-3 text-[11px]">
            <button
              type="button"
              onClick={onOpenPrivacyNotice}
              className="text-zinc-400 hover:text-blue-400 transition-colors underline underline-offset-2 cursor-pointer"
            >
              Privacy Notice
            </button>
            <button
              type="button"
              onClick={onOpenDataRights}
              className="text-zinc-400 hover:text-blue-400 transition-colors underline underline-offset-2 cursor-pointer"
            >
              Exercise Data Rights
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCustomize(!showCustomize)}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 text-[11px] font-semibold border border-white/5 transition-all cursor-pointer"
            >
              {showCustomize ? 'Hide Options' : 'Customize'}
            </button>
            <button
              type="button"
              onClick={handleAcceptEssential}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold border border-white/10 transition-all cursor-pointer"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-[11px] font-bold shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
            >
              Accept All
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
