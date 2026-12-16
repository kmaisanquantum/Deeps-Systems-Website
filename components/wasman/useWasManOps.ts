import { useCallback, useEffect, useState } from 'react';
import { getApiUrl } from '../../utils/api';
import type {
  WasManAsset,
  WasManDashboard,
  WasManIncident,
  WasManOpsData,
  WasManSite,
} from './wasmanOpsTypes';

const API_ROOT = getApiUrl('/api/wasman');
const TOKEN_KEY = 'wasman.ops.token';
const OPERATOR_KEY = 'wasman.ops.operator';
const POLL_INTERVAL_MS = 20000;

interface Operator {
  name: string;
  role: string;
}

interface AuthResponse {
  token: string;
  expiresIn: number;
  operator: Operator;
  simulation: boolean;
}

interface AssetListResponse {
  assets: WasManAsset[];
  total: number;
}

interface IncidentListResponse {
  incidents: WasManIncident[];
  total: number;
}

interface SiteListResponse {
  sites: WasManSite[];
}

class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const readSession = (key: string): string | null => {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
};

const writeSession = (key: string, value: string) => {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // Session storage can be unavailable in privacy-restricted contexts.
  }
};

const removeSession = (key: string) => {
  try {
    sessionStorage.removeItem(key);
  } catch {
    // Ignore unavailable storage.
  }
};

async function requestJson<T>(path: string, token?: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_ROOT}${path}`, {
    ...init,
    cache: 'no-store',
    headers: {
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers || {}),
    },
  });

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (!response.ok) {
    const message =
      body && typeof body === 'object' && 'error' in body
        ? String((body as { error: unknown }).error)
        : `Request failed with status ${response.status}.`;
    throw new ApiError(message, response.status);
  }

  return body as T;
}

export function useWasManOps() {
  const [token, setToken] = useState<string | null>(() => readSession(TOKEN_KEY));
  const [operator, setOperator] = useState<Operator | null>(() => {
    const stored = readSession(OPERATOR_KEY);
    if (!stored) return null;
    try {
      return JSON.parse(stored) as Operator;
    } catch {
      return null;
    }
  });
  const [data, setData] = useState<WasManOpsData | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(token));
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const clearSession = useCallback((message?: string) => {
    removeSession(TOKEN_KEY);
    removeSession(OPERATOR_KEY);
    setToken(null);
    setOperator(null);
    setData(null);
    setLastUpdated(null);
    setIsLoading(false);
    setAuthError(message || null);
  }, []);

  const loadAll = useCallback(async (authToken: string) => {
    const [dashboard, assets, incidents, sites] = await Promise.all([
      requestJson<WasManDashboard>('/dashboard', authToken),
      requestJson<AssetListResponse>('/assets', authToken),
      requestJson<IncidentListResponse>('/incidents', authToken),
      requestJson<SiteListResponse>('/sites', authToken),
    ]);

    setData({
      dashboard,
      assets: assets.assets,
      incidents: incidents.incidents,
      sites: sites.sites,
    });
    setLastUpdated(dashboard.generatedAt || new Date().toISOString());
    setError(null);
  }, []);

  useEffect(() => {
    if (!token) {
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    loadAll(token)
      .catch((loadError: unknown) => {
        if (cancelled) return;
        if (loadError instanceof ApiError && loadError.status === 401) {
          clearSession('Your operations session expired. Enter the access code again.');
          return;
        }
        setError(loadError instanceof Error ? loadError.message : 'Unable to load operations data.');
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token, loadAll, clearSession]);

  const refresh = useCallback(async () => {
    if (!token) return;
    setIsRefreshing(true);
    try {
      await loadAll(token);
    } catch (refreshError) {
      if (refreshError instanceof ApiError && refreshError.status === 401) {
        clearSession('Your operations session expired. Enter the access code again.');
        return;
      }
      setError(refreshError instanceof Error ? refreshError.message : 'Unable to refresh operations data.');
    } finally {
      setIsRefreshing(false);
    }
  }, [token, loadAll, clearSession]);

  useEffect(() => {
    if (!token) return;
    const interval = window.setInterval(() => {
      if (!document.hidden) void refresh();
    }, POLL_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [token, refresh]);

  const login = useCallback(async (accessCode: string) => {
    setIsLoggingIn(true);
    setAuthError(null);
    try {
      const response = await requestJson<AuthResponse>('/auth', undefined, {
        method: 'POST',
        body: JSON.stringify({ accessCode }),
      });
      writeSession(TOKEN_KEY, response.token);
      writeSession(OPERATOR_KEY, JSON.stringify(response.operator));
      setOperator(response.operator);
      setToken(response.token);
    } catch (loginError) {
      setAuthError(loginError instanceof Error ? loginError.message : 'Unable to open the operations centre.');
    } finally {
      setIsLoggingIn(false);
    }
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setAuthError(null);
  }, [clearSession]);

  return {
    token,
    operator,
    data,
    isLoading,
    isRefreshing,
    isLoggingIn,
    error,
    authError,
    lastUpdated,
    login,
    logout,
    refresh,
  };
}
