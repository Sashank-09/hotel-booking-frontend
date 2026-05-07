export interface LoyaltyDto {
  userId: string;
  userName: string;
  totalPoints: number;
  tier: string;
  pointsToNextTier: number;
  transactions: LoyaltyTransactionDto[];
}

export interface LoyaltyTransactionDto {
  reservationNumber: string;
  description: string;
  pointsEarned: number;
  date: string;
}
