import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AdminService } from '../../../core/services/admin.service';
import { PromotionService } from '../../../core/services/promotion.service';
import { NotificationService } from '../../../core/services/notification.service';
import { PromoCodeDto, CreatePromotionDto, UpdatePromotionDto } from '../../../core/models/promotion.models';

@Component({
  selector: 'app-manage-promotions',
  imports: [FormsModule, RouterLink, DatePipe],
  templateUrl: './manage-promotions.html',
  styleUrl: './manage-promotions.css'
})
export class ManagePromotions implements OnInit {
  promos: PromoCodeDto[] = [];
  loading = true;
  showModal = false;
  saving = false;
  editingId: number | null = null;

  form: any = {
    code: '', description: '', discountPercent: 10,
    validFrom: '', validTo: '', usageLimit: 100,
    hotelId: null, isActive: true
  };

  constructor(
    private adminService: AdminService,
    private promoService: PromotionService,
    private notif: NotificationService
  ) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.promoService.getActive().subscribe({
      next: (data) => { this.promos = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  openCreate(): void {
    this.editingId = null;
    this.form = {
      code: '', description: '', discountPercent: 10,
      validFrom: '', validTo: '', usageLimit: 100,
      hotelId: null, isActive: true
    };
    this.showModal = true;
  }

  save(): void {
    this.saving = true;
    if (this.editingId) {
      const dto: UpdatePromotionDto = {
        description: this.form.description,
        discountPercent: this.form.discountPercent,
        validFrom: this.form.validFrom,
        validTo: this.form.validTo,
        isActive: this.form.isActive,
        usageLimit: this.form.usageLimit
      };
      this.adminService.updatePromotion(this.editingId, dto).subscribe({
        next: () => {
          this.saving = false; this.showModal = false;
          this.notif.success('Promotion updated'); this.load();
        },
        error: (err) => {
          this.saving = false;
          this.notif.error(err.error?.message || 'Update failed');
        }
      });
    } else {
      const dto: CreatePromotionDto = {
        code: this.form.code,
        description: this.form.description,
        discountPercent: this.form.discountPercent,
        validFrom: this.form.validFrom,
        validTo: this.form.validTo,
        usageLimit: this.form.usageLimit,
        hotelId: this.form.hotelId || undefined
      };
      this.adminService.createPromotion(dto).subscribe({
        next: () => {
          this.saving = false; this.showModal = false;
          this.notif.success('Promotion created'); this.load();
        },
        error: (err) => {
          this.saving = false;
          this.notif.error(err.error?.message || 'Create failed');
        }
      });
    }
  }

  deletePromo(id: number): void {
    if (!confirm('Delete this promotion?')) return;
    this.adminService.deletePromotion(id).subscribe({
      next: () => { this.notif.success('Promotion deleted'); this.load(); },
      error: (err) => this.notif.error(err.error?.message || 'Delete failed')
    });
  }
}
