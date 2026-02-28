export interface HttpHeader {
  key: string;
  value: string;
}

export interface TransactionRequest {
  method: string;
  urlPath: string;
  route: string;
  params: Array<Record<string, string>>;
  query: string;
  queryParams: Record<string, string>;
  body: string;
  headers: HttpHeader[];
}

export interface TransactionResponse {
  statusCode: number;
  statusMessage: string;
  headers: HttpHeader[];
  body: string;
}

export interface Transaction {
  request: TransactionRequest;
  response: TransactionResponse;
  routeResponseUUID: string;
  routeUUID: string;
  proxied: boolean;
  timestampMs: number;
}

export interface TransactionEvent {
  id: string;
  timestamp: string;
  transaction: Transaction;
}

