/* Vestie Offline-Capable Local-First PWA Service Worker */

const CACHE_NAME = "vestie-pwa-shell-v5";
const LOCAL_DB_NAME = "vestie-local-v1";
const APP_SHELL_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./favicon.png",
  "./apple-touch-icon.png",
];

function resolveScopedUrl(relativePath) {
  try {
    return new URL(relativePath, self.registration.scope).href;
  } catch {
    return relativePath;
  }
}

function openLocalDbReadOnly() {
  return new Promise((resolve) => {
    if (typeof indexedDB === "undefined") {
      resolve(null);
      return;
    }
    let settled = false;
    const finish = (database) => {
      if (settled) return false;
      settled = true;
      resolve(database);
      return true;
    };
    try {
      const request = indexedDB.open(LOCAL_DB_NAME);
      request.onerror = () => {
        finish(null);
      };
      request.onblocked = () => {
        finish(null);
      };
      request.onupgradeneeded = () => {
        // Never initialize or mutate schema from the Service Worker.
        if (request.transaction) request.transaction.abort();
        finish(null);
      };
      request.onsuccess = () => {
        const database = request.result;
        database.onversionchange = () => {
          try {
            database.close();
          } catch {
            // Ignore close errors during version upgrade.
          }
        };
        if (!finish(database)) {
          try {
            database.close();
          } catch {
            // Ignore close errors when closing a late blocked open.
          }
        }
      };
    } catch {
      finish(null);
    }
  });
}

