export const CONSENT_STORAGE_KEY = "qaphub_privacy_consent_v1";
export const CONSENT_UPDATED_EVENT = "qaphub-consent-updated";
export const OPEN_CONSENT_EVENT = "qaphub-open-consent";

export interface PrivacyConsent {
  version: 1;
  updatedAt: string;
  essential: true;
  localAnalytics: boolean;
  externalNews: boolean;
}

const KNOWN_LOCAL_KEYS = [
  CONSENT_STORAGE_KEY,
  "qap_shift_config_v3",
  "qaphub_procedimentos_v1",
  "qaphub_proc_usage_v1",
  "axys_link_clicks",
  "qaphub_announcement",
  "qaphub_custom_links",
] as const;

export const getPrivacyConsent = (): PrivacyConsent | null => {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<PrivacyConsent>;
    if (
      parsed &&
      parsed.version === 1 &&
      typeof parsed.localAnalytics === "boolean" &&
      typeof parsed.externalNews === "boolean"
    ) {
      return {
        version: 1,
        updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
        essential: true,
        localAnalytics: parsed.localAnalytics,
        externalNews: parsed.externalNews,
      };
    }
  } catch {
    return null;
  }

  return null;
};

export const savePrivacyConsent = (prefs: {
  localAnalytics: boolean;
  externalNews: boolean;
}): PrivacyConsent => {
  const next: PrivacyConsent = {
    version: 1,
    updatedAt: new Date().toISOString(),
    essential: true,
    localAnalytics: prefs.localAnalytics,
    externalNews: prefs.externalNews,
  };

  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    if (!prefs.localAnalytics) {
      localStorage.removeItem("axys_link_clicks");
    }
    window.dispatchEvent(new Event(CONSENT_UPDATED_EVENT));
    window.dispatchEvent(new Event("storage"));
  } catch (e) {
    console.error("Failed to save privacy consent:", e);
  }

  return next;
};

export const hasLocalAnalyticsConsent = (): boolean =>
  getPrivacyConsent()?.localAnalytics === true;

export const hasExternalNewsConsent = (): boolean =>
  getPrivacyConsent()?.externalNews === true;

export const openConsentPreferences = (): void => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
};

export const clearAllLocalData = (): void => {
  if (typeof window === "undefined") return;

  try {
    for (const key of KNOWN_LOCAL_KEYS) {
      localStorage.removeItem(key);
    }
    sessionStorage.removeItem("qaphub_announcement_closed");
    window.dispatchEvent(new Event(CONSENT_UPDATED_EVENT));
    window.dispatchEvent(new Event("storage"));
  } catch (e) {
    console.error("Failed to clear local data:", e);
  }
};
