import { useState } from 'react';
import './App.css';
import { useTransactionEvents } from './hooks/useTransactionEvents';
import { TransactionList } from './components/TransactionList';
import { TransactionDetail } from './components/TransactionDetail';
import type { TransactionEvent } from './types/transaction';

function App() {
  const { events, connected, error } = useTransactionEvents();
  const [selected, setSelected] = useState<TransactionEvent | null>(null);

  return (
    <div className="flex flex-col h-screen bg-base-100 text-base-content">
      {/* Navbar */}
      <div className="navbar bg-base-100 border-b border-base-300 shrink-0 px-4">
        <div className="navbar-start">
          <span className="text-xl font-bold tracking-tight">Mockoon Event Monitor</span>
        </div>
        <div className="navbar-end gap-2">
          {error ? (
            <div className="badge badge-error gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-current animate-pulse" />
              {error}
            </div>
          ) : connected ? (
            <div className="badge badge-success gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-current animate-pulse" />
              Connected
            </div>
          ) : (
            <div className="badge badge-warning gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-current" />
              Connecting…
            </div>
          )}
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Event list panel */}
        <div className="w-72 shrink-0 border-r border-base-300 bg-base-200 flex flex-col overflow-hidden">
          <TransactionList
            events={events}
            selectedId={selected?.id ?? null}
            onSelect={setSelected}
          />
        </div>

        {/* Detail panel */}
        <div className="flex-1 bg-base-200 overflow-hidden">
          <TransactionDetail event={selected} />
        </div>
      </div>
    </div>
  );
}

export default App;
