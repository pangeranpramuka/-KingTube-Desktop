import { useEffect, useState, type RefObject } from 'react';
import { useSubscriptionStore } from '../store/useSubscriptionStore';
import { getChannelDetails } from './api/youtube';
import { useNearViewport } from './nearViewport';

// ─── Shared singleton state ────────────────────────────────────

/** Resolved avatars: channelId → URL | null. */
const avatarCache = new Map<string, string | null>();

/** In-flight fetch promises keyed by channelId – deduplicates. */
const pendingFetches = new Map<string, Promise<string | null>>();

/** Queue of channelIds waiting to be fetched. */
let fetchQueue: string[] = [];

/** Drain timer handle. */
let drainTimer: ReturnType<typeof setTimeout> | null = null;

const listeners = new Map<string, Set<() => void>>();

function notifyChannel(channelId: string) {
  const subscribers = listeners.get(channelId);
  if (!subscribers) return;
  for (const listener of subscribers) {
    listener();
  }
}

function subscribeToChannel(channelId: string | null, cb: () => void) {
  if (!channelId) return () => {};

  let subscribers = listeners.get(channelId);
  if (!subscribers) {
    subscribers = new Set();
    listeners.set(channelId, subscribers);
  }
  subscribers.add(cb);

  return () => {
    subscribers.delete(cb);
    if (subscribers.size === 0) listeners.delete(channelId);
  };
}

// ─── Validation ────────────────────────────────────────────────

function isValidAvatarUrl(url?: string | null): url is string {
  if (!url || !url.startsWith('http')) return false;
  if (/ytimg\.com\/vi\//i.test(url)) return false;
  return true;
}

// ─── Batch fetcher ─────────────────────────────────────────────

const MAX_CONCURRENT = 4;
let activeFetches = 0;

function fetchAvatarForChannel(channelId: string): Promise<string | null> {
  const existing = pendingFetches.get(channelId);
  if (existing) return existing;

  const promise = getChannelDetails(channelId)
    .then((details) => {
      const url = isValidAvatarUrl(details.avatarUrl) ? details.avatarUrl : null;
      avatarCache.set(channelId, url);
      notifyChannel(channelId);
      return url;
    })
    .catch(() => {
      avatarCache.set(channelId, null);
      notifyChannel(channelId);
      return null;
    })
    .finally(() => {
      pendingFetches.delete(channelId);
      activeFetches = Math.max(0, activeFetches - 1);
      drainQueue();
    });

  pendingFetches.set(channelId, promise);
  return promise;
}

function drainQueue() {
  while (fetchQueue.length > 0 && activeFetches < MAX_CONCURRENT) {
    const channelId = fetchQueue.shift()!;
    if (avatarCache.has(channelId) || pendingFetches.has(channelId)) continue;
    activeFetches += 1;
    fetchAvatarForChannel(channelId);
  }
}

function enqueueAvatarFetch(channelId: string) {
  if (avatarCache.has(channelId) || pendingFetches.has(channelId)) return;
  if (fetchQueue.includes(channelId)) return;
  fetchQueue.push(channelId);

  if (drainTimer) clearTimeout(drainTimer);
  drainTimer = setTimeout(drainQueue, 50);
}

// ─── Public hook ───────────────────────────────────────────────

/**
 * Resolves a channel avatar URL by:
 * 1. Checking the subscription store (instant, free)
 * 2. Checking the in-memory cache
 * 3. Queueing a batched `getChannelDetails()` fetch (max 4 concurrent)
 *
 * Automatically re-renders when the avatar resolves.
 */
export function useChannelAvatar(
  channelId: string | null | undefined,
  nearRef?: RefObject<Element | null>,
): string | null {
  const [cachedAvatar, setCachedAvatar] = useState<string | null>(() =>
    channelId ? avatarCache.get(channelId) ?? null : null,
  );

  const subAvatar = useSubscriptionStore((state) => {
    if (!channelId) return null;
    const sub = state.subscriptions.find((s) => s.id === channelId);
    return sub && isValidAvatarUrl(sub.avatarUrl) ? sub.avatarUrl : null;
  });

  useEffect(() => {
    if (!channelId) {
      setCachedAvatar(null);
      return;
    }
    if (avatarCache.has(channelId)) {
      setCachedAvatar(avatarCache.get(channelId) ?? null);
    }
    const unbind = subscribeToChannel(channelId, () => {
      setCachedAvatar(avatarCache.get(channelId) ?? null);
    });
    return unbind;
  }, [channelId]);

  const near = useNearViewport(nearRef, !!channelId && !subAvatar && !!nearRef);

  useEffect(() => {
    if (!channelId || avatarCache.has(channelId) || subAvatar) return;
    if (nearRef && !near) return;

    enqueueAvatarFetch(channelId);
  }, [channelId, subAvatar, nearRef, near]);

  if (!channelId) return null;
  if (subAvatar) return subAvatar;
  return cachedAvatar;
}
