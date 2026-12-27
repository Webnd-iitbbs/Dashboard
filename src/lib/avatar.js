export const AVATAR_URL_PREFIX = "/api/avatar/";
export const AVATAR_SEED_MAX_LENGTH = 64;
export const AVATAR_SEED_REGEX = /^[a-zA-Z0-9_-]{1,64}$/;

export function isValidAvatarSeed(seed) {
  return typeof seed === "string" && AVATAR_SEED_REGEX.test(seed);
}

export function buildAvatarUrl(seed) {
  if (!isValidAvatarSeed(seed)) return null;
  return `${AVATAR_URL_PREFIX}${seed}`;
}

export function extractAvatarSeed(url) {
  if (typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed.startsWith(AVATAR_URL_PREFIX)) return null;
  const seed = trimmed.slice(AVATAR_URL_PREFIX.length);
  return isValidAvatarSeed(seed) ? seed : null;
}

export function isValidAvatarUrl(url) {
  return extractAvatarSeed(url) !== null;
}

export function isUnsetAvatar(image) {
  if (typeof image !== "string") return true;
  const trimmed = image.trim();
  if (!trimmed || trimmed === "#") return true;
  if (trimmed.toLowerCase().includes("dicebear.com")) return true;
  return !isValidAvatarUrl(trimmed);
}

export function resolveAvatarUrl({ image, id, name } = {}) {
  if (!isUnsetAvatar(image)) {
    return image.trim();
  }
  if (isValidAvatarSeed(id)) {
    return buildAvatarUrl(id);
  }
  if (typeof name === "string" && name.trim()) {
    const sanitized = name
      .trim()
      .replace(/[^a-zA-Z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, AVATAR_SEED_MAX_LENGTH);
    if (isValidAvatarSeed(sanitized)) {
      return buildAvatarUrl(sanitized);
    }
  }
  return null;
}

export function getInitialAvatarChoices(userId, savedImage, count = 12) {
  const savedSeed = extractAvatarSeed(savedImage);
  const seeds = [];
  if (savedSeed) {
    seeds.push(savedSeed);
  }
  if (isValidAvatarSeed(userId) && !seeds.includes(userId)) {
    seeds.push(userId);
  }
  let idx = 1;
  while (seeds.length < count) {
    const base = isValidAvatarSeed(userId) ? userId : "webnd";
    const suffix = `-${idx}`;
    const candidate = `${base.slice(0, AVATAR_SEED_MAX_LENGTH - suffix.length)}${suffix}`;
    if (!seeds.includes(candidate)) {
      seeds.push(candidate);
    }
    idx += 1;
  }
  return seeds.slice(0, count).map((seed) => buildAvatarUrl(seed));
}
