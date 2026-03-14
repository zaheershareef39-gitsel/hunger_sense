import { v4 as uuidv4 } from 'uuid';

const API_BASE = 'http://localhost:5000/api';

export const getIdentity = async () => {
  let deviceId = localStorage.getItem('hungerSense_device_id');
  
  if (!deviceId) {
    deviceId = uuidv4();
    localStorage.setItem('hungerSense_device_id', deviceId);
  }

  try {
    const response = await fetch(`${API_BASE}/auth/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ device_id: deviceId })
    });
    const data = await response.json();
    return data.user;
  } catch (err) {
    console.error("Implicit Auth Failed:", err);
    return { device_id: deviceId, display_name: 'Offline Member' };
  }
};
