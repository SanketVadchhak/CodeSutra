import { UserProfile, UserStats } from "../types";
import { INITIAL_STATS } from "../constants";

// This service simulates a database by using LocalStorage but keying data
// specifically to the user's email address.

const STORAGE_KEY_PREFIX = 'vibebot_data_';
const SESSION_KEY = 'vibebot_current_session';

export const storageService = {
  // Save the currently logged-in user's email to remember session
  saveSession: (email: string) => {
    localStorage.setItem(SESSION_KEY, email);
  },

  // Get the currently logged-in user's email
  getSession: (): string | null => {
    return localStorage.getItem(SESSION_KEY);
  },

  // Clear session (Logout)
  clearSession: () => {
    localStorage.removeItem(SESSION_KEY);
  },

  // Load a full user profile + stats from "DB"
  loadUserData: (email: string): { profile: UserProfile, stats: UserStats } | null => {
    const key = `${STORAGE_KEY_PREFIX}${email}`;
    const data = localStorage.getItem(key);
    
    if (data) {
      return JSON.parse(data);
    }
    return null;
  },

  // Save a user's data to "DB"
  saveUserData: (profile: UserProfile, stats: UserStats) => {
    const key = `${STORAGE_KEY_PREFIX}${profile.email}`;
    const payload = { profile, stats };
    localStorage.setItem(key, JSON.stringify(payload));
  },

  // Initialize a new user in the "DB"
  createUser: (profile: UserProfile): { profile: UserProfile, stats: UserStats } => {
    // Check if exists first to avoid overwriting if they use the same email
    const existing = storageService.loadUserData(profile.email);
    if (existing) {
        // Update profile details (like tech stack) but keep stats
        const updatedProfile = { ...existing.profile, ...profile };
        storageService.saveUserData(updatedProfile, existing.stats);
        return { profile: updatedProfile, stats: existing.stats };
    }

    const initialData = { profile, stats: INITIAL_STATS };
    storageService.saveUserData(profile, INITIAL_STATS);
    return initialData;
  }
};
