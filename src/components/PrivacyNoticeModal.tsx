import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Shield, FileText, HelpCircle, X, ExternalLink, Globe, Scale, AlertCircle } from 'lucide-react';

interface PrivacyNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'privacy' | 'terms';
  onOpenDataRights?: () => void;
}

export const PrivacyNoticeModal: React.FC<PrivacyNoticeModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'privacy',
  onOpenDataRights,
}) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms'>(initialTab);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 z-50 overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", duration: 0.4 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl bg-zinc-950/95 border border-white/15 rounded-[2.5rem] p-6 md:p-10 space-y-6 shadow-[0_0_80px_rgba(0,0,0,0.9)] relative overflow-y-auto max-h-[90vh] text-left text-white font-sans text-xs"
        >
          {/* Header */}
          <div className="flex justify-between items-center border-b border-white/10 pb-4 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
                  <span>{activeTab === 'privacy' ? 'Privacy Notice' : 'Terms of Service'}</span>
                  <span className="text-[11px] bg-blue-500/20 text-blue-300 font-mono px-2.5 py-0.5 rounded-full lowercase font-normal">
                    DPDP Act (India) 2023 Compliant
                  </span>
                </h3>
                <p className="text-zinc-400 text-xs mt-0.5">
                  Notice under Section 5 & Terms under Section 15 of Digital Personal Data Protection Act, 2023
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/60 hover:text-white hover:bg-white/10 transition-all text-xs font-bold px-3 py-1.5 rounded-xl border border-white/10 cursor-pointer"
            >
              Close
            </button>
          </div>

          {/* Legal Review Disclaimer Alert */}
          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
            <span>
              <strong>[PENDING LEGAL REVIEW]:</strong> This privacy notice and terms have been drafted in compliance with the Digital Personal Data Protection Act, 2023 (India) and are subject to formal legal counsel sign-off.
            </span>
          </div>

          {/* Tab Switcher */}
          <div className="flex gap-2 border-b border-white/10 pb-2">
            <button
              type="button"
              onClick={() => setActiveTab('privacy')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'privacy'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Privacy Notice (Section 5 DPDP Act)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('terms')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'terms'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Terms of Service & Data Protection Clauses
            </button>
          </div>

          {/* Content Area */}
          <div className="space-y-6 overflow-y-auto pr-2 text-zinc-300 text-xs md:text-sm leading-relaxed font-sans font-medium">
            {activeTab === 'privacy' && (
              <div className="space-y-5">
                <section className="space-y-2">
                  <h4 className="font-bold text-white text-sm">1. Introduction & Statutory Context</h4>
                  <p>
                    This Privacy Notice is issued by <strong>radio.agent</strong> in compliance with <strong>Section 5 of the Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> of the Republic of India. We act as a <strong>Data Fiduciary</strong> in relation to the personal data collected and processed via this service.
                  </p>
                </section>

                <section className="space-y-3">
                  <h4 className="font-bold text-white text-sm">2. Personal Data Collected & Purposes of Processing</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border border-white/10 rounded-xl overflow-hidden">
                      <thead className="bg-white/5 text-white font-bold border-b border-white/10">
                        <tr>
                          <th className="p-2.5">Category of Personal Data</th>
                          <th className="p-2.5">Specific Purpose of Processing</th>
                          <th className="p-2.5">Lawful Basis (DPDP Act)</th>
                          <th className="p-2.5">Retention Period</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-zinc-300">
                        <tr>
                          <td className="p-2.5 font-semibold text-white">Google OAuth Profile (Name, Email, Profile Picture, UID)</td>
                          <td className="p-2.5">User authentication, session maintenance, daily quota threshold tracking.</td>
                          <td className="p-2.5">Consent (Sec 6) / Legitimate Use</td>
                          <td className="p-2.5">Duration of active account + 30 days post-deletion.</td>
                        </tr>
                        <tr>
                          <td className="p-2.5 font-semibold text-white">Broadcast Prompts, Topics & Custom Scripts</td>
                          <td className="p-2.5">Feeding into LLM agent to outline, draft scripts, and structure radio broadcasts.</td>
                          <td className="p-2.5">Consent (Sec 6)</td>
                          <td className="p-2.5">Stored locally in browser IndexedDB; erased upon user request.</td>
                        </tr>
                        <tr>
                          <td className="p-2.5 font-semibold text-white">Uploaded Research Documents (PDF, PPTX, TXT, MD)</td>
                          <td className="p-2.5">Extracting source material text via Gemini Vision/Multimodal API for research.</td>
                          <td className="p-2.5">Consent (Sec 6)</td>
                          <td className="p-2.5">Processed ephemerally in server memory; not persisted permanently on server disk.</td>
                        </tr>
                        <tr>
                          <td className="p-2.5 font-semibold text-white">Synthesized Audio & Transcripts (Shared Shows)</td>
                          <td className="p-2.5">Public streaming and cloud sharing when explicitly requested by user.</td>
                          <td className="p-2.5">Explicit Consent (Sec 6)</td>
                          <td className="p-2.5">Stored on Google Cloud Storage until deleted by user or expired under lifecycle policy (90 days).</td>
                        </tr>
                        <tr>
                          <td className="p-2.5 font-semibold text-white">Consent Logs (ID, Timestamp, Purposes, Status)</td>
                          <td className="p-2.5">Statutory demonstration of valid consent under Section 6 of DPDP Act.</td>
                          <td className="p-2.5">Legal Obligation (Sec 6(10))</td>
                          <td className="p-2.5">Retained for audit trail compliance.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-white text-sm">3. Third-Party Data Processors</h4>
                  <p>
                    In order to render our synthetic audio broadcasts, we engage the following vetted Data Processors under strict data protection obligations:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-zinc-400">
                    <li><strong>Google Firebase</strong> (Identity authentication and token verification).</li>
                    <li><strong>Google Gemini API</strong> (Server-side LLM script generation and multimodal document parsing).</li>
                    <li><strong>Google Cloud Storage (GCS)</strong> (Encrypted cloud storage for shared audio broadcasts and cover art).</li>
                    <li><strong>Hacker News & GitHub APIs</strong> (Public data querying for automated news roundups).</li>
                  </ul>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-white text-sm">4. Rights of the Data Principal (Sections 11–14)</h4>
                  <p>
                    Under the DPDP Act 2023, you are endowed with the following statutory rights, accessible directly via our <button type="button" onClick={() => { onClose(); onOpenDataRights && onOpenDataRights(); }} className="text-blue-400 underline font-bold cursor-pointer">Data Rights Portal</button>:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-zinc-400">
                    <li><strong>Right to Access Information (Section 11):</strong> Right to obtain a summary of personal data being processed and identities of all third parties shared with.</li>
                    <li><strong>Right to Correction & Erasure (Section 12):</strong> Right to correct inaccurate data and erase data that is no longer necessary.</li>
                    <li><strong>Right of Grievance Redressal (Section 13):</strong> Right to have grievances addressed by our Grievance Officer within 30 days.</li>
                    <li><strong>Right of Nomination (Section 14):</strong> Right to nominate a representative to exercise rights in the event of death or incapacity.</li>
                    <li><strong>Right to Withdraw Consent (Section 6(4)):</strong> Right to withdraw consent as easily as it was given.</li>
                  </ul>
                </section>

                <section className="space-y-2 bg-white/5 p-4 rounded-2xl border border-white/10">
                  <h4 className="font-bold text-white text-sm">5. Grievance Redressal Officer & Contact Information</h4>
                  <p className="text-zinc-300">
                    For any grievances, privacy queries, or rights requests, you may contact our designated Grievance Officer:
                  </p>
                  <div className="space-y-1 text-xs text-zinc-300 font-mono pt-1">
                    <div><strong>Name:</strong> Sudheendra Sripada</div>
                    <div><strong>Designation:</strong> Data Protection & Grievance Redressal Officer</div>
                    <div><strong>Email:</strong> <a href="mailto:privacy@radio.agent" className="text-blue-400 underline">privacy@radio.agent</a> / <a href="mailto:choppasreepada@gmail.com" className="text-blue-400 underline">choppasreepada@gmail.com</a></div>
                    <div><strong>Address:</strong> Bangalore, Karnataka, India</div>
                    <div><strong>Response Turnaround:</strong> Maximum 30 calendar days</div>
                  </div>
                  <p className="text-[11px] text-zinc-400 pt-1">
                    If your grievance is not resolved satisfactorily within 30 days, you have the statutory right to file an appeal/complaint before the <strong>Data Protection Board of India (DPBI)</strong>.
                  </p>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-white text-sm">6. Multilingual Notice Accessibility (Schedule 8 Notice)</h4>
                  <p className="text-zinc-400 text-xs">
                    In accordance with Section 5(3) of the DPDP Act 2023, you have the option to view this notice or access communications in English or any of the 22 languages specified in the <strong>Eighth Schedule to the Constitution of India</strong> (including Hindi, Bengali, Telugu, Marathi, Tamil, Urdu, Gujarati, Kannada, Malayalam, Odia, Punjabi, Assamese, etc.). Please contact our Grievance Officer if you require this notice in an alternate Eighth Schedule language.
                  </p>
                </section>
              </div>
            )}

            {activeTab === 'terms' && (
              <div className="space-y-5">
                <section className="space-y-2">
                  <h4 className="font-bold text-white text-sm">1. Acceptance of Terms</h4>
                  <p>
                    By accessing or using <strong>radio.agent</strong>, you agree to be bound by these Terms of Service and all applicable laws of India, including the Digital Personal Data Protection Act, 2023.
                  </p>
                </section>

                <section className="space-y-2 bg-white/5 p-4 rounded-2xl border border-white/10">
                  <h4 className="font-bold text-white text-sm">2. Duties of the Data Principal (Section 15 DPDP Act 2023)</h4>
                  <p className="text-zinc-300">
                    Under Section 15 of the DPDP Act 2023, while using radio.agent, you agree to:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
                    <li>Comply with the provisions of all applicable laws for the time being in force while exercising rights.</li>
                    <li>Ensure not to impersonate another individual while providing personal data or creating accounts.</li>
                    <li>Ensure not to suppress any material information while providing personal data for any document or unique identifier issued by the State.</li>
                    <li>Ensure not to register a false or frivolous grievance or complaint with a Data Fiduciary or the Data Protection Board of India.</li>
                    <li>Furnish only such information as is verifiably authentic, true, and accurate when seeking correction or erasure of personal data.</li>
                  </ul>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-white text-sm">3. Permitted Use & Content Guidelines</h4>
                  <p>
                    You agree not to submit prompts, attach documents, or generate voice broadcasts that:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-zinc-400">
                    <li>Infringe upon intellectual property rights, copyrights, or trademarks of third parties.</li>
                    <li>Contain non-consensual personal data, defamatory material, or unlawful content under Indian laws.</li>
                    <li>Violate the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021.</li>
                  </ul>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-white text-sm">4. Limitation of Liability & Security Safeguards</h4>
                  <p>
                    We implement reasonable security safeguards under Section 8(5) of the DPDP Act to prevent personal data breaches. However, to the maximum extent permitted by applicable Indian law, radio.agent shall not be liable for indirect, incidental, or consequential damages resulting from unauthorized third-party interceptions beyond our reasonable technical safeguards.
                  </p>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-white text-sm">5. Governing Law & Dispute Resolution</h4>
                  <p>
                    These Terms shall be governed by and construed in accordance with the laws of the Republic of India. Any data protection dispute arising hereunder shall be subject to the exclusive jurisdiction of the <strong>Data Protection Board of India (DPBI)</strong> and appellate authorities under the DPDP Act 2023.
                  </p>
                </section>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-white/10 pt-4 flex flex-wrap justify-between items-center text-[10px] text-zinc-500 font-mono shrink-0">
            <span>DOCUMENT: DPDP-NOTICE-2026.1</span>
            <span>GRIEVANCE OFFICER: SUDHEENDRA SRIPADA (privacy@radio.agent)</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
