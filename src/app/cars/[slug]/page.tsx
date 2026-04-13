import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import dbConnect from '@/lib/mongodb';
import Vehicle from '@/models/Vehicle';
import Link from 'next/link';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  await dbConnect();
  const vehicles = await Vehicle.find({}, { slug: 1 });
  return vehicles.map((vehicle) => ({
    slug: vehicle.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await dbConnect();
  const vehicle = await Vehicle.findOne({ slug });

  if (!vehicle) {
    return {
      title: 'Vehicle Not Found',
    };
  }

  return {
    title: `${vehicle.make} ${vehicle.model} | Veloce Catalog`,
    description: `Technical specifications and details for the ${vehicle.make} ${vehicle.model} producing ${vehicle.horsepower} BHP.`,
  };
}

export default async function VehiclePage({ params }: Props) {
  const { slug } = await params;
  await dbConnect();
  const vehicle = await Vehicle.findOne({ slug });

  if (!vehicle) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <Link 
        href="/" 
        className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-white/40 hover:text-accent transition-colors mb-12"
      >
        <span className="mr-2">←</span> Back to Collection
      </Link>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
        <div className="relative group overflow-hidden rounded-[2.5rem] glass">
          <Image
            src={vehicle.image}
            alt={`${vehicle.make} ${vehicle.model}`}
            width={1200}
            height={800}
            className="h-full w-full object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold uppercase tracking-[0.4em] text-accent">
            {vehicle.make}
          </p>
          <h1 className="mt-4 text-6xl font-black tracking-tighter text-white sm:text-8xl">
            {vehicle.model}
          </h1>

          <div className="mt-12 grid grid-cols-2 gap-8 border-y border-white/5 py-10">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                Horsepower
              </p>
              <p className="mt-2 text-4xl font-black italic tracking-tighter text-white">
                {vehicle.horsepower} <span className="text-xl not-italic opacity-30">BHP</span>
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                0-100 KM/H
              </p>
              <p className="mt-2 text-4xl font-black italic tracking-tighter text-white">
                ~3.2 <span className="text-xl not-italic opacity-30">SEC</span>
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                Engine
              </p>
              <p className="mt-2 text-2xl font-black tracking-tighter text-white uppercase opacity-70">
                Turbocharged
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                Drivetrain
              </p>
              <p className="mt-2 text-2xl font-black tracking-tighter text-white uppercase opacity-70">
                AWD/RWD
              </p>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/50">Overview</h3>
            <p className="mt-4 text-lg leading-relaxed text-white/60">
              {vehicle.description}
            </p>
          </div>

          <button className="mt-16 w-full rounded-2xl bg-white py-5 text-sm font-black uppercase tracking-widest text-black transition-all hover:bg-accent hover:text-white sm:w-max sm:px-12">
            Enquire Now
          </button>
        </div>
      </div>
    </div>
  );
}

