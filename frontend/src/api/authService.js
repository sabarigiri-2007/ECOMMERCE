// Auth Service
import axiosInstance from './axiosInstance';
import { mockUser, mockSeller } from '../data/mockUser';

const USE_MOCK = false;
const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

/**
 * Login with email and password
 * @param {{ email: string, password: string }} credentials
 */
export async function login({ email, password }) {
  if (USE_MOCK) {
    await delay();
    // Mock: any password works; seller if email matches
    if (!email || !password) throw new Error('Email and password are required');
    const isSeller = email.toLowerCase().includes('seller') || email === mockSeller.email;
    const user = isSeller ? { ...mockSeller } : { ...mockUser, email };
    const token = 'mock-jwt-token-' + Date.now();
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify(user));
    return { user, token };
  }
  const response = await axiosInstance.post('/auth/login', { email, password });
  const { user, token } = response.data;
  localStorage.setItem('authToken', token);
  localStorage.setItem('user', JSON.stringify(user));
  return { user, token };
}

/**
 * Register a new account
 * @param {{ name: string, email: string, password: string, role?: string }} data
 */
export async function register({ name, email, password, role = 'customer' }) {
  if (USE_MOCK) {
    await delay();
    if (!name || !email || !password) throw new Error('All fields are required');
    const newUser = {
      ...mockUser,
      id: 'user-' + Date.now(),
      name,
      email,
      role,
    };
    const token = 'mock-jwt-token-' + Date.now();
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify(newUser));
    return { user: newUser, token };
  }
  const response = await axiosInstance.post('/auth/register', { name, email, password, role });
  const { user, token } = response.data;
  localStorage.setItem('authToken', token);
  localStorage.setItem('user', JSON.stringify(user));
  return { user, token };
}

/**
 * Logout current user
 */
export async function logout() {
  if (USE_MOCK) {
    await delay(100);
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    return;
  }
  await axiosInstance.post('/auth/logout');
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
}

/**
 * Get current user profile
 */
export async function getProfile() {
  if (USE_MOCK) {
    await delay();
    const stored = localStorage.getItem('user');
    if (!stored) throw new Error('Not authenticated');
    return JSON.parse(stored);
  }
  const response = await axiosInstance.get('/auth/me');
  return response.data;
}

/**
 * Update user profile
 * @param {Partial<User>} updates
 */
export async function updateProfile(updates) {
  if (USE_MOCK) {
    await delay();
    const stored = JSON.parse(localStorage.getItem('user') || '{}');
    const updated = { ...stored, ...updates };
    localStorage.setItem('user', JSON.stringify(updated));
    return updated;
  }
  const response = await axiosInstance.put('/auth/me', updates);
  return response.data;
}

/**
 * Add a new address to the user profile
 * @param {Object} address
 */
export async function addAddress(address) {
  if (USE_MOCK) {
    await delay();
    const stored = JSON.parse(localStorage.getItem('user') || '{}');
    const newAddr = { ...address, id: 'addr-' + Date.now() };
    const updatedAddresses = [...(stored.addresses || []), newAddr];
    const updated = { ...stored, addresses: updatedAddresses };
    localStorage.setItem('user', JSON.stringify(updated));
    return updated;
  }
  const response = await axiosInstance.post('/auth/addresses', address);
  return response.data;
}

/**
 * Remove an address from user profile
 * @param {string} addressId
 */
export async function removeAddress(addressId) {
  if (USE_MOCK) {
    await delay();
    const stored = JSON.parse(localStorage.getItem('user') || '{}');
    const updated = {
      ...stored,
      addresses: (stored.addresses || []).filter((a) => a.id !== addressId),
    };
    localStorage.setItem('user', JSON.stringify(updated));
    return updated;
  }
  const response = await axiosInstance.delete(`/auth/addresses/${addressId}`);
  return response.data;
}
