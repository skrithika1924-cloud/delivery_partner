import { DEMO_RIDER_CREDENTIALS, INITIAL_RIDER_PROFILE } from '../data/dummyData';
import { simulateNetworkDelay } from './apiClient';

const AUTH_STORAGE_KEY = 'sf_rider_auth';
const REGISTERED_RIDERS_KEY = 'sf_registered_riders';

export const authService = {
  async login({ identifier, password, rememberMe }) {
    await simulateNetworkDelay(300);
    const trimmedId = (identifier || '').trim().toLowerCase();

    const storedRiders = JSON.parse(localStorage.getItem(REGISTERED_RIDERS_KEY) || '[]');
    const matchedRegistered = storedRiders.find(
      (r) =>
        (r.email?.toLowerCase() === trimmedId || r.mobile === trimmedId) &&
        r.password === password
    );

    const isDemoMatch =
      (trimmedId === DEMO_RIDER_CREDENTIALS.identifier.toLowerCase() ||
        trimmedId === DEMO_RIDER_CREDENTIALS.mobile) &&
      password === DEMO_RIDER_CREDENTIALS.password;

    if (!isDemoMatch && !matchedRegistered) {
      throw new Error('Invalid mobile/email or password. Use demo credentials or your registered account.');
    }

    const riderProfile = matchedRegistered ? matchedRegistered.profile : INITIAL_RIDER_PROFILE;
    const session = {
      token: `mock-jwt-${Date.now()}`,
      rememberMe: Boolean(rememberMe),
      rider: riderProfile,
    };

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    return session;
  },

  async registerRider(registrationPayload) {
    await simulateNetworkDelay(400);
    const newRiderId = `RDR-${Math.floor(10000 + Math.random() * 90000)}`;
    const newProfile = {
      id: newRiderId,
      fullName: registrationPayload.fullName,
      mobile: registrationPayload.mobile,
      email: registrationPayload.email,
      dob: registrationPayload.dob,
      gender: registrationPayload.gender,
      profilePhoto: registrationPayload.profilePhotoPreview || '/images/rider-1.jpg',
      joinedDate: new Date().toISOString().slice(0, 10),
      rating: 5.0,
      totalRatingsCount: 1,
      verificationStatus: 'Pending Verification',
      zone: `${registrationPayload.city}, ${registrationPayload.state}`,
      address: {
        houseNumber: registrationPayload.houseNumber,
        street: registrationPayload.street,
        city: registrationPayload.city,
        state: registrationPayload.state,
        pincode: registrationPayload.pincode,
      },
      vehicle: {
        type: registrationPayload.vehicleType,
        registrationNumber: registrationPayload.vehicleRegNumber || 'N/A (Bicycle)',
        drivingLicenceNumber: registrationPayload.drivingLicenceNumber || 'N/A (Bicycle)',
        model: registrationPayload.vehicleModel,
      },
      bank: {
        accountHolderName: registrationPayload.accountHolderName,
        bankName: registrationPayload.bankName,
        accountNumber: registrationPayload.accountNumber,
        ifscCode: registrationPayload.ifscCode,
        upiId: registrationPayload.upiId,
      },
      documents: {
        aadhaarCard: {
          name: registrationPayload.aadhaarFileName || 'aadhaar_uploaded.jpg',
          status: 'Under Review',
          preview: registrationPayload.aadhaarPreview || '',
        },
        panCard: {
          name: registrationPayload.panFileName || 'pan_uploaded.jpg',
          status: 'Under Review',
          preview: registrationPayload.panPreview || '',
        },
        drivingLicence: {
          name: registrationPayload.dlFileName || 'Not Required',
          status: registrationPayload.vehicleType === 'Bicycle' ? 'Not Required' : 'Under Review',
          preview: registrationPayload.dlPreview || '',
        },
        vehicleRC: {
          name: registrationPayload.rcFileName || 'Not Required',
          status: registrationPayload.vehicleType === 'Bicycle' ? 'Not Required' : 'Under Review',
          preview: registrationPayload.rcPreview || '',
        },
        profilePhoto: {
          name: registrationPayload.profilePhotoFileName || 'profile_photo.jpg',
          status: 'Under Review',
          preview: registrationPayload.profilePhotoPreview || '/images/rider-1.jpg',
        },
      },
    };

    const existing = JSON.parse(localStorage.getItem(REGISTERED_RIDERS_KEY) || '[]');
    existing.push({
      email: registrationPayload.email,
      mobile: registrationPayload.mobile,
      password: registrationPayload.password || 'Rider@123',
      profile: newProfile,
    });
    localStorage.setItem(REGISTERED_RIDERS_KEY, JSON.stringify(existing));

    return newProfile;
  },

  async requestPasswordReset(identifier) {
    await simulateNetworkDelay(250);
    if (!identifier || !identifier.trim()) {
      throw new Error('Please enter your registered mobile number or email.');
    }
    return {
      sent: true,
      message: `Password reset instructions have been sent to ${identifier}.`,
    };
  },

  async changePassword({ currentPassword, newPassword }) {
    await simulateNetworkDelay(250);
    if (!currentPassword || !newPassword) {
      throw new Error('All password fields are required.');
    }
    if (newPassword.length < 6) {
      throw new Error('New password must be at least 6 characters long.');
    }
    return { updated: true };
  },

  getStoredSession() {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  logout() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  },
};
