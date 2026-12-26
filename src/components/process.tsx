export default function Process() {
  return (
    <section id="process" className="py-20 px-4 sm:px-12 bg-white space-y-16">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto text-left space-y-4">
        <p className="text-xs sm:text-sm font-bold tracking-widest text-[#133373]">
          HOW WE WORK
        </p>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0e2246] leading-tight">
          From first conversation to launch
        </h2>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-2 max-w-3xl">
          A transparent, structured process keeps every project moving in the right direction.
        </p>
      </div>

      {/* Process Steps Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Step 1 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F9FC] shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            01
          </div>
          <h5 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Understand
          </h5>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            We learn about your goals, audience, and requirements.
          </p>
        </div>

        {/* Step 2 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F9FC] shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            02
          </div>
          <h5 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Plan
          </h5>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            We map the scope, roadmap, and suitable technology.
          </p>
        </div>

        {/* Step 3 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F9FC] shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            03
          </div>
          <h5 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Design
          </h5>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            We shape clear, user-friendly UI/UX experiences.
          </p>
        </div>

        {/* Step 4 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F9FC] shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            04
          </div>
          <h5 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Develop
          </h5>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            We turn approved designs into working solutions.
          </p>
        </div>

        {/* Step 5 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F9FC] shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            05
          </div>
          <h5 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Test
          </h5>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            We check functionality, responsiveness, and quality.
          </p>
        </div>

        {/* Step 6 */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F9FC] shadow-md space-y-3 text-left">
          <div className="text-xl sm:text-2xl font-extrabold text-[#133373]">
            06
          </div>
          <h5 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0e2246]">
            Launch
          </h5>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            We deploy and provide post-launch assistance.
          </p>
        </div>
      </div>
    </section>
  );
}
