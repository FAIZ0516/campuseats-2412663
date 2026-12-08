// Pure functions only: no React and no Firebase, so they are easy to test.

// Tapping the star on an item: if the id is in the list, take it out,
// otherwise add it at the end. It always returns a NEW array and never
// changes the array passed in.
export function toggleFavouriteId(favouriteIds, itemId) {
  if (favouriteIds.includes(itemId)) {
    return favouriteIds.filter((id) => id !== itemId);
  }
  return [...favouriteIds, itemId];
}
