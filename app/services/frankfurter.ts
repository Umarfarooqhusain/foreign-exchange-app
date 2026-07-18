const BASE_URL = "https://api.frankfurter.dev/v1";

export async function getCurrencies() {
  const response = await fetch(`${BASE_URL}/currencies`);

  return response.json();
}

export async function getLatestRates(base: string) {
  const response = await fetch(`${BASE_URL}/latest?base=${base}`);

  return response.json();
}

export async function getPairRate(base: string, symbol: string) {
  const response = await fetch(
    `${BASE_URL}/latest?base=${base}&symbols=${symbol}`,
  );

  return response.json();
}

export async function getHistory(
  start: string,
  end: string,
  base: string,
  symbol: string,
) {
  const response = await fetch(
    `${BASE_URL}/${start}..${end}?base=${base}&symbols=${symbol}`,
  );

  return response.json();
}
export async function getHistoryRates(
  start: string,
  end: string,
  base: string,
  symbol: string,
) {
  const response = await fetch(
    `${BASE_URL}/${start}..${end}?base=${base}&symbols=${symbol}`,
  );

  return response.json();
}
export async function getMarketRates() {
  const response = await fetch(`${BASE_URL}/latest?base=USD`);

  if (!response.ok) {
    throw new Error("Failed to fetch market data");
  }

  return response.json();
}
export async function getSupportedCurrencies(base: string) {
  const response = await fetch(`${BASE_URL}/latest?base=${base}`);

  if (!response.ok) {
    throw new Error("Failed to fetch supported currencies");
  }

  const data = await response.json();

  return Object.keys(data.rates);
}
