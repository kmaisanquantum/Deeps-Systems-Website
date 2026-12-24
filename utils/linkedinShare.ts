const MOBILE_USER_AGENT = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;

export const linkedInWebShareUrl = (url: string): string =>
  `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

const linkedInAppShareUrl = (url: string, title: string): string =>
  `linkedin://shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;

export const isMobileDevice = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  const userAgent = navigator.userAgent || '';
  return MOBILE_USER_AGENT.test(userAgent) || (/Macintosh/i.test(userAgent) && navigator.maxTouchPoints > 1);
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

/**
 * On mobile, hand off to the device share sheet so LinkedIn can be selected,
 * then try the LinkedIn app deep link if native sharing is unavailable.
 * Desktop keeps the normal web share link.
 */
export const openLinkedInShare = (url: string, title: string): boolean => {
  if (typeof window === 'undefined' || !isMobileDevice()) return false;

  const webUrl = linkedInWebShareUrl(url);

  if (typeof navigator.share === 'function') {
    void shareWithNativeSheet(url, title, webUrl);
    return true;
  }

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

  window.location.href = linkedInAppShareUrl(url, title);
  return true;
};
