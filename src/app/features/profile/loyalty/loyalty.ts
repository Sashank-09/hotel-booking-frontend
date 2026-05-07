import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { LoyaltyService } from '../../../core/services/loyalty.service';
import { LoyaltyDto } from '../../../core/models/loyalty.models';

@Component({
  selector: 'app-loyalty',
  imports: [DatePipe],
  template: `
    <div class="page-wrapper">
      <div class="container" style="max-width: 800px;">
        <div class="section-header animate-fade-in-up">
          <h1>Loyalty Program</h1>
          <p>Earn points with every stay and unlock exclusive rewards</p>
        </div>

        @if (loading) {
          <div class="spinner-center"><div class="spinner"></div></div>
        } @else if (loyalty) {
          <!-- Tier Card -->
          <div class="tier-card glass-card-static animate-fade-in-up" style="animation-delay: 0.1s;">
            <div class="tier-header">
              <div class="tier-icon">{{ getTierIcon() }}</div>
              <div>
                <h2 class="tier-name">{{ loyalty.tier }} Member</h2>
                <p class="tier-user">{{ loyalty.userName }}</p>
              </div>
            </div>
            <div class="tier-stats">
              <div class="tier-stat">
                <span class="stat-val">{{ loyalty.totalPoints }}</span>
                <span class="stat-lbl">Total Points</span>
              </div>
              <div class="tier-stat">
                <span class="stat-val">{{ loyalty.pointsToNextTier }}</span>
                <span class="stat-lbl">Points to Next Tier</span>
              </div>
              <div class="tier-stat">
                <span class="stat-val">{{ loyalty.transactions.length }}</span>
                <span class="stat-lbl">Transactions</span>
              </div>
            </div>
            @if (loyalty.pointsToNextTier > 0) {
              <div class="progress-section">
                <div class="progress-bar">
                  <div class="progress-fill" [style.width]="getProgressPercent() + '%'"></div>
                </div>
                <p class="progress-text">{{ getProgressPercent().toFixed(0) }}% to next tier</p>
              </div>
            }
          </div>

          <!-- Transaction History -->
          <div class="animate-fade-in-up" style="animation-delay: 0.2s;">
            <h2 style="font-size: 1.2rem; margin: 32px 0 16px;">Transaction History</h2>
            @if (loyalty.transactions.length === 0) {
              <div class="empty-state">
                <h3>No transactions yet</h3>
                <p>Make your first booking to start earning points!</p>
              </div>
            } @else {
              <div class="glass-card-static">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Reservation</th>
                      <th>Description</th>
                      <th>Points</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (tx of loyalty.transactions; track tx.reservationNumber) {
                      <tr>
                        <td><span style="color: var(--gold); font-family: monospace; font-size: 0.82rem;">{{ tx.reservationNumber }}</span></td>
                        <td>{{ tx.description }}</td>
                        <td><span style="color: var(--success); font-weight: 600;">+{{ tx.pointsEarned }}</span></td>
                        <td>{{ tx.date | date:'mediumDate' }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            }
          </div>
        } @else {
          <div class="empty-state">
            <h3>Unable to load loyalty data</h3>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .tier-card { text-align: center; }
    .tier-header { display: flex; align-items: center; justify-content: center; gap: 16px; margin-bottom: 28px; }
    .tier-icon { font-size: 2.5rem; }
    .tier-name { font-size: 1.4rem; font-weight: 700; background: linear-gradient(135deg, #D4AF37, #F0D060); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .tier-user { color: var(--text-muted); font-size: 0.9rem; }
    .tier-stats { display: flex; justify-content: center; gap: 48px; margin-bottom: 24px; }
    .tier-stat { display: flex; flex-direction: column; align-items: center; }
    .stat-val { font-size: 1.8rem; font-weight: 700; color: var(--text-primary); }
    .stat-lbl { font-size: 0.78rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }
    .progress-section { max-width: 400px; margin: 0 auto; }
    .progress-bar { height: 8px; background: var(--surface); border-radius: 4px; overflow: hidden; }
    .progress-fill { height: 100%; background: linear-gradient(90deg, #D4AF37, #F0D060); border-radius: 4px; transition: width 0.6s ease; }
    .progress-text { font-size: 0.82rem; color: var(--text-muted); margin-top: 8px; }
    @media (max-width: 480px) { .tier-stats { flex-direction: column; gap: 16px; } }
  `]
})
export class Loyalty implements OnInit {
  loyalty: LoyaltyDto | null = null;
  loading = true;

  constructor(private loyaltyService: LoyaltyService) {}

  ngOnInit(): void {
    this.loyaltyService.getMySummary().subscribe({
      next: (data) => { this.loyalty = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  getTierIcon(): string {
    switch (this.loyalty?.tier?.toLowerCase()) {
      case 'gold': return '🥇';
      case 'silver': return '🥈';
      case 'platinum': return '💎';
      default: return '🏅';
    }
  }

  getProgressPercent(): number {
    if (!this.loyalty) return 0;
    const total = this.loyalty.totalPoints + this.loyalty.pointsToNextTier;
    return total > 0 ? (this.loyalty.totalPoints / total) * 100 : 0;
  }
}
