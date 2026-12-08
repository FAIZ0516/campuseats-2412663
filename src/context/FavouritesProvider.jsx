import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { FavouritesContext } from "./favourites-context.js";
import {
  subscribeToFavourites,
  addFavourite,
  removeFavourite,
} from "../services/favourites.js";
import { toggleFavouriteId } from "../features.js";

// One shared empty list. A new [] on every render would count as "changed" and break the useCallback and useMemo below.
const NO_FAVOURITES = [];

function FavouritesProvider({ children }) {
  const { user } = useAuth();
  const uid = user?.uid ?? null;
  // the ids are kept together with the uid they belong to, so after a log out or a log in with another account the old list is never shown
  const [saved, setSaved] = useState({ uid: null, itemIds: [] });
  const [error, setError] = useState("");

  useEffect(() => {
    if (!uid) return; // guests have no favourites
    const unsubscribe = subscribeToFavourites(
      uid,
      (itemIds) => setSaved({ uid, itemIds }),
      (err) => setError(err.message),
    );
    return unsubscribe;
  }, [uid]);

  const ready = uid !== null && saved.uid === uid;
  const favouriteIds = ready ? saved.itemIds : NO_FAVOURITES;
  const loading = uid !== null && !ready && !error;

  // A write, so it happens in the click handler. No setSaved here: the
  // onSnapshot listener above brings the new list back by itself.
  const toggleFavourite = useCallback(
    async (itemId) => {
      if (!uid) return; // guests can't save favourites
      setError("");
      // the tested pure function works out the new list...
      const next = toggleFavouriteId(favouriteIds, itemId);
      try {
        // ...and Firestore is only told the change (add or remove one id),
        // so two phones can never overwrite each other's whole list
        if (next.includes(itemId)) {
          await addFavourite(uid, itemId);
        } else {
          await removeFavourite(uid, itemId);
        }
      } catch (err) {
        setError(`Could not save your favourite: ${err.message}`);
      }
    },
    [uid, favouriteIds],
  );

  const value = useMemo(
    () => ({ favouriteIds, loading, error, toggleFavourite }),
    [favouriteIds, loading, error, toggleFavourite],
  );

  return <FavouritesContext value={value}>{children}</FavouritesContext>;
}

export default FavouritesProvider;
