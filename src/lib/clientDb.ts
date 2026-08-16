const DB_NAME = "radio_gemini_db";
const STORE_NAME = "user_shows";
const CONFIG_STORE_NAME = "app_config";
const CONSENT_STORE_NAME = "consent_records";
const RIGHTS_STORE_NAME = "data_rights_requests";
const DB_VERSION = 3;

export interface ConsentRecord {
  id: string;
  userId?: string;
  userEmail?: string;
  timestamp: string;
  noticeVersion: string;
  purposes: {
    aiProcessing: boolean;      // Processing prompt & files via Gemini AI
    accountQuota: boolean;      // User account & daily usage quota tracking
    cloudSharing: boolean;      // Storing shared broadcasts on Google Cloud Storage
    analytics: boolean;         // Performance & usage analytics (non-essential)
  };
  withdrawn: boolean;
  withdrawnAt?: string;
  withdrawalReason?: string;
}

export interface DataRightsRequest {
  id: string;
  type: "access" | "correction" | "erasure" | "nomination" | "grievance" | "consent_withdrawal";
  status: "pending" | "processed" | "fulfilled";
  submittedAt: string;
  userEmail: string;
  userName?: string;
  details: string;
  nomineeName?: string;
  nomineeEmail?: string;
  nomineeRelationship?: string;
}

let dbPromise: Promise<IDBDatabase> | null = null;

function getDB(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      console.error("IndexedDB failed to open:", request.error);
      reject(request.error);
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "title" });
      }
      if (!db.objectStoreNames.contains(CONFIG_STORE_NAME)) {
        db.createObjectStore(CONFIG_STORE_NAME, { keyPath: "key" });
      }
      if (!db.objectStoreNames.contains(CONSENT_STORE_NAME)) {
        db.createObjectStore(CONSENT_STORE_NAME, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(RIGHTS_STORE_NAME)) {
        db.createObjectStore(RIGHTS_STORE_NAME, { keyPath: "id" });
      }
    };
  });

  return dbPromise;
}

export async function saveUserShow(show: any): Promise<void> {
  try {
    const db = await getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readwrite");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.put(show);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error("IndexedDB saveUserShow failed:", err);
  }
}

export async function getUserShows(): Promise<any[]> {
  try {
    const db = await getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readonly");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAll();

      request.onsuccess = () => {
        const shows = request.result || [];
        shows.sort((a, b) => {
          const dateA = new Date(a.date || 0).getTime();
          const dateB = new Date(b.date || 0).getTime();
          return dateB - dateA;
        });
        resolve(shows);
      };
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error("IndexedDB getUserShows failed:", err);
    return [];
  }
}

export async function deleteUserShow(title: string): Promise<void> {
  try {
    const db = await getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readwrite");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.delete(title);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error("IndexedDB deleteUserShow failed:", err);
  }
}

export async function savePromptState(prompt: string): Promise<void> {
  try {
    const db = await getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(CONFIG_STORE_NAME, "readwrite");
      const store = transaction.objectStore(CONFIG_STORE_NAME);
      const request = store.put({ key: "prompt", value: prompt });

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error("IndexedDB savePromptState failed:", err);
  }
}

export async function getPromptState(): Promise<string> {
  try {
    const db = await getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(CONFIG_STORE_NAME, "readonly");
      const store = transaction.objectStore(CONFIG_STORE_NAME);
      const request = store.get("prompt");

      request.onsuccess = () => {
        resolve(request.result ? request.result.value : "");
      };
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error("IndexedDB getPromptState failed:", err);
    return "";
  }
}

// DPDP Consent Records Storage
export async function saveConsentRecord(record: ConsentRecord): Promise<void> {
  try {
    const db = await getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(CONSENT_STORE_NAME, "readwrite");
      const store = transaction.objectStore(CONSENT_STORE_NAME);
      const request = store.put(record);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error("IndexedDB saveConsentRecord failed:", err);
  }
}

export async function getConsentRecords(): Promise<ConsentRecord[]> {
  try {
    const db = await getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(CONSENT_STORE_NAME, "readonly");
      const store = transaction.objectStore(CONSENT_STORE_NAME);
      const request = store.getAll();

      request.onsuccess = () => {
        const records = request.result || [];
        records.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        resolve(records);
      };
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error("IndexedDB getConsentRecords failed:", err);
    return [];
  }
}

export async function getLatestConsent(): Promise<ConsentRecord | null> {
  const records = await getConsentRecords();
  return records.length > 0 ? records[0] : null;
}

export async function withdrawAllConsent(reason?: string): Promise<void> {
  try {
    const latest = await getLatestConsent();
    if (latest) {
      latest.withdrawn = true;
      latest.withdrawnAt = new Date().toISOString();
      latest.withdrawalReason = reason || "User initiated withdrawal";
      latest.purposes = {
        aiProcessing: false,
        accountQuota: false,
        cloudSharing: false,
        analytics: false
      };
      await saveConsentRecord(latest);
    }
  } catch (err) {
    console.error("IndexedDB withdrawAllConsent failed:", err);
  }
}

// DPDP Data Rights Request Logging
export async function saveDataRightsRequest(req: DataRightsRequest): Promise<void> {
  try {
    const db = await getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(RIGHTS_STORE_NAME, "readwrite");
      const store = transaction.objectStore(RIGHTS_STORE_NAME);
      const request = store.put(req);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error("IndexedDB saveDataRightsRequest failed:", err);
  }
}

export async function getDataRightsRequests(): Promise<DataRightsRequest[]> {
  try {
    const db = await getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(RIGHTS_STORE_NAME, "readonly");
      const store = transaction.objectStore(RIGHTS_STORE_NAME);
      const request = store.getAll();

      request.onsuccess = () => {
        const reqs = request.result || [];
        reqs.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
        resolve(reqs);
      };
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error("IndexedDB getDataRightsRequests failed:", err);
    return [];
  }
}

// Complete Data Export (DPDP Section 11 Right to Access)
export async function exportAllUserData(): Promise<any> {
  const shows = await getUserShows();
  const prompt = await getPromptState();
  const consents = await getConsentRecords();
  const rightsRequests = await getDataRightsRequests();

  return {
    exportedAt: new Date().toISOString(),
    complianceFramework: "Digital Personal Data Protection Act, 2023 (India)",
    dataPrincipalSummary: {
      totalShowsCreated: shows.length,
      lastPromptSaved: prompt,
      totalConsentRecords: consents.length,
      activeConsent: consents.length > 0 ? consents[0] : null,
      rightsRequestsSubmitted: rightsRequests.length
    },
    shows,
    consents,
    rightsRequests
  };
}

// Complete Data Erasure (DPDP Section 12 Right to Erasure / Deletion)
export async function clearAllUserData(): Promise<void> {
  try {
    const db = await getDB();
    const storeNames = [STORE_NAME, CONFIG_STORE_NAME, CONSENT_STORE_NAME, RIGHTS_STORE_NAME];
    
    await Promise.all(
      storeNames.map((name) => {
        return new Promise<void>((resolve, reject) => {
          if (!db.objectStoreNames.contains(name)) {
            resolve();
            return;
          }
          const transaction = db.transaction(name, "readwrite");
          const store = transaction.objectStore(name);
          const req = store.clear();
          req.onsuccess = () => resolve();
          req.onerror = () => reject(req.error);
        });
      })
    );

    // Also clear localStorage and sessionStorage
    if (typeof window !== "undefined") {
      localStorage.clear();
      sessionStorage.clear();
    }
  } catch (err) {
    console.error("IndexedDB clearAllUserData failed:", err);
    throw err;
  }
}
