/**
 * @typedef {Object} Address
 * @property {string} id
 * @property {string} name
 * @property {string} phone
 * @property {string} line1
 * @property {string} line2
 * @property {string} city
 * @property {string} state
 * @property {string} pincode
 * @property {string} type
 * @property {boolean} isDefault
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {string} phone
 * @property {string} avatar
 * @property {'customer'|'seller'|'admin'} role
 * @property {Address[]} addresses
 */

/** @type {User} */
export const mockUser = {
  id: 'user-1',
  name: 'Rahul Sharma',
  email: 'rahul.sharma@example.com',
  phone: '+91 98765 43210',
  avatar: 'https://picsum.photos/seed/useravatar/100/100',
  role: 'customer',
  addresses: [
    {
      id: 'addr-1',
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      line1: 'Flat 4B, Sunrise Apartments',
      line2: 'MG Road, Koramangala',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560034',
      type: 'Home',
      isDefault: true,
    },
    {
      id: 'addr-2',
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      line1: 'WeWork Galaxy, 43 Residency Road',
      line2: '',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560025',
      type: 'Work',
      isDefault: false,
    },
  ],
};

/** @type {User} */
export const mockSeller = {
  id: 'seller-user-1',
  name: 'Vikram Mehta',
  email: 'vikram@techzone.in',
  phone: '+91 87654 32109',
  avatar: 'https://picsum.photos/seed/selleravatar/100/100',
  role: 'seller',
  storeName: 'TechZone Official',
  storeDescription: 'Your one-stop shop for all things tech.',
  addresses: [
    {
      id: 'addr-s1',
      name: 'Vikram Mehta',
      phone: '+91 87654 32109',
      line1: '12, Electronics Complex, Nehru Place',
      line2: '',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110019',
      type: 'Store',
      isDefault: true,
    },
  ],
};

export default mockUser;
