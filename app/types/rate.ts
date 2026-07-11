export type RateResponse = {
  amount: number;
  base: string;
  date: string;
  rates: {
    [key: string]: number;
  };
};
