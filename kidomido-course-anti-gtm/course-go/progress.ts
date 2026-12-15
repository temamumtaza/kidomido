// Only queue completion flags. Notes and food journals stay on this device.
export function bridge(uid: string, done: string) {
  const key = "kidomido-pending-" + uid;
  let pending: Record<string, boolean> = {};
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "{}");
    if (saved && typeof saved === "object") pending = saved;
  } catch {
    /* Private browsing can disable local storage. */
  }
  function persist() {
    try {
      localStorage.setItem(key, JSON.stringify(pending));
    } catch {
      /* Still send online updates. */
    }
  }
  const completed = new Set(done.split(",").filter(Boolean));
  for (const [id, on] of Object.entries(pending))
    on ? completed.add(id) : completed.delete(id);
  const busy = new Set<string>();
  async function flush(id: string) {
    if (busy.has(id) || !navigator.onLine || !/^\d+\.\d+$/.test(id)) return;
    busy.add(id);
    try {
      while (id in pending) {
        const on = pending[id];
        const res = await fetch("/progress/" + id, {
          method: "POST",
          keepalive: true,
          body: new URLSearchParams({ scope: uid, completed: String(on) }),
        });
        if (res.status !== 204) break;
        if (pending[id] === on) {
          delete pending[id];
          persist();
        }
      }
    } catch {
      /* Retry when back online or on the next page. */
    } finally {
      busy.delete(id);
    }
  }
  const retry = () => Object.keys(pending).forEach(flush);
  window.addEventListener("online", retry);
  retry();
  return {
    load: () => [...completed],
    save: (id: string, on: boolean) => {
      pending[id] = on;
      persist();
      void flush(id);
    },
  };
}
