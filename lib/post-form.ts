/** Send a form to one of our API routes. Returns an error message, or null on success. */
export async function postForm(url: string, data: Record<string, string>): Promise<string | null> {
  const fallback = "Something went wrong.";
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (response.ok) return null;
    const body = await response.json().catch(() => null);
    return body?.error ?? fallback;
  } catch {
    return fallback;
  }
}
