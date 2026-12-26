export default function About() {
  return (
    <div id="about" className="bg-white space-y-3">
      <section className="pt-16 pb-16 px-4 sm:px-12 bg-white space-y-16 max-w-7xl mx-auto">
        {/* Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side (span 8) */}
          <div className="lg:col-span-8 space-y-4 text-left">
            <p className="text-xs sm:text-sm font-bold tracking-widest text-[#133373]">
              ABOUT SHRIVYON &nbsp;•&nbsp; EST. 2025
            </p>
            <h4 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0e2246] leading-tight">
              Technology built around your business
            </h4>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-2">
              Shrivyon Technologies is an IT company based in Basti, Uttar Pradesh, focused on delivering modern and innovative digital solutions. Founded by Aryan Srivastav, we specialize in website development, web application development, and search engine optimization. Our goal is to help businesses establish a strong online presence and achieve digital growth through technology.
            </p>
          </div>

          {/* Right Side (span 4) */}
          <div className="lg:col-span-4 text-left lg:mt-12">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F9FC] shadow-md space-y-3">
              <h5 className="text-xs sm:text-sm font-bold tracking-widest text-[#133373]">
                FOUNDER & OWNER
              </h5>
              <h4 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0e2246] leading-tight">
                Aryan Srivastav
              </h4>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
                Leading the vision, strategy, and commitment to thoughtful digital solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Team Banner Div Outside Grid */}
        <div className="bg-[#133373] text-[#F2F2F2] rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="space-y-3 max-w-2xl text-left">
            <h5 className="text-xs sm:text-sm font-bold tracking-widest text-[#F2F2F2]">
              OUR TEAM
            </h5>
            <p className="text-base sm:text-lg lg:text-xl font-medium leading-relaxed text-white">
              A collaborative group of developers, designers, and digital professionals turning ideas into meaningful web experiences.
            </p>
          </div>
          <div className="text-left lg:text-right space-y-1">
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              126+
            </h3>
            <p className="text-xs sm:text-sm font-bold tracking-widest text-gray-200">
              TEAM MEMBERS
            </p>
          </div>
        </div>
      </section>

      {/* Direction Div - Full Width Section */}
      <section className="w-full bg-[#F5F9FC] py-16 px-4 sm:px-12 text-left">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="space-y-3">
            <h5 className="text-xs sm:text-sm font-bold tracking-widest text-[#133373]">
              OUR DIRECTION
            </h5>
            <h4 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0e2246] leading-tight">
              A clear vision. A focused mission.
            </h4>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-2">
              The principles that guide how we think, build, and work with our clients.
            </p>
          </div>

          {/* Vision & Mission Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Div (Vision) */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white shadow-md space-y-3 text-left">
              <h5 className="text-xs sm:text-sm font-bold tracking-widest text-[#133373]">
                OUR VISION
              </h5>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-2">
                To become a trusted technology partner for businesses by delivering innovative digital solutions and making technology accessible to everyone.
              </p>
            </div>

            {/* Right Div (Mission) */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white shadow-md space-y-3 text-left">
              <h5 className="text-xs sm:text-sm font-bold tracking-widest text-[#133373]">
                OUR MISSION
              </h5>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-2">
                To empower businesses with modern websites, powerful web applications, and effective SEO strategies while maintaining quality, innovation, and customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
