import { Mail, Twitter, Github } from 'lucide-react';

const CTA = () => {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Video Background - Native aspect ratio (NOT object-cover) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-auto block"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4"
      />

      {/* Text Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-end">
        <div className="relative w-full max-w-[1831px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="lg:pr-[20%] lg:pl-[15%] text-right">
            {/* Cursive Accent */}
            <span className="absolute top-0 left-0 lg:left-[15%] font-condiment text-neon text-[17px] sm:text-[28px] md:text-[40px] lg:text-[56px] xl:text-[68px] mix-blend-exclusion opacity-90">
              Go beyond
            </span>

            {/* Main Heading */}
            <h2 className="text-grotesk uppercase text-cream text-[16px] sm:text-[24px] md:text-[36px] lg:text-[48px] xl:text-[60px] leading-[1.2] mt-8 sm:mt-12 lg:mt-16">
              <span className="block mb-4 sm:mb-6 md:mb-8 lg:mb-12">JOIN US.</span>
              <span className="block">REVEAL WHAT'S HIDDEN.</span>
              <span className="block">DEFINE WHAT'S NEXT.</span>
              <span className="block">FOLLOW THE SIGNAL.</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Social Icons - Bottom Left */}
      <div 
        className="absolute left-[4%] sm:left-[6%] lg:left-[8%] bottom-[8%] sm:bottom-[10%] lg:bottom-[12%] xl:bottom-[20%]"
      >
        <div className="liquid-glass rounded-[0.5rem] sm:rounded-[0.75rem] lg:rounded-[1rem] xl:rounded-[1.25rem] overflow-hidden">
          {/* Mail Button */}
          <a
            href="#contact"
            className="flex items-center justify-center w-[14vw] sm:w-[14.375rem] md:w-[10.78125rem] lg:w-[16.77rem] h-[12vw] sm:h-[8rem] md:h-[6rem] lg:h-[9.375rem] border-b border-white/10 hover:bg-white/10 transition-colors duration-300"
          >
            <Mail className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-cream" />
          </a>
          
          {/* Twitter Button */}
          <a
            href="#twitter"
            className="flex items-center justify-center w-[14vw] sm:w-[14.375rem] md:w-[10.78125rem] lg:w-[16.77rem] h-[12vw] sm:h-[8rem] md:h-[6rem] lg:h-[9.375rem] border-b border-white/10 hover:bg-white/10 transition-colors duration-300"
          >
            <Twitter className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-cream" />
          </a>
          
          {/* Github Button */}
          <a
            href="#github"
            className="flex items-center justify-center w-[14vw] sm:w-[14.375rem] md:w-[10.78125rem] lg:w-[16.77rem] h-[12vw] sm:h-[8rem] md:h-[6rem] lg:h-[9.375rem] hover:bg-white/10 transition-colors duration-300"
          >
            <Github className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-cream" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
