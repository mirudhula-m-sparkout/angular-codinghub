import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WalletService } from '../../../services/wallet-service'
import { ContractService } from '../../../services/contract-service';

@Component({
  selector: 'app-wallet-component',
  templateUrl: './wallet-component.html',
  styleUrls: ['./wallet-component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class WalletComponent {

  account: string = '';
  name: string = '';
  newName: string = '';

  constructor(private wallet: WalletService, private contract: ContractService) {}

  async connect() {
    this.account = await this.wallet.connectWallet();
  }
  async setName() {
    try {
      await this.contract.setName(this.newName);
      setTimeout(async () => {
        this.name = await this.contract.getName();
      }, 1500);
      alert('Name updated');
    } catch (err) {
      console.error(err);
    }
  }
  async getName() {
    this.name = await this.contract.getName();
  }
}