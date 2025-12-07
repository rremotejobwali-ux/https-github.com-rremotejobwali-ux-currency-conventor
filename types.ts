export interface Currency {
  code: string;
  name: string;
  flag: string;
  symbol: string;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface ConversionResult {
  amount: number;
  from: string;
  to: string;
  convertedAmount: number | string; // String if exact parsing fails but text exists
  rate: number | string;
  explanation: string;
  timestamp: string;
  sources: GroundingChunk[];
}

export interface HistoryDataPoint {
  date: string;
  rate: number;
}