function idbGet(db, storeName, key) {
  return new Promise((resolve) => {
    if (!db || !db.objectStoreNames.contains(storeName)) {
      resolve(null);
      return;
    }
    try {
      const tx = db.transaction(storeName, "readonly");
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function idbGetAll(db, storeName) {
  return new Promise((resolve) => {
    if (!db || !db.objectStoreNames.contains(storeName)) {
      resolve([]);
      return;
    }
    try {
      const tx = db.transaction(storeName, "readonly");
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve([]);
    } catch {
      resolve([]);
    }
  });
}

function extractFriendshipIdFromPush(payload) {
  const tag = typeof payload.tag === "string" ? payload.tag : "";
  const tagMatch = tag.match(/^vestie-wake-([0-9a-f]{16})$/i);
  if (tagMatch) return tagMatch[1];
  const rawUrl = typeof payload.url === "string" ? payload.url : "";
  const urlMatch = rawUrl.match(/\/f\/([^/?#]+)/);
  if (urlMatch) {
    try {
      return decodeURIComponent(urlMatch[1]);
    } catch {
      return urlMatch[1];
    }
  }
  return null;
}

/**
 * Enriches a generic Bell wakeup push locally from IndexedDB when `show_persona_name` is enabled,
 * keeping persona names and profile photos 100% on-device (never sent through Cloudflare).
 */
async function enrichPushLocally(payload) {
  if (payload.tag === "vestie-bell-test" && payload.title === "Vestie") {
    return {
      ...payload,
      title: "Bell Ready",
      body: "Background notifications are live on this device.",
      url: "./#/settings",
    };
  }

  const friendshipId = extractFriendshipIdFromPush(payload);
  if (!friendshipId) return payload;

  const db = await openLocalDbReadOnly();
  if (!db) return payload;

  try {
    const bellEntry = await idbGet(db, "meta", "bell_settings");
    const showPersonaName = Boolean(bellEntry && bellEntry.value && bellEntry.value.show_persona_name);
    if (!showPersonaName) return payload;

    const friendship = await idbGet(db, "friendships", friendshipId);
    if (!friendship || !friendship.persona_id) return payload;

    const persona = await idbGet(db, "personas", friendship.persona_id);
    if (!persona || !persona.name) return payload;

    // Strict friendship isolation: only persona-global or exact-friendship profile photos.
    const allMedia = await idbGetAll(db, "persona_media");
    const visibleAvatars = allMedia
      .filter(
        (item) =>
          item &&
          item.persona_id === persona.id &&
          item.kind === "profile_photo" &&
          !item.retracted_at &&
          !(item.meta && item.meta.unavailable) &&
          (item.friendship_id === null || item.friendship_id === friendshipId),
      )
      .sort(
        (a, b) =>
          String(b.created_at || "").localeCompare(String(a.created_at || "")) ||
          String(b.id || "").localeCompare(String(a.id || "")),
      );

    let iconUrl = payload.icon;
    if (visibleAvatars.length > 0 && visibleAvatars[0].id) {
      const blob = await idbGet(db, "media_blobs", visibleAvatars[0].id);
      if (blob && typeof blob.data_url === "string" && blob.data_url.startsWith("data:image/")) {
        iconUrl = resolveScopedUrl(`./bell-avatar/${encodeURIComponent(visibleAvatars[0].id)}`);
      }
    }

    let enrichedBody = payload.body || "Might be thinking about you";
    const hasActiveFocus = Boolean(friendship.away_activity && friendship.away_started_at);
    const hasPendingAdminNotes =
      Array.isArray(friendship.pending_admin_notes) && friendship.pending_admin_notes.length > 0;
    if (!hasActiveFocus && !hasPendingAdminNotes) {
      const allMessages = await idbGetAll(db, "messages");
      const friendshipMessages = allMessages.filter(
        (item) => item && item.friendship_id === friendshipId,
      );
      const visibleActivity = friendshipMessages.filter(
        (item) =>
          !item.retracted_at &&
          (!item.plan_status || item.plan_status === "sent") &&
          item.kind !== "thought",
      );
      const dueCutoff = Date.now() + 60_000;
      const dueScheduled = friendshipMessages
        .filter((item) => {
          if (
            item.retracted_at ||
            item.plan_status !== "planned" ||
            item.plan_trigger !== "scheduled" ||
            typeof item.scheduled_due_at !== "string"
          ) {
            return false;
          }
          const dueTimestamp = Date.parse(item.scheduled_due_at);
          return Number.isFinite(dueTimestamp) && dueTimestamp <= dueCutoff;
        })
        .sort(
          (left, right) =>
            String(left.scheduled_due_at || "").localeCompare(String(right.scheduled_due_at || "")) ||
            String(left.id || "").localeCompare(String(right.id || "")),
        );

      const candidate = dueScheduled[0];
      if (candidate && typeof candidate.content === "string" && candidate.content.trim()) {
        const plannedCreatedAt = String(candidate.created_at || "");
        const touchedByActivity = visibleActivity.some(
          (activity) =>
            activity.id !== candidate.id &&
            activity.id !== candidate.plan_source_id &&
            (String(activity.created_at || "") > plannedCreatedAt ||
              (String(activity.created_at || "") === plannedCreatedAt &&
                (activity.role === "user" || String(activity.id || "") > String(candidate.id || "")))),
        );
        if (!touchedByActivity) {
          enrichedBody = candidate.content.trim();
        }
      }
    }

    return {
      ...payload,
      title: persona.name,
      body: enrichedBody,
      icon: iconUrl,
    };
  } catch {
    return payload;
  } finally {
    try {
      db.close();
    } catch {
      // Ignore close errors.
    }
  }
}

async function serveLocalBellAvatar(mediaId) {
  const db = await openLocalDbReadOnly();
  if (!db) return new Response(null, { status: 404 });
  try {
    const blob = await idbGet(db, "media_blobs", mediaId);
    if (!blob || typeof blob.data_url !== "string") {
      return new Response(null, { status: 404 });
    }
    const match = blob.data_url.match(/^data:(image\/[^;]+);base64,(.+)$/);
    if (!match) return new Response(null, { status: 404 });
    const mimeType = match[1];
    const binary = atob(match[2]);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return new Response(bytes, {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "Cache-Control": "private, max-age=300",
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  } finally {
    try {
      db.close();
    } catch {
      // Ignore close errors.
    }
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          APP_SHELL_FILES.map((file) =>
            cache.add(new Request(resolveScopedUrl(file), { cache: "reload" })).catch(() => {}),
          ),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    void self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Never intercept cross-origin requests (e.g. Google Gemini APIs or BYOK Bell Worker).
  if (url.origin !== self.location.origin) return;

  // Never intercept numeric PR preview subfolders (e.g. /vestie-preview/17/) from the root SW,
  // so PR previews always load fresh from network without overwriting the root PWA cache.
  try {
    const scopePath = new URL(self.registration.scope).pathname;
    const relativePath = url.pathname.startsWith(scopePath) ? url.pathname.slice(scopePath.length) : "";
    if (/^\d+(?:\/|$)/.test(relativePath)) return;
  } catch {
    // Continue normal handling if scope URL cannot be parsed.
  }

  // Serve local IndexedDB profile photos for notification avatars without uploading to any server.
  const avatarMatch = url.pathname.match(/\/bell-avatar\/([^/]+)$/);
  if (avatarMatch) {
    event.respondWith(serveLocalBellAvatar(decodeURIComponent(avatarMatch[1])));
    return;
  }

  // Navigation requests: network-first so fresh deployments load immediately, with offline fallback.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            void caches.open(CACHE_NAME).then((cache) => cache.put(resolveScopedUrl("./index.html"), copy));
          }
          return response;
        })
        .catch(() =>
          caches
            .match(resolveScopedUrl("./index.html"))
            .then((cached) => cached || caches.match(resolveScopedUrl("./"))),
        ),
    );
    return;
  }

  // Static Vite assets & icons: cache-first with network population for instant offline launches.
  const isStaticAsset =
    url.pathname.includes("/assets/") ||
    /\.(?:js|css|png|svg|ico|woff2?|webmanifest)$/i.test(url.pathname);
  if (!isStaticAsset) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === "basic") {
            const copy = response.clone();
            void caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    }),
  );
});

self.addEventListener("push", (event) => {
  const defaultIcon = resolveScopedUrl("./icon-192.png");
  const defaultTarget = resolveScopedUrl("./");
  let payload = {
    title: "Someone",
    body: "Might be thinking about you",
    url: defaultTarget,
    tag: "vestie",
    icon: defaultIcon,
    badge: defaultIcon,
    image: undefined,
  };
  if (event.data) {
    try {
      const parsed = event.data.json();
      if (parsed && typeof parsed === "object") {
        payload = { ...payload, ...parsed };
      }
    } catch {
      const rawText = event.data.text();
      if (rawText) payload.body = rawText;
    }
  }

  event.waitUntil(
    enrichPushLocally(payload).then((enriched) => {
      const rawTarget = typeof enriched.url === "string" && enriched.url ? enriched.url : "./";
      const targetUrl = resolveScopedUrl(rawTarget);
      const targetPath = (() => {
        try {
          return new URL(targetUrl).pathname + new URL(targetUrl).hash;
        } catch {
          return targetUrl;
        }
      })();

      return self.clients
        .matchAll({ type: "window", includeUncontrolled: true })
        .then((windowClients) => {
          const viewingTargetChat = windowClients.some((client) => {
            if (client.visibilityState !== "visible") return false;
            try {
              const clientUrl = new URL(client.url);
              const clientPath = clientUrl.pathname + clientUrl.hash;
              return !targetPath.includes("/settings") && clientPath === targetPath;
            } catch {
              return false;
            }
          });
          if (viewingTargetChat) return undefined;

          const options = {
            body: enriched.body,
            icon: enriched.icon || defaultIcon,
            badge: enriched.badge || defaultIcon,
            tag: enriched.tag || "vestie",
            renotify: true,
            data: { url: targetUrl },
          };
          if (enriched.image) {
            options.image = enriched.image;
          }
          return self.registration.showNotification(enriched.title || "Someone", options);
        });
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const rawUrl = (event.notification.data && event.notification.data.url) || "./";
  const targetUrl = resolveScopedUrl(rawUrl);

  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((windowClients) => {
        for (const client of windowClients) {
          try {
            if (new URL(client.url).origin === self.location.origin) {
              if ("navigate" in client && typeof client.navigate === "function") {
                return client.navigate(targetUrl).then((navigated) => (navigated || client).focus());
              }
              return client.focus();
            }
          } catch {
            // Fall through to openWindow.
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow(targetUrl);
        }
        return undefined;
      }),
  );
});
