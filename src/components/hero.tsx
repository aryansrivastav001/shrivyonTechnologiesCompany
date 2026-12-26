import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-[45vh] sm:h-[75vh] lg:h-[75vh] overflow-hidden flex items-center">
      {/* Background Image */}
      <Image
        src="/images/office.jpg"
        alt="shrivyon technologies basti"
        fill
        className="object-cover object-center w-full h-full"
        priority
      />

      {/* Left side text container */}
      <div className="relative z-10 max-w-xl mx-4 sm:mx-12 p-6 sm:p-10 rounded-2xl bg-[#3A3939]/[0.60] text-[#F2F2F2] shadow-xl">
        <h5 className="text-xs sm:text-sm font-bold tracking-widest mb-3 text-[#F2F2F2]">
          WEB DEVELOPMENT &nbsp;•&nbsp; WEB APPS &nbsp;•&nbsp; SEO
        </h5>
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4 text-[#F2F2F2]">
          Innovating Ideas.<br />Building Digital Futures.
        </h1>
        <p className="text-xs sm:text-sm lg:text-base text-[#F2F2F2] leading-relaxed mb-6">
          We transform business ideas into powerful digital experiences through modern website development, web applications, and effective SEO solutions.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 items-center">
          <Link
            href="#services"
            className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg bg-[#133373] text-[#F2F2F2] font-semibold text-xs sm:text-sm transition-all duration-200 hover:bg-[#1b48a0] active:bg-[#1b48a0] active:scale-95 shadow-md hover:shadow-xl cursor-pointer text-center inline-block"
          >
            Explore the Services
          </Link>
          <Link
            href="#contact"
            className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg bg-transparent border border-white text-[#F2F2F2] font-semibold text-xs sm:text-sm transition-all duration-200 hover:bg-white/20 active:bg-white/30 active:scale-95 shadow-md hover:shadow-xl cursor-pointer text-center inline-block"
          >
            Let’s Work Together
          </Link>
        </div>
      </div>
    </section>
  );
}
