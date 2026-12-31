// API client configuration prepared for future backend REST integration
export const API_BASE_URL = import.meta.env?.VITE_API_URL || 'https://api.oxro.example.com/v1';

export const simulateNetworkDelay = (ms = 250) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function apiRequest(endpoint, options = {}) {
  // Future backend hook: replace mock implementations in services with fetch(`${API_BASE_URL}${endpoint}`, options)
  return {
    endpoint,
    options,
    ok: true,
  };
}
