export interface PromoCodeDto {
  code: string;
  description: string;
  discountPercent: number;
  validTo: string;
}

export interface ApplyPromoDto {
  code: string;
  originalAmount: number;
}

export interface PromoResultDto {
  isValid: boolean;
  message: string;
  discountPercent: number;
  discountAmount: number;
  finalAmount: number;
}

export interface CreatePromotionDto {
  code: string;
  description: string;
  discountPercent: number;
  validFrom: string;
  validTo: string;
  usageLimit: number;
  hotelId?: number;
}

export interface UpdatePromotionDto {
  description: string;
  discountPercent: number;
  validFrom: string;
  validTo: string;
  isActive: boolean;
  usageLimit: number;
}
