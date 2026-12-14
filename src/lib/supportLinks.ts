export const SOCIABUZZ_URL = "https://sociabuzz.com/pangeranpramukadev/tribe";
export const OPEN_COLLECTIVE_URL = SOCIABUZZ_URL;
export const PATREON_URL = SOCIABUZZ_URL;

export type CryptoMethod = {
  name: string;
  ticker: string;
  network: string;
  address: string;
  qr: string;
};

export const CRYPTO_METHODS: readonly CryptoMethod[] = [
  {
    name: "SociaBuzz",
    ticker: "TRIBE",
    network: "SociaBuzz",
    address: "https://sociabuzz.com/pangeranpramukadev/tribe",
    qr: "/donations/sociabuzz.png",
  },
];
