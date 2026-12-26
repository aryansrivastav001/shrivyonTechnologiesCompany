export default function WhyUs() {
  return (
    <section id="why-us" className="w-full bg-[#F5F9FC] py-20 px-4 sm:px-12 text-left space-y-16">
      {/* Top Header Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side */}
        <div className="lg:col-span-8 space-y-4 text-left">
          <p className="text-xs sm:text-sm font-bold tracking-widest text-[#133373]">
            WHY SHRIVYON
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0e2246] leading-tight">
            A reliable partner for your digital journey
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-2">
            Modern technology, thoughtful execution, and clear communication at every step.
          </p>
        </div>

        {/* Right Side */}
        <div className="lg:col-span-4 text-left lg:text-right space-y-1">
          <h3 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0e2246]">
            5,000
          </h3>
          <p className="text-xs sm:text-sm font-bold tracking-widest text-gray-500">
            PROJECTS WORKED ON
          </p>
        </div>
      </div>

      {/* 6 Cards Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Card 01 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            01
          </div>
          <h4 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Modern Technology
          </h4>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            Current tools and development practices for dependable digital solutions.
          </p>
        </div>

        {/* Card 02 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            02
          </div>
          <h4 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Creative Solutions
          </h4>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            Thoughtful, attractive, and user-friendly digital experiences.
          </p>
        </div>

        {/* Card 03 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            03
          </div>
          <h4 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Quality Development
          </h4>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            Attention to clean code, responsive design, and performance.
          </p>
        </div>

        {/* Card 04 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            04
          </div>
          <h4 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Business Focus
          </h4>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            Solutions shaped around your requirements and goals.
          </p>
        </div>

        {/* Card 05 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            05
          </div>
          <h4 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Clear Communication
          </h4>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            Transparent updates and collaboration throughout the project.
          </p>
        </div>

        {/* Card 06 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            06
          </div>
          <h4 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Ongoing Support
          </h4>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            A long-term mindset and assistance beyond project delivery.
          </p>
        </div>
      </div>
    </section>
  );
}
