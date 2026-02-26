const MEMES_KEY = "meme-gallery-memes";
const UPVOTED_IDS_KEY = "meme-gallery-upvoted";

export type GalleryMeme = {
  id: string;
  dataUrl: string;
  topText: string;
  bottomText: string;
  createdAt: number;
  upvotes: number;
};

function getMemesFromStorage(): GalleryMeme[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(MEMES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as GalleryMeme[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setMemesToStorage(memes: GalleryMeme[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(MEMES_KEY, JSON.stringify(memes));
}

function getUpvotedIdsFromStorage(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(UPVOTED_IDS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as string[];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function addUpvotedIdToStorage(id: string) {
  if (typeof window === "undefined") return;
  const set = getUpvotedIdsFromStorage();
  set.add(id);
  localStorage.setItem(UPVOTED_IDS_KEY, JSON.stringify([...set]));
}

export function getMemes(): GalleryMeme[] {
  return getMemesFromStorage();
}

export function saveMeme(meme: Omit<GalleryMeme, "id" | "createdAt" | "upvotes">): GalleryMeme {
  const memes = getMemesFromStorage();
  const newMeme: GalleryMeme = {
    ...meme,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    upvotes: 0,
  };
  memes.unshift(newMeme);
  setMemesToStorage(memes);
  return newMeme;
}

export function upvoteMeme(memeId: string): boolean {
  const upvoted = getUpvotedIdsFromStorage();
  if (upvoted.has(memeId)) return false;
  const memes = getMemesFromStorage();
  const index = memes.findIndex((m) => m.id === memeId);
  if (index === -1) return false;
  memes[index].upvotes += 1;
  setMemesToStorage(memes);
  addUpvotedIdToStorage(memeId);
  return true;
}

export function hasUpvoted(memeId: string): boolean {
  return getUpvotedIdsFromStorage().has(memeId);
}
