// hooks/useSettings.js
import { useState, useEffect } from 'react';

export default function useSettings() {
  const [apiURL, setApiURL] = useState('');
  const [assistantId, setAssistantId] = useState('');
  const [phoneNumberId, setPhoneNumberId] = useState('');
  const [authToken, setAuthToken] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch('/api/settings');
        if (!res.ok) return;
        const data = await res.json();
        setApiURL(data.apiUrl || '');
        setAssistantId(data.assistantId || '');
        setPhoneNumberId(data.phoneNumberId || '');
        setAuthToken(data.authToken || '');
      } catch (err) {
        console.error('Failed to load settings:', err);
      }
    };
    fetchSettings();
  }, []);

  return { apiURL, assistantId, phoneNumberId, authToken };
}
