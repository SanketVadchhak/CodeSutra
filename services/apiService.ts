import { UserProfile, UserStats } from "../types";

const TOKEN_KEY = "vibebot_token";
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

let token: string | null = null;

function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getToken(): string | null {
  if (token !== null) return token;
  token = getStoredToken();
  return token;
}

export function setToken(t: string): void {
  token = t;
  if (typeof window !== "undefined") localStorage.setItem(TOKEN_KEY, t);
}

export function clearToken(): void {
  token = null;
  if (typeof window !== "undefined") localStorage.removeItem(TOKEN_KEY);
}

export async function fetchWithAuth(
  path: string,
  options: RequestInit = {}
): Promise<Response> {
  const t = getToken();
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (t) headers["Authorization"] = `Bearer ${t}`;
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (res.status === 401) clearToken();
  return res;
}

/** Returns token if present (for "is logged in" check). */
export function getSession(): string | null {
  return getToken();
}

export function clearSession(): void {
  clearToken();
}

export function saveSession(_email: string): void {
  // Token is already set by login/signup; no-op for compatibility.
}

function profileFromApi(user: { id?: string; email: string; username: string; techStack: string[]; hiddenTechStack?: string[]; avatar?: string }): UserProfile {
  return {
    email: user.email,
    username: user.username,
    techStack: user.techStack ?? [],
    hiddenTechStack: user.hiddenTechStack ?? [],
    avatar: user.avatar ?? "🧑‍💻",
    isAuthenticated: true,
  };
}

export async function loadUserData(_email?: string): Promise<{ profile: UserProfile; stats: UserStats } | null> {
  const res = await fetchWithAuth("/user/profile");
  if (!res.ok) return null;
  const data = await res.json();
  return {
    profile: profileFromApi(data.profile),
    stats: data.stats as UserStats,
  };
}

export async function saveUserData(profile: UserProfile, _stats?: UserStats): Promise<void> {
  const res = await fetchWithAuth("/user/profile", {
    method: "PUT",
    body: JSON.stringify({
      username: profile.username,
      techStack: profile.techStack,
      hiddenTechStack: profile.hiddenTechStack,
      avatar: profile.avatar,
    }),
  });
  if (!res.ok) throw new Error("Failed to update profile");
}

export async function createUser(profile: UserProfile & { password: string }): Promise<{ profile: UserProfile; stats: UserStats }> {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: profile.email,
      password: profile.password,
      username: profile.username,
      techStack: profile.techStack ?? [],
      hiddenTechStack: profile.hiddenTechStack ?? [],
      avatar: profile.avatar ?? "🧑‍💻",
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    if (res.status === 409 && data.error === "Email already registered") {
      return login(profile.email, profile.password) as Promise<{ profile: UserProfile; stats: UserStats }>;
    }
    throw new Error(data.error || "Signup failed");
  }
  setToken(data.token);
  return {
    profile: profileFromApi(data.user),
    stats: data.stats as UserStats,
  };
}

export async function login(email: string, password: string): Promise<{ profile: UserProfile; stats: UserStats } | null> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) return null;
  setToken(data.token);
  return {
    profile: profileFromApi(data.user),
    stats: data.stats as UserStats,
  };
}

export async function saveCompletedProject(
  completedProject: import("../types").Project,
  review?: import("../types").CodeReview
): Promise<{ stats: UserStats; history: import("../types").Project[] }> {
  const res = await fetchWithAuth("/user/history", {
    method: "POST",
    body: JSON.stringify({ completedProject, review }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to save progress");
  }
  return res.json();
}

export const apiService = {
  getSession,
  clearSession,
  saveSession,
  loadUserData,
  saveUserData,
  createUser,
  login,
  getToken,
  setToken,
  clearToken,
  fetchWithAuth,
  saveCompletedProject,
};
