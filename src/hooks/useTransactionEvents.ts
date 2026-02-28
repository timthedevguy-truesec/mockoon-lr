import { useEffect, useState, useRef } from 'react';
import type { Transaction, TransactionEvent } from '../types/transaction';
import { SSE_URL } from '../config';

export function useTransactionEvents() {
  const [events, setEvents] = useState<TransactionEvent[]>([]);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const counterRef = useRef(0);

  useEffect(() => {
    let es: EventSource;
    let retryTimeout: ReturnType<typeof setTimeout>;

    function connect() {
      es = new EventSource(SSE_URL);

      es.onopen = () => {
        setConnected(true);
        setError(null);
      };

      es.onmessage = (e) => {
        try {
          const data = JSON.parse(e.data);
          if (data.event === 'transaction-complete' && data.transaction) {
            const newEvent: TransactionEvent = {
              id: `${Date.now()}-${counterRef.current++}`,
              timestamp: new Date().toISOString(),
              transaction: data.transaction as Transaction,
            };
            setEvents((prev) => [newEvent, ...prev]);
          }
        } catch {
          // ignore parse errors
        }
      };

      es.onerror = () => {
        setConnected(false);
        setError('Connection lost. Retrying...');
        es.close();
        retryTimeout = setTimeout(connect, 3000);
      };
    }

    connect();

    return () => {
      es?.close();
      clearTimeout(retryTimeout);
    };
  }, []);

  return { events, connected, error };
}

