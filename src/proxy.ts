// region: proxy
/** Sends an event through your own backend, which holds the secret key. Nothing leaves the device without consent. */
export async function track(
  event: string,
  props: Record<string, unknown>,
  consented: string[],
  session: string,
): Promise<void> {
  if (!consented.length) return;
  await fetch("https://api.example.com/track", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${session}` },
    body: JSON.stringify({ event, props, consented }),
  });
}
// endregion: proxy
