export interface RemitTransfer {
  id: string;
  sender: string;
  recipient: string;
  assetCode: string;
  amount: string;
  status: 'pending' | 'escrowed' | 'claimed' | 'refunded';
  contractId?: string;
  createdAt: Date;
}

export interface WalletState {
  publicKey: string | null;
  connected: boolean;
  network: 'testnet' | 'mainnet';
}
