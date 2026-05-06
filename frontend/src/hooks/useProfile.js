import { useState, useEffect } from 'react';
import { getProfile } from '../api/index.js';
import { useAuth } from './useAuth.js';
import { useSessionContext } from '../context/SessionContext.jsx';

export function useProfile() {
  const { user } = useAuth();
  const { profile: sessionProfile, profileId: sessionProfileId } = useSessionContext();
  const [profile, setProfile] = useState(null);
  const [profileId, setProfileId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      setLoading(true);
      getProfile()
        .then((res) => {
          setProfile(res.data.profile);
          setProfileId(res.data.profile?.profileId);
        })
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    } else if (sessionProfile) {
      setProfile(sessionProfile);
      setProfileId(sessionProfileId);
    }
  }, [user, sessionProfile, sessionProfileId]);

  return { profile, profileId, loading, error };
}
