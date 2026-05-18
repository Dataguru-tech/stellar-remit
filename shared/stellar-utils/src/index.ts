import * as StellarSdk from '@stellar/stellar-sdk';

export const TESTNET_RPC = 'https://soroban-testnet.stellar.org';
export const HORIZON_TESTNET = 'https://horizon-testnet.stellar.org';

export function isValidStellarKey(key: string): boolean {
  try {
    StellarSdk.Keypair.fromPublicKey(key);
    return true;
  } catch {
    return false;
  }
}

export function stroopsToXLM(stroops: bigint): string {
  return (Number(stroops) / 10_000_000).toFixed(7);
}
