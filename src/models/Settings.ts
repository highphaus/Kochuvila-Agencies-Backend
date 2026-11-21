import mongoose, { Schema, Document } from 'mongoose';

export interface ISettings extends Document {
  deliveryCharge: number;
  freeDeliveryThreshold: number;
  handlingCharge: number;
  expressDeliveryCharge: number;
  taxRate: number;
  minOrderValue: number;
  enableCod: boolean;
  codExtraCharge: number;
  deliveryNotice: string;
  updatedAt: Date;
}

const SettingsSchema = new Schema<ISettings>(
  {
    deliveryCharge: { type: Number, default: 0 },
    freeDeliveryThreshold: { type: Number, default: 0 },
    handlingCharge: { type: Number, default: 0 },
    expressDeliveryCharge: { type: Number, default: 0 },
    taxRate: { type: Number, default: 0 },
    minOrderValue: { type: Number, default: 0 },
    enableCod: { type: Boolean, default: true },
    codExtraCharge: { type: Number, default: 0 },
    deliveryNotice: {
      type: String,
      default: 'Careful doorstep delivery & unboxing across Kerala (Pangode & Kallara Showrooms)',
    },
  },
  { timestamps: true }
);

export const SettingsModel =
  mongoose.models.Settings || mongoose.model<ISettings>('Settings', SettingsSchema);
