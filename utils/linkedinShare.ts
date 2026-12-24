const MOBILE_USER_AGENT = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;

export const linkedInWebShareUrl = (url: string): string =>
  `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

export const linkedInComposerUrl = (url: string, title: string): string =>
  `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(`${title}\n${url}`)}`;

const linkedInAppShareUrl = (url: string, title: string): string =>
  `linkedin://shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;

const linkedInAndroidIntentUrl = (url: string, title: string): string => {
  const composerUrl = linkedInComposerUrl(url, title);
  const text = encodeURIComponent(`${title}\n${url}`);
  return `intent://www.linkedin.com/feed/?shareActive=true&text=${text}#Intent;scheme=https;package=com.linkedin.android;S.browser_fallback_url=${encodeURIComponent(composerUrl)};end`;
};

export const isMobileDevice = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  const userAgent = navigator.userAgent || '';
  return MOBILE_USER_AGENT.test(userAgent) || (/Macintosh/i.test(userAgent) && navigator.maxTouchPoints > 1);
};

const isAndroidDevice = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  return /android/i.test(navigator.userAgent || '');
};

const shareWithNativeSheet = async (url: string, title: string, webUrl: string): Promise<void> => {
  try {
    await navigator.share({ title, text: title, url });
  } catch (error) {
    if ((error as DOMException)?.name !== 'AbortError') {
      window.location.href = webUrl;
    }
  }
};

const openAppWithFallback = (appUrl: string, webUrl: string): void => {
  let appOpened = false;
  const markAppOpened = () => {
    if (document.hidden) appOpened = true;
  };

  document.addEventListener('visibilitychange', markAppOpened);
  window.setTimeout(() => {
    document.removeEventListener('visibilitychange', markAppOpened);
    if (!appOpened && !document.hidden) {
      window.location.href = webUrl;
    }
  }, 1200);

  window.location.href = appUrl;
};

/**
 * On mobile, try the LinkedIn app directly. Android uses an intent so the
 * installed app handles the share; iOS falls back to the native share sheet.
 * If the app is unavailable, the browser opens LinkedIn's composer with the
 * article title and URL already filled in.
 */
export const openLinkedInShare = (url: string, title: string): boolean => {
  if (typeof window === 'undefined' || !isMobileDevice()) return false;

  const composerUrl = linkedInComposerUrl(url, title);

  if (isAndroidDevice()) {
    openAppWithFallback(linkedInAndroidIntentUrl(url, title), composerUrl);
    return true;
  }

  if (typeof navigator.share === 'function') {
    void shareWithNativeSheet(url, title, composerUrl);
    return true;
  }

  openAppWithFallback(linkedInAppShareUrl(url, title), composerUrl);
  return true;
};
