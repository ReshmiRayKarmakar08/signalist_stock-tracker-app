import { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="grid min-h-screen grid-cols-1 lg:grid-cols-2 bg-black text-gray-400">

      {/* LEFT */}
      <section className="flex flex-col justify-center px-8 lg:px-16 bg-black">
        <Link href="/" className="mb-8">
          <Image
            src="/assets/icons/logo.svg"
            alt="Signalist logo"
            width={140}
            height={32}
            className="h-8 w-auto"
          />
        </Link>

        <div className="w-full max-w-md">
          {children}
        </div>
      </section>

      {/* RIGHT */}
      <section className="hidden lg:flex flex-col bg-[#0f0f0f] p-10 overflow-hidden">

        {/* TESTIMONIAL — top portion */}
        <div className="mb-8">
          <blockquote className="text-lg text-gray-200 mb-6 leading-relaxed">
            Signalist turned my watchlist into a winning list. The alerts are
            spot-on, and I feel more confident making moves in the market
          </blockquote>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-semibold">- Ethan R.</p>
              <p className="text-gray-500 text-sm">Retail Investor</p>
            </div>

            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Image
                  key={star}
                  src="/assets/icons/star.svg"
                  alt="Star"
                  width={20}
                  height={20}
                />
              ))}
            </div>
          </div>
        </div>

        {/* DASHBOARD PREVIEW — bottom portion, visible screenshot */}
        <div className="relative flex-1 rounded-xl overflow-hidden border border-gray-800">
          <Image
            src="/assets/images/dashboard-preview.png"
            alt="Dashboard Preview"
            fill
            className="object-cover object-top"
            priority
          />
        </div>

      </section>

    </main>
  );
};

export default Layout;