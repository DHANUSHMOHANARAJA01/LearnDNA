import { createContext, useContext, useEffect, useState } from 'react';
import { createSession } from '../api/index.js';

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [sessionId, setSessionId] = useState(localStorage.getItem('ldna_session_id'));
  const [profile, setProfile] = useState(null);
  const [profileId, setProfileId] = useState(localStorage.getItem('ldna_profile_id'));

  useEffect(() => {
    if (!sessionId) {
      createSession()
        .then((res) => {
          const id = res.data.sessionId;
          localStorage.setItem('ldna_session_id', id);
          setSessionId(id);
        })
        .catch(() => {});
    }
  }, [sessionId]);

  function saveProfile(id, profileData) {
    setProfileId(id);
    setProfile(profileData);
    localStorage.setItem('ldna_profile_id', id);
    if (profileData) {
      localStorage.setItem('ldna_profile', JSON.stringify(profileData));
    }
  }

  function loadStoredProfile() {
    const stored = localStorage.getItem('ldna_profile');
    if (stored) {
      try {
        setProfile(JSON.parse(stored));
      } catch {
        // ignore
      }
    }
  }

  return (
    <SessionContext.Provider value={{ sessionId, profile, profileId, saveProfile, loadStoredProfile, setProfile }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSessionContext() {
  return useContext(SessionContext);
}
