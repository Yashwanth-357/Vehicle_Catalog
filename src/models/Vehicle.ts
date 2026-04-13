import mongoose, { Schema, Document } from 'mongoose';

export interface IVehicle extends Document {
  make: string;
  model: string;
  horsepower: number;
  slug: string;
  description: string;
  image: string;
}


const VehicleSchema: Schema = new Schema({
  make: { type: String, required: true },
  model: { type: String, required: true },
  horsepower: { type: Number, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
}, {
  timestamps: true,
});

// For Next.js to avoid re-compilation of model in dev mode
export default mongoose.models.Vehicle || mongoose.model<IVehicle>('Vehicle', VehicleSchema);
