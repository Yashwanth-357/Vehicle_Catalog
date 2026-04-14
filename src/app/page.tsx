import Link from "next/link";
import Image from "next/image";
import dbConnect from "@/lib/mongodb";
import Vehicle from "@/models/Vehicle";

export const dynamic = 'force-dynamic';

export default async function Home() {
  await dbConnect();
  
  const vehicles = await Vehicle.find().sort({ createdAt: -1 });


  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="mb-16 max-w-2xl">
        <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-accent">Exclusive Collection</h2>
        <h1 className="mt-4 text-5xl font-black tracking-tighter text-white sm:text-7xl">
          Engineered for <br />
          <span className="text-white/20">Pure Performance.</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-2">
        {vehicles.map((vehicle: any) => (
          <Link
            key={vehicle._id.toString()}
            href={`/cars/${vehicle.slug}`}
            className="glass hover-card group relative block overflow-hidden rounded-3xl"
          >
            <div className="aspect-[16/9] w-full overflow-hidden">
              <Image
                src={vehicle.image}
                alt={`${vehicle.make} ${vehicle.model}`}
                width={1000}
                height={562}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            </div>

            <div className="absolute bottom-0 left-0 w-full p-8">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-accent">
                    {vehicle.make}
                  </p>
                  <h3 className="mt-1 text-3xl font-black tracking-tight text-white">
                    {vehicle.model}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black italic tracking-tighter text-white">
                    {vehicle.horsepower}
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                    BHP
                  </p>
                </div>
              </div>
              
              <div className="mt-6 flex h-1 w-full bg-white/10 overflow-hidden rounded-full">
                <div className="h-full w-0 bg-accent transition-all duration-700 group-hover:w-full" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}


