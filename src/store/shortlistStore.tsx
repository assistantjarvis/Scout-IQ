import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { Athlete } from "../types/athlete";
import { loadJson, saveJson, SHORTLIST_STORAGE_KEY } from "../utils/storage";

type ShortlistContextValue = {
  shortlist: Athlete[];
  addAthlete: (athlete: Athlete) => void;
  removeAthlete: (athleteId: string) => void;
  isShortlisted: (athleteId: string) => boolean;
  loading: boolean;
};

const ShortlistContext = createContext<ShortlistContextValue | undefined>(
  undefined,
);

export const ShortlistProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [shortlist, setShortlist] = useState<Athlete[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hydrate = async () => {
      const stored = await loadJson<Athlete[]>(SHORTLIST_STORAGE_KEY);
      if (stored) {
        setShortlist(stored);
      }
      setLoading(false);
    };

    hydrate();
  }, []);

  useEffect(() => {
    if (loading) {
      return;
    }

    saveJson(SHORTLIST_STORAGE_KEY, shortlist).catch(() => undefined);
  }, [loading, shortlist]);

  const value = useMemo<ShortlistContextValue>(
    () => ({
      shortlist,
      addAthlete: (athlete) => {
        setShortlist((current) => {
          if (current.some((item) => item.id === athlete.id)) {
            return current;
          }

          return [athlete, ...current];
        });
      },
      removeAthlete: (athleteId) => {
        setShortlist((current) =>
          current.filter((athlete) => athlete.id !== athleteId),
        );
      },
      isShortlisted: (athleteId) =>
        shortlist.some((athlete) => athlete.id === athleteId),
      loading,
    }),
    [loading, shortlist],
  );

  return (
    <ShortlistContext.Provider value={value}>
      {children}
    </ShortlistContext.Provider>
  );
};

export const useShortlist = () => {
  const context = useContext(ShortlistContext);
  if (!context) {
    throw new Error("useShortlist must be used within ShortlistProvider");
  }

  return context;
};
