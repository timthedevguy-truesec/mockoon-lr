import type { TransactionEvent } from '../types/transaction';

interface TransactionListProps {
  events: TransactionEvent[];
  selectedId: string | null;
  onSelect: (event: TransactionEvent) => void;
}

const METHOD_COLORS: Record<string, string> = {
  get:    'badge-info',
  post:   'badge-success',
  put:    'badge-warning',
  patch:  'badge-warning',
  delete: 'badge-error',
};

function statusColor(code: number): string {
  if (code < 300) return 'text-success';
  if (code < 400) return 'text-info';
  if (code < 500) return 'text-warning';
  return 'text-error';
}

function formatTime(ms: number): string {
  return new Date(ms).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function TransactionList({ events, selectedId, onSelect }: TransactionListProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b border-base-300 bg-base-100 shrink-0">
        <h2 className="text-lg font-bold">Transactions</h2>
        <p className="text-xs text-base-content/60">
          {events.length} event{events.length !== 1 ? 's' : ''} received
        </p>
      </div>

      <ul className="overflow-y-auto flex-1 divide-y divide-base-200">
        {events.length === 0 ? (
          <li className="p-6 text-center text-base-content/50 text-sm">
            Waiting for events…
          </li>
        ) : (
          events.map((evt) => {
            const { request, response } = evt.transaction;
            const methodColor = METHOD_COLORS[request.method.toLowerCase()] ?? 'badge-neutral';
            const isSelected = selectedId === evt.id;
            return (
              <li key={evt.id}>
                <button
                  onClick={() => onSelect(evt)}
                  className={`w-full text-left px-4 py-3 hover:bg-base-100 transition-colors border-l-4 ${
                    isSelected ? 'bg-base-100 border-primary' : 'border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`badge badge-sm font-mono uppercase ${methodColor}`}>
                      {request.method}
                    </span>
                    <span className={`text-xs font-bold ${statusColor(response.statusCode)}`}>
                      {response.statusCode}
                    </span>
                    <span className="text-xs text-base-content/50 ml-auto shrink-0">
                      {formatTime(evt.transaction.timestampMs)}
                    </span>
                  </div>
                  <p className="text-sm font-medium truncate">{request.urlPath}</p>
                </button>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}
