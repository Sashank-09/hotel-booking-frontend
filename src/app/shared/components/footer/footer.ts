import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-grid">
          <div class="footer-brand">
            <span class="brand-icon">✦</span>
            <span class="brand-name">LuxeStay</span>
            <p class="brand-tagline">Experience luxury at every stay. Book premium hotels worldwide with exclusive benefits and rewards.</p>
          </div>
          <div class="footer-links">
            <h4>Explore</h4>
            <a href="/">Hotels</a>
            <a href="/bookings">My Bookings</a>
            <a href="/loyalty">Loyalty Program</a>
          </div>
          <div class="footer-links">
            <h4>Support</h4>
            <a>Help Center</a>
            <a>Contact Us</a>
            <a>Terms of Service</a>
          </div>
          <div class="footer-links">
            <h4>Connect</h4>
            <a>Facebook</a>
            <a>Twitter</a>
            <a>Instagram</a>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2026 LuxeStay. All rights reserved. Crafted with ✦ for luxury travelers.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: rgba(10, 14, 23, 0.95);
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      padding: 60px 0 30px;
      margin-top: 80px;
    }
    .footer-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 24px;
    }
    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 40px;
      margin-bottom: 40px;
    }
    .footer-brand {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .brand-icon {
      font-size: 1.5rem;
      background: linear-gradient(135deg, #D4AF37, #F0D060);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .brand-name {
      font-size: 1.3rem;
      font-weight: 700;
      background: linear-gradient(135deg, #D4AF37, #F0D060);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-top: -8px;
    }
    .brand-tagline {
      color: var(--text-muted);
      font-size: 0.88rem;
      line-height: 1.6;
      max-width: 300px;
    }
    .footer-links {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .footer-links h4 {
      color: var(--text-primary);
      font-size: 0.85rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }
    .footer-links a {
      color: var(--text-muted);
      font-size: 0.88rem;
      text-decoration: none;
      transition: color 0.2s;
      cursor: pointer;
    }
    .footer-links a:hover {
      color: var(--gold);
    }
    .footer-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      padding-top: 24px;
      text-align: center;
    }
    .footer-bottom p {
      color: var(--text-muted);
      font-size: 0.82rem;
    }
    @media (max-width: 768px) {
      .footer-grid {
        grid-template-columns: 1fr 1fr;
        gap: 30px;
      }
    }
    @media (max-width: 480px) {
      .footer-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class Footer {}
