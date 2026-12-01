import { supabase } from '../lib/supabase.js';

function formatMessage(row) {
  return {
    id: row.id,
    title: row.title ?? '',
    body: row.body,
    createdAt: row.created_at,
  };
}

export async function fetchMessages() {
  const { data, error } = await supabase
    .from('messages')
    .select('id, title, body, created_at')
    .order('created_at', { ascending: false })
    .limit(100);

  if (error) throw error;

  // Reverse so older messages appear first.
  return (data ?? []).reverse().map(formatMessage);
}

export async function submitMessage({ title, body, turnstileToken }) {
  const { data, error } = await supabase.functions.invoke(
    'submit-message',
    {
      body: {
        title: title.trim(),
        body: body.trim(),
        turnstileToken,
      },
    }
  );

  if (error) throw error;

  if (!data?.message) {
    throw new Error('Invalid response from submission service.');
  }

  return {
    id: data.message.id,
    title: data.message.title ?? '',
    body: data.message.body,
    createdAt: data.message.createdAt,
  };
}

export function subscribeToNewMessages(onMessage) {
  const channel = supabase
    .channel('caelum-messages')
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
      },
      (payload) => {
        console.log('[CAELUM Realtime] New message received:', payload.new);
        onMessage(formatMessage(payload.new));
      }
    )
    .subscribe((status, err) => {
      console.log('[CAELUM Realtime]', status, err ?? '');
    });

  return () => {
    supabase.removeChannel(channel);
  };
}