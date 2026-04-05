import { Mail, Twitter, Github } from 'lucide-react';

const Hero = () => {
  const navLinks = ['Homepage', 'Gallery', 'Buy NFT', 'FAQ', 'Contact'];

  return (
    <section className="relative w-full min-h-screen overflow-hidden rounded-b-[32px]">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4"
      />
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-navy/30" />

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-[1831px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 min-h-screen flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between py-6 lg:py-8">
          {/* Logo */}
          <div className="text-grotesk text-[16px] uppercase tracking-wide text-cream">
            Orbis.Nft
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:block liquid-glass rounded-[28px] px-[52px] py-[24px]">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-grotesk text-[13px] uppercase text-cream hover:text-neon transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Spacer for mobile layout balance */}
          <div className="lg:hidden w-[60px]" />
        </header>

        {/* Hero Content */}
        <div className="flex-1 flex flex-col justify-center py-12 lg:py-0">
          {/* Main Heading */}
          <div className="relative max-w-[780px] lg:ml-32">
            <h1 className="text-grotesk uppercase text-cream leading-[1.05] lg:leading-[1] text-[40px] sm:text-[60px] md:text-[75px] lg:text-[90px]">
              Beyond earth
              <br />
              and ( its ) familiar boundaries
            </h1>

            {/* Cursive Accent Text */}
            <span className="absolute -right-4 sm:right-0 lg:-right-16 top-1/2 -translate-y-1/2 font-condiment text-neon text-[24px] sm:text-[32px] md:text-[40px] lg:text-[48px] -rotate-1 mix-blend-exclusion opacity-90 whitespace-nowrap">
              Nft collection
            </span>
          </div>

          {/* Social Icons - Mobile (centered below heading) */}
          <div className="flex lg:hidden justify-center gap-4 mt-12">
            <a
              href="#contact"
              className="liquid-glass w-[56px] h-[56px] rounded-[1rem] flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
            >
              <Mail className="w-5 h-5 text-cream" />
            </a>
            <a
              href="#twitter"
              className="liquid-glass w-[56px] h-[56px] rounded-[1rem] flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
            >
              <Twitter className="w-5 h-5 text-cream" />
            </a>
            <a
              href="#github"
              className="liquid-glass w-[56px] h-[56px] rounded-[1rem] flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
            >
              <Github className="w-5 h-5 text-cream" />
            </a>
          </div>
        </div>

        {/* Social Icons - Desktop (stacked vertically on right) */}
        <div className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 flex-col gap-4 z-20">
          <a
            href="#contact"
            className="liquid-glass w-[56px] h-[56px] rounded-[1rem] flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
          >
            <Mail className="w-5 h-5 text-cream" />
          </a>
          <a
            href="#twitter"
            className="liquid-glass w-[56px] h-[56px] rounded-[1rem] flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
          >
            <Twitter className="w-5 h-5 text-cream" />
          </a>
          <a
            href="#github"
            className="liquid-glass w-[56px] h-[56px] rounded-[1rem] flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
          >
            <Github className="w-5 h-5 text-cream" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
