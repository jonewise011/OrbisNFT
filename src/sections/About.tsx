const About = () => {
  const descriptionText = "A digital object fixed beyond time and place. An exploration of distance, form, and silence in space";

  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4"
      />
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-navy/20" />

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-[1831px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-16 md:py-24 lg:py-32">
        {/* Top Row */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-16 mb-16 lg:mb-24">
          {/* Left: Heading */}
          <div className="relative">
            <h2 className="text-grotesk uppercase text-cream text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] leading-[1.1]">
              Hello!
              <br />
              I'm orbis
            </h2>
            
            {/* Cursive Accent */}
            <span className="absolute -right-4 sm:right-0 lg:-right-12 bottom-0 font-condiment text-neon text-[36px] sm:text-[48px] md:text-[58px] lg:text-[68px] -rotate-2 mix-blend-exclusion opacity-90">
              Orbis
            </span>
          </div>

          {/* Right: Description */}
          <div className="lg:max-w-[266px]">
            <p className="font-mono text-[14px] sm:text-[15px] lg:text-[16px] uppercase text-cream leading-relaxed">
              {descriptionText}
            </p>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col lg:flex-row lg:justify-between gap-8 lg:gap-16">
          {/* Left Column - Decorative Text */}
          <div className="flex flex-col gap-6 lg:gap-8 lg:max-w-[400px]">
            <p className="font-mono text-[14px] sm:text-[15px] lg:text-[16px] uppercase text-[#010828] lg:text-cream/10 leading-relaxed">
              {descriptionText}
            </p>
            <p className="font-mono text-[14px] sm:text-[15px] lg:text-[16px] uppercase text-[#010828] lg:text-cream/10 leading-relaxed">
              {descriptionText}
            </p>
          </div>

          {/* Right Column - Decorative Text (hidden on mobile) */}
          <div className="hidden lg:flex flex-col gap-6 lg:gap-8 lg:max-w-[400px]">
            <p className="font-mono text-[14px] sm:text-[15px] lg:text-[16px] uppercase text-cream/10 leading-relaxed">
              {descriptionText}
            </p>
            <p className="font-mono text-[14px] sm:text-[15px] lg:text-[16px] uppercase text-cream/10 leading-relaxed">
              {descriptionText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
