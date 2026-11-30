
import { useCallback, useEffect, useState } from 'react';
import {
  fetchMessages,
  submitMessage,
  subscribeToNewMessages,
} from '../services/messageService.js';

export default function useMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    let initialLoaded = false;
    const incomingDuringLoad = [];
    const unsubscribe = subscribeToNewMessages((message) => {
      if (!active) return;

      if (!initialLoaded) {
        incomingDuringLoad.push(message);
        return;
      }

      setMessages((previous) => {
        if (previous.some((item) => item.id === message.id)) {
          return previous;
        }

        return [...previous, message];
      });
    });

    fetchMessages()
      .then((list) => {
        if (!active) return;

        const combined = [...list, ...incomingDuringLoad];
        const unique = [
          ...new Map(combined.map((item) => [item.id, item])).values(),
        ];

        setMessages(unique);
        initialLoaded = true;
      })
      .catch(() => {
        if (active) {
          setLoadError(
            'The sky could not load its messages. Please try again.'
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [reloadKey]);

  const reload = useCallback(() => {
  setLoading(true);
  setLoadError('');
  setReloadKey((key) => key + 1);
}, []);

  const add = useCallback(async (draft) => {
    const created = await submitMessage(draft);

    setMessages((previous) => {
      if (previous.some((item) => item.id === created.id)) {
        return previous;
      }

      return [...previous, created];
    });

    setLoadError('');
    return created;
  }, []);

  return {
    messages,
    loading,
    loadError,
    reload,
    add,
  };
}