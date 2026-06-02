import { Injectable } from '@angular/core';
import { environment } from '../../environments/environments';

declare let window: any;

@Injectable({ 
  providedIn: 'root' 
})
export class WalletService {

  account: string = '';

  async connectWallet() {
    if (!window.ethereum) throw new Error('MetaMask not found');
    await this.switchNetwork();
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    });
    this.account = accounts[0];
    return this.account;
  }
  async switchNetwork() {
    const chainIdHex = '0x' + environment.CHAIN_ID.toString(16);
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: chainIdHex }]
      });
    } 
    catch (error: any) {
      if (error.code === 4902) {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: chainIdHex,
            chainName: 'Sepolia',
            rpcUrls: ['https://sepolia.infura.io/v3/YOUR_PROJECT_ID'],
            nativeCurrency: {
              name: 'SepoliaETH',
              symbol: 'SepoliaETH',
              decimals: 18
            },
            blockExplorerUrls: ['https://sepolia.etherscan.io']
          }]
        });
      }
    }
  }
}