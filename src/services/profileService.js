import { simulateNetworkDelay } from './apiClient';

export const profileService = {
  async updateProfile(updatedProfile) {
    await simulateNetworkDelay(250);
    return { ...updatedProfile };
  },
};
