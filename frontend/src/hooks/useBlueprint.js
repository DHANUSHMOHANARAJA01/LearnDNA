import { useState } from 'react';
import { generateBlueprint as apiGenerateBlueprint } from '../api/index.js';

export function useBlueprint() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function generate(topic, profileId) {
    setLoading(true);
    setError(null);
    try {
      const res = await apiGenerateBlueprint(topic, profileId);
      return res.data;
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to generate blueprint';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }

  return { generate, loading, error };
}
