export default function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-12 bg-white space-y-16">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto text-left space-y-4">
        <p className="text-xs sm:text-sm font-bold tracking-widest text-[#133373]">
          WHAT WE DO
        </p>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0e2246] leading-tight">
          Digital solutions for real business needs
        </h2>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-2 max-w-3xl">
          From your first website to a smarter digital platform, we help you move forward.
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Service 1 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F9FC] shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            01
          </div>
          <h5 className="text-xs sm:text-sm font-bold tracking-widest text-[#133373]">
            DEVELOPMENT
          </h5>
          <h4 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Website Development
          </h4>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            Modern, responsive, and professional websites that build your online identity and connect you with customers.
          </p>
        </div>

        {/* Service 2 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F9FC] shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            02
          </div>
          <h5 className="text-xs sm:text-sm font-bold tracking-widest text-[#133373]">
            APPLICATIONS
          </h5>
          <h4 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Web Applications
          </h4>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            Scalable, user-friendly web applications that simplify operations and deliver seamless experiences.
          </p>
        </div>

        {/* Service 3 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F9FC] shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            03
          </div>
          <h5 className="text-xs sm:text-sm font-bold tracking-widest text-[#133373]">
            OPTIMIZATION
          </h5>
          <h4 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Search Engine Optimization
          </h4>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            Practical SEO strategies to improve search visibility, attract organic traffic, and reach your audience.
          </p>
        </div>
      </div>
    </section>
  );
}
