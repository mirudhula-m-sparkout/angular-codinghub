import { Injectable } from '@angular/core';
import { ethers } from 'ethers';

declare let window: any;

@Injectable({ 
  providedIn: 'root' 
})

export class ContractService {

  private address = '0x8cf1B9e472A2E4F23d61033887A99d97dc940099';
  private abi = [
    "function setName(string _name)",
    "function getName() view returns (string)"
  ];

  private async getContract() {
    if (!window.ethereum) throw new Error('MetaMask not found');
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    return new ethers.Contract(this.address, this.abi, signer);
  }

  async setName(name: string) {
    const contract = await this.getContract();
    const tx = await contract['setName'](name);
    return await tx.wait();
  }
  
 async getName() {
  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const code = await provider.getCode(this.address);
    console.log('CONTRACT CODE:', code);
    const contract = await this.getContract();
    const value = await contract['getName']();
    console.log('NAME FROM CONTRACT:', value);
    return value;
  } 
  catch (err) {
    console.error('GETNAME ERROR:', err);
    return '';
  }
}
}