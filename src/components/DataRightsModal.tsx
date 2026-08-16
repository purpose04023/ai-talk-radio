import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldAlert, Download, Trash2, UserCheck, RefreshCw, FileText,
  CheckCircle2, AlertTriangle, X, Send, User, Mail, HelpCircle, UserPlus, LogOut
} from 'lucide-react';
import {
  saveDataRightsRequest, getDataRightsRequests, exportAllUserData, clearAllUserData,
  withdrawAllConsent, getLatestConsent, ConsentRecord, DataRightsRequest
} from '../lib/clientDb';

interface DataRightsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser?: { displayName?: string | null; email?: string | null; uid?: string } | null;
  onSignOut?: () => void;
}

export const DataRightsModal: React.FC<DataRightsModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onSignOut,
}) => {
  const [activeTab, setActiveTab] = useState<'access' | 'correction' | 'erasure' | 'nomination' | 'withdraw' | 'grievance'>('access');
  const [pastRequests, setPastRequests] = useState<DataRightsRequest[]>([]);
  const [latestConsent, setLatestConsent] = useState<ConsentRecord | null>(null);

  // Form states
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [details, setDetails] = useState('');
  const [nomineeName, setNomineeName] = useState('');
  const [nomineeEmail, setNomineeEmail] = useState('');
  const [nomineeRelationship, setNomineeRelationship] = useState('');
  
  // Status message
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadData();
      if (currentUser?.email) {
        setEmail(currentUser.email);
      }
      if (currentUser?.displayName) {
        setName(currentUser.displayName);
      }
    }
  }, [isOpen, currentUser]);

  const loadData = async () => {
    const reqs = await getDataRightsRequests();
    setPastRequests(reqs);
    const consent = await getLatestConsent();
    setLatestConsent(consent);
  };

  const handleExportData = async () => {
    try {
      setIsProcessing(true);
      const data = await exportAllUserData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `radio-agent-data-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setStatusMessage({
        type: 'success',
        text: 'Data export downloaded successfully. This package contains all your stored broadcasts, prompts, and consent history.',
      });
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: `Failed to export data: ${err.message || err}`,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleEraseAllData = async () => {
    if (!window.confirm("ARE YOU ABSOLUTELY SURE? This will permanently delete all your generated radio shows, prompt history, transcripts, and consent records from local IndexedDB and log you out. This action cannot be undone.")) {
      return;
    }

    try {
      setIsProcessing(true);
      await clearAllUserData();
      
      // Also log the erasure request
      const req: DataRightsRequest = {
        id: `dpr-${Date.now()}`,
        type: 'erasure',
        status: 'fulfilled',
        submittedAt: new Date().toISOString(),
        userEmail: email || 'anonymous@local',
        userName: name || 'Anonymous',
        details: 'User initiated complete local data erasure under Section 12 of DPDP Act 2023.',
      };
      await saveDataRightsRequest(req);

      if (onSignOut) {
        onSignOut();
      }

      setStatusMessage({
        type: 'success',
        text: 'All personal data and shows have been successfully erased from your local database.',
      });
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: `Erasure failed: ${err.message || err}`,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleWithdrawConsent = async () => {
    try {
      setIsProcessing(true);
      await withdrawAllConsent(details || "User exercised Right to Withdraw Consent under Section 6(4) of DPDP Act");
      
      const req: DataRightsRequest = {
        id: `dpr-${Date.now()}`,
        type: 'consent_withdrawal',
        status: 'fulfilled',
        submittedAt: new Date().toISOString(),
        userEmail: email || 'anonymous@local',
        userName: name || 'Anonymous',
        details: details || 'Consent withdrawn for all optional and AI processing categories.',
      };
      await saveDataRightsRequest(req);
      await loadData();

      setStatusMessage({
        type: 'success',
        text: 'Your consent has been successfully withdrawn. Future AI generation will require renewed affirmative consent.',
      });
      setDetails('');
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: `Withdrawal failed: ${err.message || err}`,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setStatusMessage({ type: 'error', text: 'Please enter your email address.' });
      return;
    }

    try {
      setIsProcessing(true);
      const req: DataRightsRequest = {
        id: `dpr-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        type: activeTab,
        status: 'pending',
        submittedAt: new Date().toISOString(),
        userEmail: email,
        userName: name,
        details,
        nomineeName: activeTab === 'nomination' ? nomineeName : undefined,
        nomineeEmail: activeTab === 'nomination' ? nomineeEmail : undefined,
        nomineeRelationship: activeTab === 'nomination' ? nomineeRelationship : undefined,
      };

      await saveDataRightsRequest(req);
      await loadData();

      setStatusMessage({
        type: 'success',
        text: `Your ${activeTab.toUpperCase()} request (ID: ${req.id}) has been recorded. Our Grievance Officer will review and fulfill your request within 30 days as prescribed by the DPDP Act.`,
      });
      setDetails('');
      setNomineeName('');
      setNomineeEmail('');
      setNomineeRelationship('');
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: `Request submission failed: ${err.message || err}`,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 z-50 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", duration: 0.4 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl bg-zinc-950/95 border border-white/15 rounded-[2.5rem] p-6 md:p-8 space-y-6 shadow-[0_0_80px_rgba(0,0,0,0.9)] relative overflow-y-auto max-h-[90vh] text-left text-white font-sans text-xs"
        >
          {/* Header */}
          <div className="flex justify-between items-center border-b border-white/10 pb-4 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-black tracking-tight text-white flex items-center gap-2">
                  <span>Data Principal Rights Portal</span>
                  <span className="text-[11px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    DPDP Act (India)
                  </span>
                </h3>
                <p className="text-zinc-400 text-xs mt-0.5">
                  Exercise your statutory data rights under Sections 11–14 of the Digital Personal Data Protection Act, 2023.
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

          {/* Navigation Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/5">
            {[
              { id: 'access', label: '1. Access & Export', icon: Download },
              { id: 'correction', label: '2. Correction', icon: RefreshCw },
              { id: 'erasure', label: '3. Erasure', icon: Trash2 },
              { id: 'nomination', label: '4. Nomination', icon: UserPlus },
              { id: 'withdraw', label: '5. Withdraw Consent', icon: AlertTriangle },
              { id: 'grievance', label: '6. Grievance', icon: HelpCircle },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    setStatusMessage(null);
                  }}
                  className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl text-[11px] font-bold transition-all gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Status Message Notification */}
          {statusMessage && (
            <div
              className={`p-4 rounded-2xl border flex items-start gap-3 text-xs leading-relaxed ${
                statusMessage.type === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              }`}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              )}
              <div className="flex-1">{statusMessage.text}</div>
            </div>
          )}

          {/* Tab 1: Access & Export */}
          {activeTab === 'access' && (
            <div className="space-y-5 bg-white/[0.02] border border-white/5 rounded-3xl p-6">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Download className="w-4 h-4 text-blue-400" />
                  <span>Right to Access Information & Data Portability (Section 11)</span>
                </h4>
                <p className="text-zinc-400 text-xs">
                  You have the statutory right to receive a summary of your personal data processed by radio.agent and the identities of third-party data processors.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                    Processed Data Categories
                  </span>
                  <ul className="space-y-1 text-zinc-300 text-xs list-disc pl-4">
                    <li>Google Identity (Full Name, Email, Profile Picture URL, Firebase UID)</li>
                    <li>Broadcast Prompts, Topic Queries, and Custom Parameters</li>
                    <li>Uploaded Source Documents (PDF, PPTX, TXT, MD)</li>
                    <li>Synthesized Audio Feeds, Outlines & Transcripts</li>
                    <li>Hashed daily usage quota tracking cache</li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">
                    Authorized Third-Party Processors
                  </span>
                  <ul className="space-y-1 text-zinc-300 text-xs list-disc pl-4">
                    <li><strong>Google Firebase</strong> (Authentication & Token Verification)</li>
                    <li><strong>Google Gemini API</strong> (LLM Script & Vocal Synthesis)</li>
                    <li><strong>Google Cloud Storage</strong> (Encrypted Cloud Sharing Storage)</li>
                    <li><strong>Hacker News / GitHub</strong> (Public Research Scraping)</li>
                  </ul>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/5">
                <div>
                  <span className="font-semibold text-white">Download Complete Personal Data File (JSON)</span>
                  <p className="text-[11px] text-zinc-400">Instant export of all your local broadcasts, settings, and consent history.</p>
                </div>
                <button
                  type="button"
                  onClick={handleExportData}
                  disabled={isProcessing}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-blue-500/20 cursor-pointer transition-all disabled:opacity-50"
                >
                  <Download className="w-4 h-4" />
                  <span>{isProcessing ? 'Exporting...' : 'Export My Data Bundle'}</span>
                </button>
              </div>
            </div>
          )}

          {/* Tab 2: Correction & Updating */}
          {activeTab === 'correction' && (
            <form onSubmit={handleSubmitRequest} className="space-y-4 bg-white/[0.02] border border-white/5 rounded-3xl p-6">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-purple-400" />
                  <span>Right to Correction & Updating of Personal Data (Section 12)</span>
                </h4>
                <p className="text-zinc-400 text-xs">
                  Request correction of inaccurate personal data, completion of incomplete records, or updates to your registered identity details.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-zinc-300">Your Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Jane Doe"
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-zinc-300">Your Registered Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g., user@example.com"
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-zinc-300">Details of Inaccuracies / Requested Updates *</label>
                <textarea
                  required
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Specify which data items are inaccurate and provide the correct/updated information..."
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500 leading-relaxed font-sans"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-purple-500/20 cursor-pointer transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Correction Request</span>
                </button>
              </div>
            </form>
          )}

          {/* Tab 3: Erasure / Forget Me */}
          {activeTab === 'erasure' && (
            <div className="space-y-5 bg-white/[0.02] border border-rose-500/20 rounded-3xl p-6">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-rose-400 flex items-center gap-2">
                  <Trash2 className="w-4 h-4" />
                  <span>Right to Erasure / "Right to be Forgotten" (Section 12)</span>
                </h4>
                <p className="text-zinc-400 text-xs">
                  Under Section 12 of the DPDP Act, you can request complete erasure of your personal data when it is no longer necessary for the purpose for which it was processed.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-200 text-xs space-y-2">
                <div className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span>Permanent Erasure Scope</span>
                </div>
                <p className="leading-relaxed text-[11px] text-zinc-300">
                  Clicking "Erase All My Data Now" will immediately purge all local IndexedDB shows, prompt history, transcripts, and consent records, and terminate your active session. If you have published shows on Google Cloud Storage, our Grievance Officer will delete cloud records within statutory timelines.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/5">
                <span className="text-xs text-zinc-400">
                  Tip: Download your data backup before initiating erasure.
                </span>
                <button
                  type="button"
                  onClick={handleEraseAllData}
                  disabled={isProcessing}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-rose-500/30 cursor-pointer transition-all disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Erase All My Data Now</span>
                </button>
              </div>
            </div>
          )}

          {/* Tab 4: Right of Nomination */}
          {activeTab === 'nomination' && (
            <form onSubmit={handleSubmitRequest} className="space-y-4 bg-white/[0.02] border border-white/5 rounded-3xl p-6">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <UserPlus className="w-4 h-4 text-emerald-400" />
                  <span>Right of Nomination (Section 14 DPDP Act 2023)</span>
                </h4>
                <p className="text-zinc-400 text-xs">
                  You have the right to nominate an individual who, in the event of your death or incapacity, shall exercise your rights as a Data Principal under the DPDP Act.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-zinc-300">Your Registered Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@example.com"
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-zinc-300">Nominee's Full Legal Name *</label>
                  <input
                    type="text"
                    required
                    value={nomineeName}
                    onChange={(e) => setNomineeName(e.target.value)}
                    placeholder="e.g., Alex Doe"
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-zinc-300">Nominee's Email Address *</label>
                  <input
                    type="email"
                    required
                    value={nomineeEmail}
                    onChange={(e) => setNomineeEmail(e.target.value)}
                    placeholder="nominee@example.com"
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-zinc-300">Relationship to Data Principal *</label>
                  <input
                    type="text"
                    required
                    value={nomineeRelationship}
                    onChange={(e) => setNomineeRelationship(e.target.value)}
                    placeholder="e.g., Spouse, Sibling, Legal Heir"
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-zinc-300">Additional Instructions / Identification Notes</label>
                <textarea
                  rows={2}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Optional verification details..."
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-500 font-sans"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer transition-all disabled:opacity-50"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Register Nominee</span>
                </button>
              </div>
            </form>
          )}

          {/* Tab 5: Withdraw Consent */}
          {activeTab === 'withdraw' && (
            <div className="space-y-5 bg-white/[0.02] border border-amber-500/20 rounded-3xl p-6">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-amber-400 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Right to Withdraw Consent (Section 6(4) DPDP Act 2023)</span>
                </h4>
                <p className="text-zinc-400 text-xs">
                  You may withdraw your consent for any or all processing purposes at any time. Withdrawal does not affect the legality of processing done prior to withdrawal.
                </p>
              </div>

              {latestConsent && (
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-300">
                    Current Active Consent Status
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>Status: <span className={latestConsent.withdrawn ? "text-rose-400 font-bold" : "text-emerald-400 font-bold"}>{latestConsent.withdrawn ? "WITHDRAWN" : "ACTIVE"}</span></div>
                    <div>Notice Version: <span className="text-zinc-400 font-mono">{latestConsent.noticeVersion}</span></div>
                    <div>Recorded: <span className="text-zinc-400">{new Date(latestConsent.timestamp).toLocaleString()}</span></div>
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-zinc-300">Reason for Withdrawal (Optional)</label>
                <textarea
                  rows={2}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us why you are withdrawing consent..."
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500 font-sans"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleWithdrawConsent}
                  disabled={isProcessing}
                  className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer transition-all disabled:opacity-50"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>Withdraw All Consent Now</span>
                </button>
              </div>
            </div>
          )}

          {/* Tab 6: Grievance Redressal */}
          {activeTab === 'grievance' && (
            <form onSubmit={handleSubmitRequest} className="space-y-4 bg-white/[0.02] border border-white/5 rounded-3xl p-6">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-blue-400" />
                  <span>Grievance Redressal & Complaint Submission (Section 13)</span>
                </h4>
                <p className="text-zinc-400 text-xs">
                  If you have concerns regarding data protection, consent misuse, or rights fulfillment, submit your grievance directly to our designated Data Protection Officer.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-xs space-y-1 text-zinc-300">
                <div className="font-bold text-blue-300">Designated Grievance Officer:</div>
                <div>Name: <strong>Sudheendra Sripada</strong> (Data Protection & Grievance Redressal Officer)</div>
                <div>Email: <code className="text-blue-300">privacy@radio.agent</code> / <code className="text-blue-300">choppasreepada@gmail.com</code></div>
                <div>Address: Bangalore, Karnataka, India</div>
                <div>Statutory Response SLA: Maximum 30 calendar days</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-zinc-300">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-zinc-300">Your Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@example.com"
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-zinc-300">Nature and Description of Grievance *</label>
                <textarea
                  required
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe the issue, dates, affected broadcasts, or unfulfilled requests..."
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500 font-sans leading-relaxed"
                />
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-[11px] text-zinc-500">
                  Unresolved grievances may be escalated to the Data Protection Board of India.
                </span>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-blue-500/20 cursor-pointer transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Formal Grievance</span>
                </button>
              </div>
            </form>
          )}

          {/* History of Submitted Requests */}
          {pastRequests.length > 0 && (
            <div className="space-y-2 border-t border-white/10 pt-4">
              <h5 className="font-bold text-white text-xs uppercase tracking-wider">
                Your Logged Data Rights Requests ({pastRequests.length})
              </h5>
              <div className="max-h-36 overflow-y-auto space-y-1.5 pr-2">
                {pastRequests.map((req) => (
                  <div key={req.id} className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-[11px]">
                    <div>
                      <span className="font-bold text-blue-400 uppercase mr-2">[{req.type}]</span>
                      <span className="text-zinc-300">{req.details.substring(0, 60)}...</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-zinc-500 font-mono text-[10px]">{new Date(req.submittedAt).toLocaleDateString()}</span>
                      <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                        {req.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
