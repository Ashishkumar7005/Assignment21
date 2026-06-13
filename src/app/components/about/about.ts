import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html'
})
export class AboutComponent {
  features = [
    { icon: '🎯', title: 'Our Mission', desc: 'To make premium tech accessible and enjoyable for everyone. We hand-pick every product in our catalogue.' },
    { icon: '🌍', title: 'Global Reach', desc: 'Shipping to 80+ countries. Our partners ensure your order arrives safely, no matter where you are.' },
    { icon: '🛡', title: 'Trusted Platform', desc: '30-day returns, genuine warranty, and 24/7 customer support. Shop with complete peace of mind.' },
    { icon: '⚡', title: 'Fast Delivery', desc: 'Express delivery available on all orders. Real-time tracking from warehouse to your doorstep.' },
    { icon: '💳', title: 'Secure Payments', desc: 'PCI-compliant checkout. We accept cards, UPI, wallets and net banking — fully encrypted.' },
    { icon: '🤝', title: 'Dedicated Support', desc: 'Our team is available round-the-clock via chat, email and phone. We are here when you need us.' }
  ];
}
