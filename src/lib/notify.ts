import { supabase } from './supabase';

export async function notifySupabaseEvent(payload: Record<string, unknown>) {
  try {
    const { data, error } = await supabase.functions.invoke('send-booking-notification', {
      body: payload,
    });

    if (error) {
      console.error('notifySupabaseEvent failed:', error);
      return false;
    }

    console.info('notifySupabaseEvent succeeded:', data);
    return true;
  } catch (err) {
    console.error('notifySupabaseEvent failed:', err);
    return false;
  }
}
