import type { HttpHeader, TransactionEvent } from '../types/transaction';

interface TransactionDetailProps {
  event: TransactionEvent | null;
}

const METHOD_COLORS: Record<string, string> = {
  get:    'badge-info',
  post:   'badge-success',
  put:    'badge-warning',
  patch:  'badge-warning',
  delete: 'badge-error',
};

function statusBadgeClass(code: number): string {
  if (code < 300) return 'badge-success';
  if (code < 400) return 'badge-info';
  if (code < 500) return 'badge-warning';
  return 'badge-error';
}

function HeadersTable({ headers }: { headers: HttpHeader[] }) {
  if (!headers || headers.length === 0) {
    return <p className="text-xs text-base-content/40 italic">No headers</p>;
  }
  return (
    <div className="overflow-x-auto">
      <table className="table table-xs w-full">
        <thead>
          <tr>
            <th className="w-1/3">Key</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          {headers.map((h, i) => (
            <tr key={i}>
              <td className="font-mono text-secondary break-all">{h.key}</td>
              <td className="font-mono break-all text-base-content/80">{h.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BodyBlock({ body }: { body: string }) {
  if (!body) return <p className="text-xs text-base-content/40 italic">Empty body</p>;
  let formatted = body;
  try {
    formatted = JSON.stringify(JSON.parse(body), null, 2);
  } catch {
    // not JSON, show as-is
  }
  return (
    <pre className="bg-base-200 rounded-lg p-3 text-xs font-mono overflow-x-auto whitespace-pre-wrap break-all">
      {formatted}
    </pre>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h3 className="text-xs font-bold uppercase tracking-wider text-base-content/50 mb-2">{title}</h3>
      {children}
    </div>
  );
}

export function TransactionDetail({ event }: TransactionDetailProps) {
  if (!event) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-base-content/40">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <p className="text-sm">Select a transaction to view details</p>
      </div>
    );
  }

  const { request, response, routeUUID, routeResponseUUID, proxied, timestampMs } = event.transaction;
  const methodColor = METHOD_COLORS[request.method.toLowerCase()] ?? 'badge-neutral';

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header bar */}
      <div className="px-6 py-4 border-b border-base-300 shrink-0 bg-base-100">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span className={`badge font-mono uppercase ${methodColor}`}>{request.method}</span>
          <span className={`badge ${statusBadgeClass(response.statusCode)}`}>
            {response.statusCode} {response.statusMessage}
          </span>
          {proxied && <span className="badge badge-outline badge-sm">proxied</span>}
          <span className="text-xs text-base-content/50 ml-auto">
            {new Date(timestampMs).toLocaleString()}
          </span>
        </div>
        <p className="font-mono text-base font-semibold truncate">{request.urlPath}</p>
      </div>

      {/* Scrollable body */}
      <div className="overflow-y-auto flex-1 p-6">

        {/* Request */}
        <div className="card bg-base-100 border border-base-300 mb-5">
          <div className="card-body p-4">
            <h2 className="card-title text-sm mb-3">Request</h2>

            <Section title="General">
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                <span className="text-base-content/50">Method</span>
                <span className="font-mono uppercase">{request.method}</span>
                <span className="text-base-content/50">URL Path</span>
                <span className="font-mono break-all">{request.urlPath}</span>
                <span className="text-base-content/50">Route</span>
                <span className="font-mono break-all">{request.route}</span>
                {request.query && (
                  <>
                    <span className="text-base-content/50">Query String</span>
                    <span className="font-mono break-all">{request.query}</span>
                  </>
                )}
              </div>
            </Section>

            {Object.keys(request.queryParams).length > 0 && (
              <Section title="Query Params">
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                  {Object.entries(request.queryParams).map(([k, v]) => (
                    <>
                      <span key={`k-${k}`} className="font-mono text-secondary">{k}</span>
                      <span key={`v-${k}`} className="font-mono break-all">{v}</span>
                    </>
                  ))}
                </div>
              </Section>
            )}

            <Section title="Headers">
              <HeadersTable headers={request.headers} />
            </Section>

            <Section title="Body">
              <BodyBlock body={request.body} />
            </Section>
          </div>
        </div>

        {/* Response */}
        <div className="card bg-base-100 border border-base-300 mb-5">
          <div className="card-body p-4">
            <h2 className="card-title text-sm mb-3">Response</h2>

            <Section title="Status">
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                <span className="text-base-content/50">Status Code</span>
                <span className={`font-bold ${statusBadgeClass(response.statusCode).replace('badge-', 'text-')}`}>
                  {response.statusCode} {response.statusMessage}
                </span>
              </div>
            </Section>

            <Section title="Headers">
              <HeadersTable headers={response.headers} />
            </Section>

            <Section title="Body">
              <BodyBlock body={response.body} />
            </Section>
          </div>
        </div>

        {/* Meta */}
        <div className="card bg-base-100 border border-base-300">
          <div className="card-body p-4">
            <h2 className="card-title text-sm mb-3">Metadata</h2>
            <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
              <span className="text-base-content/50 shrink-0">Route UUID</span>
              <span className="font-mono text-xs break-all">{routeUUID}</span>
              <span className="text-base-content/50 shrink-0">Route Response UUID</span>
              <span className="font-mono text-xs break-all">{routeResponseUUID}</span>
              <span className="text-base-content/50 shrink-0">Proxied</span>
              <span>{proxied ? 'Yes' : 'No'}</span>
              <span className="text-base-content/50 shrink-0">Timestamp</span>
              <span className="font-mono text-xs">{timestampMs} ({new Date(timestampMs).toLocaleString()})</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
