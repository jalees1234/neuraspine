const FUNCTIONS_URL = import.meta.env.VITE_EMAIL_FUNCTION_URL || '/api/send-booking-notification';

export async function notifySupabaseEvent(payload: Record<string, unknown>) {
  console.info('notifySupabaseEvent calling', FUNCTIONS_URL);

  try {
    const res = await fetch(FUNCTIONS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error('notifySupabaseEvent failed:', res.status, text);
      return false;
    }

    const data = await res.json().catch(() => null);
    console.info('notifySupabaseEvent succeeded:', data);
    return true;
  } catch (err) {
    console.error('notifySupabaseEvent failed:', err);
    return false;
  }
}
