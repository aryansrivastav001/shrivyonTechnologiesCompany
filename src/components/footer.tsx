import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0e2246] text-white py-16 px-4 sm:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-left">
        {/* Col 1: Brand & Bio */}
        <div className="space-y-4">
          <Link href="/" className="inline-block">
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              Shrivyon<span className="text-blue-400">.</span>
            </span>
          </Link>
          <p className="text-gray-300 text-sm leading-relaxed">
            A reliable partner for your digital journey, delivering modern technology, thoughtful execution, and clear communication.
          </p>
        </div>

        {/* Col 2: Quick Links */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold tracking-widest text-[#F5F9FC]">
            QUICK LINKS
          </h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white transition-colors">
                Services
              </Link>
            </li>
            <li>
              <Link href="/why-us" className="hover:text-white transition-colors">
                Why Us
              </Link>
            </li>
            <li>
              <Link href="/our-process" className="hover:text-white transition-colors">
                Our Process
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Services */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold tracking-widest text-[#F5F9FC]">
            SERVICES
          </h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>Website Development</li>
            <li>Web Applications</li>
            <li>Search Engine Optimization (SEO)</li>
            <li>UI/UX Design</li>
          </ul>
        </div>

        {/* Col 4: Contact Info */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold tracking-widest text-[#F5F9FC]">
            CONTACT
          </h4>
          <div className="space-y-2 text-sm text-gray-300">
            <p>
              <strong className="text-white">Phone:</strong> +91 7991915131
            </p>
            <p>
              <strong className="text-white">Email:</strong> shrivyontechnology@gmail.com
            </p>
            <p>
              <strong className="text-white">Location:</strong> Basti UP India
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400">
        <p>&copy; 2026 Shrivyon Technology. All rights reserved.</p>
        <p className="mt-2 sm:mt-0">Built with modern web standards.</p>
      </div>
    </footer>
  );
}
