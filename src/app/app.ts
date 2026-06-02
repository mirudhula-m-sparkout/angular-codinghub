import { Component, signal } from '@angular/core';
import { WalletComponent } from './components/wallet/wallet-component/wallet-component';
@Component({
  selector: 'app-root',
  imports: 
  [
    // RouterOutlet,
   WalletComponent
  ],
  standalone:true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hoodi-web3-app');
}
