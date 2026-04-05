import { ChevronRight } from 'lucide-react';

interface NFTCard {
  id: number;
  videoUrl: string;
  rarityScore: string;
}

const nftData: NFTCard[] = [
  {
    id: 1,
    videoUrl: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4',
    rarityScore: '8.7/10',
  },
  {
    id: 2,
    videoUrl: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4',
    rarityScore: '9/10',
  },
  {
    id: 3,
    videoUrl: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4',
    rarityScore: '8.2/10',
  },
];

const Collection = () => {
  return (
    <section className="relative w-full bg-navy py-16 md:py-24 lg:py-32">
      {/* Content Container */}
      <div className="w-full max-w-[1831px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-16 mb-12 lg:mb-20">
          {/* Left: Heading */}
          <div>
            <h2 className="text-grotesk uppercase text-cream text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] leading-[1.1]">
              Collection of
            </h2>
            <div className="ml-12 sm:ml-16 md:ml-20 lg:ml-24 xl:ml-32">
              <span className="font-condiment text-neon text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px]">
                Space
              </span>
              <span className="text-grotesk uppercase text-cream text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] leading-[1.1] ml-2">
                objects
              </span>
            </div>
          </div>

          {/* Right: Button */}
          <button className="group flex items-start gap-2 lg:gap-4 self-start lg:self-auto">
            <span className="text-grotesk text-cream text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] leading-[0.9]">
              SEE
            </span>
            <div className="flex flex-col">
              <span className="text-grotesk text-cream text-[20px] sm:text-[24px] md:text-[30px] lg:text-[36px] leading-[0.9]">
                ALL
              </span>
              <span className="text-grotesk text-cream text-[20px] sm:text-[24px] md:text-[30px] lg:text-[36px] leading-[0.9]">
                CREATORS
              </span>
            </div>
            {/* Neon Bar */}
            <div className="absolute bottom-0 left-0 w-full h-[6px] sm:h-[8px] lg:h-[10px] bg-neon transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </button>
        </div>

        {/* Neon Bar under button - positioned absolutely relative to the button container */}
        <div className="flex justify-end mb-12 lg:mb-16">
          <div className="w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[380px] h-[6px] sm:h-[8px] lg:h-[10px] bg-neon" />
        </div>

        {/* NFT Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nftData.map((nft) => (
            <div
              key={nft.id}
              className="liquid-glass rounded-[32px] p-[18px] hover:bg-white/10 transition-colors duration-300"
            >
              {/* Video Container - Square aspect ratio */}
              <div className="relative w-full pb-[100%] rounded-[24px] overflow-hidden">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                  src={nft.videoUrl}
                />
              </div>

              {/* Overlay Bar */}
              <div className="liquid-glass rounded-[20px] px-5 py-4 mt-4 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] text-cream/70 uppercase block">
                    RARITY SCORE:
                  </span>
                  <span className="font-mono text-[16px] text-cream uppercase">
                    {nft.rarityScore}
                  </span>
                </div>

                {/* Purple Gradient Button */}
                <button className="w-12 h-12 rounded-full bg-gradient-to-br from-[#b724ff] to-[#7c3aed] flex items-center justify-center shadow-lg shadow-purple-500/50 hover:scale-110 transition-transform duration-300">
                  <ChevronRight className="w-5 h-5 text-cream" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collection;
