export type MarketPair = {
  pair: string;
  rate: number;
  change: number;
};

export type MarketState = {
  data: MarketPair[];
  loading: boolean;
  error: string | null;
};
