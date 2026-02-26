import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu } from 'lucide-react';

const scenarios = [
  {
      type: 'image',
      img1: 'https://www.hedra.com/www/_next/image?url=https%3A%2F%2Fassets.basehub.com%2Fff47d2c9%2F52a96460a66515320936466c50a659a9%2Fselfiewithcelebritysubject.jpg&w=256&q=75',
      img2: 'https://www.hedra.com/www/_next/image?url=https%3A%2F%2Fassets.basehub.com%2Fff47d2c9%2F914c5671b3a529b5b0c43fb2a515764e%2Fthumbnailselfiewithcelebrity.png%3Fw%3D300&w=640&q=75',
      output: 'https://image.mux.com/46vVnbPrJqFGVF00j6tje7N3DPqoiTzK00Fo102bdQ3noE/thumbnail.webp?time=0&width=800&quality=70'
  },
  {
      type: 'text',
      text: 'Aerial shot of my brand logo on las vegas sphere',
      output: 'https://image.mux.com/Y8016rysydPZmhswkM0202m8opbYtWN3IKM01Cj22Mat8Uc/thumbnail.webp?time=0&width=800&quality=70'
  },
  {
      type: 'text',
      text: 'Girl in an outdoor concert',
      output: 'https://image.mux.com/wg7s0069aeCGVzqMi4KtolcjS02iTmBh1g00y7N7dBYZOU/thumbnail.webp?time=0&width=800&quality=70'
  },
  {
      type: 'text',
      text: 'Divers exploring the deep sea',
      output: 'https://image.mux.com/qhAtm5Lxl3MhSAvcojLaqO7rCtJoS46zAQS8ZzYfJrU/thumbnail.webp?time=0&width=800&quality=70'
  },
  {
      type: 'image',
      img1: 'https://www.hedra.com/www/_next/image?url=https%3A%2F%2Fassets.basehub.com%2Fff47d2c9%2F799a4f7ad8181df77e72e4ab84e6b7e8%2Fonvacationsubject.jpg&w=256&q=75',
      img2: 'https://www.hedra.com/www/_next/image?url=https%3A%2F%2Fassets.basehub.com%2Fff47d2c9%2F962f4bd8244689fa6028340e04e01029%2Fthumbnailonvacation.png%3Fw%3D300&w=640&q=75',
      output: 'https://image.mux.com/aP69Lbm6sgK4GqlZo6y5AIaEBvy4AF5W1dLBqlkZryA/thumbnail.webp?time=0&width=800&quality=70'
  },
  {
      type: 'text',
      text: 'Pro snowboarder performing a trick',
      output: 'https://image.mux.com/jmVxG01RFPoW3Nh1esHkDIuSjOX7DZelgwtKoWoLS5Z4/thumbnail.webp?time=0&width=800&quality=70'
  },
  {
      type: 'image',
      img1: 'https://www.hedra.com/www/_next/image?url=https%3A%2F%2Fassets.basehub.com%2Fff47d2c9%2F6d670bfec9188fe3d2f027cd4fd5d8ae%2Fsecuritycamcookiethiefsubject.png&w=256&q=75',
      img2: 'https://www.hedra.com/www/_next/image?url=https%3A%2F%2Fassets.basehub.com%2Fff47d2c9%2Fecfb8a260052ed5e6b01837280da7a9f%2Fthumbnailsecuritycamcookiethief.png%3Fw%3D300&w=640&q=75',
      output: 'https://image.mux.com/2CDd7Fb016hIEthLHI01x7lqM00qvU5B43hbgSRepC00OGM/thumbnail.webp?time=0&width=800&quality=70'
  }
];

const Header = () => {
  return (
    <header className="w-full max-w-[1400px] mx-auto px-4 lg:px-8 pt-6 relative z-50 flex items-center justify-between">
      <a href="/" className="flex items-center gap-2.5">
        <svg width="26" height="26" viewBox="0 0 100 102" fill="none" className="text-[#171717]">
          <g fill="currentColor">
            <path d="M41.843 95.7443L48.8724 83.5795L59.0225 101.148L71.8231 93.7636L60.2752 73.7791L57.4038 68.8118L54.0362 62.981H43.7071L40.3396 68.8118L37.4668 73.7791L29.0425 88.3611L41.843 95.7443Z" />
            <path d="M7.02441 65.7483L21.0817 65.7496L10.9316 83.3169L23.7321 90.7027L35.28 70.7183L38.1487 65.7496L41.5176 59.9201L36.3537 50.982H29.6159L23.8745 50.9792L7.02441 50.9806V65.7483Z" />
            <path d="M15.6179 20.6277L22.6459 32.7938L2.34424 32.7924V47.5615H25.44L31.1814 47.5588L37.9193 47.5601L43.0832 38.622L39.7142 32.7924L36.8456 27.8238L28.4171 13.2432L15.6179 20.6277Z" />
            <path d="M59.0225 5.49759L51.9932 17.6623L41.843 0.09375L29.0425 7.47828L40.5904 27.4641L43.4631 32.4314L46.8307 38.2623H57.1598L60.5274 32.4314L63.3988 27.4641L71.8231 12.8821L59.0225 5.49759Z" />
            <path d="M93.8329 35.4929L79.7756 35.4915L89.9271 17.9243L77.1266 10.5398L65.5787 30.5242L62.71 35.4929L59.3411 41.3224L64.5049 50.2606L71.2428 50.2592L76.9842 50.2619L93.8343 50.2606L93.8329 35.4929Z" />
            <path d="M85.2436 80.615L78.2157 68.4503L98.5174 68.4517L98.5187 53.6826H75.4243L69.6829 53.684H62.945L57.7798 62.6221L61.1487 68.4517L64.0174 73.4203L72.4431 88.0009L85.2436 80.615Z" />
          </g>
        </svg>
        <span className="text-[22px] font-medium tracking-tight text-[#171717] leading-none">Hedre</span>
      </a>
      
      <nav className="hidden lg:flex items-center gap-8">
        <a href="#" className="text-[15px] font-medium text-gray-800 hover:text-gray-500 transition-colors">Enterprise</a>
        <a href="#" className="text-[15px] font-medium text-gray-800 hover:text-gray-500 transition-colors">Pricing</a>
        <a href="#" className="text-[15px] font-medium text-gray-800 hover:text-gray-500 transition-colors">Blog</a>
        <button className="text-[15px] font-medium text-gray-800 hover:text-gray-500 transition-colors flex items-center gap-1 group">
          Company
          <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
        </button>
        <a href="#" className="text-[15px] font-medium text-gray-800 hover:text-gray-500 transition-colors">Creators</a>
      </nav>
      
      <div className="hidden lg:flex items-center gap-4">
        <a href="#" className="px-5 py-2.5 rounded-full text-[15px] font-medium text-gray-800 hover:bg-gray-100 transition-colors">Log in</a>
        <a href="#" className="px-5 py-2.5 rounded-full bg-[#171717] text-white text-[15px] font-medium hover:bg-black transition-colors">Sign Up</a>
      </div>

      <button className="lg:hidden p-2 -mr-2 text-[#171717]">
        <Menu className="w-6 h-6" />
      </button>
    </header>
  );
};

const Hero = () => {
  return (
    <div className="text-center mb-4 lg:mb-4 px-4 relative z-20 mt-6 lg:mt-12">
      <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.1] tracking-tight text-[#171717] mb-4 max-w-3xl mx-auto">
        Your ideas <em className="font-serif italic font-light text-[1.1em] align-baseline">to</em><br />extraordinary content
      </h1>
      <p className="text-sm md:text-lg text-gray-600 max-w-xl mx-auto leading-relaxed text-balance">
        Go from concept to production in minutes with Hedra, the visual creation platform for AI video, audio, and imagery.
      </p>
    </div>
  );
};

const DynamicInput = ({ scenario, onScenarioComplete }: { scenario: any, onScenarioComplete: () => void }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  useEffect(() => {
    if (scenario.type !== 'text') return;
    
    let timeout: NodeJS.Timeout;
    
    if (!isDeleting && displayedText.length < scenario.text.length) {
      timeout = setTimeout(() => {
        setDisplayedText(scenario.text.substring(0, displayedText.length + 1));
      }, 40 + Math.random() * 40);
    } else if (!isDeleting && displayedText.length === scenario.text.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(scenario.text.substring(0, displayedText.length - 1));
      }, 15);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      onScenarioComplete();
    }
    
    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, scenario, onScenarioComplete]);

  useEffect(() => {
    if (scenario.type === 'image') {
      const timeout = setTimeout(() => {
        onScenarioComplete();
      }, 3500);
      return () => clearTimeout(timeout);
    }
  }, [scenario, onScenarioComplete]);

  return (
    <div className="w-[90%] max-w-[550px] h-[52px] relative z-20 flex justify-center mx-auto mt-4 lg:mt-4">
      {/* Text Mode */}
      <div 
        className={`absolute inset-0 bg-[#f5f5f5] rounded-full flex items-center px-1.5 shadow-sm ring-1 ring-black/5 transition-opacity duration-500 z-10 ${scenario.type === 'text' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="flex-1 pl-5 pr-4 flex items-center overflow-hidden">
          <span className="text-[15px] text-[#444] font-medium truncate tracking-tight">
            {scenario.type === 'text' ? displayedText : scenario.text}
          </span>
          <span className={`inline-block w-[2px] h-4 bg-black ml-0.5 ${!isDeleting && displayedText.length === (scenario.text?.length || 0) ? 'animate-blink' : ''}`}></span>
        </div>
        <button className="bg-[#171717] text-white text-[14px] font-medium px-6 h-10 rounded-full hover:bg-black transition-colors shrink-0">
          Try Now
        </button>
      </div>
      
      {/* Image Mode */}
      <div 
        className={`absolute inset-0 flex items-center justify-center gap-3 transition-opacity duration-500 z-20 w-full ${scenario.type === 'image' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <img src={scenario.img1} className="w-[52px] h-[52px] rounded-full object-cover shadow-md ring-1 ring-black/10" alt="" />
        <span className="text-gray-400 font-medium text-lg">+</span>
        <img src={scenario.img2} className="w-[120px] h-[52px] rounded-full object-cover shadow-md ring-1 ring-black/10" alt="" />
        <button className="bg-[#171717] text-white text-[14px] font-medium px-6 h-[52px] rounded-full hover:bg-black transition-colors shadow-md shrink-0">
          Try Now
        </button>
      </div>
    </div>
  );
};

const Carousel = ({ currentIndex }: { currentIndex: number }) => {
  const offsets = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  
  return (
    <div className="relative w-full h-[350px] md:h-[450px] lg:h-[550px] overflow-hidden mt-6 lg:mt-8">
      {offsets.map((offset) => {
        const virtualIndex = currentIndex + offset;
        const scenarioIndex = ((virtualIndex % scenarios.length) + scenarios.length) % scenarios.length;
        const scenario = scenarios[scenarioIndex];
        const isActive = offset === 0;
        
        return (
          <div 
            key={virtualIndex}
            className="absolute top-0 left-1/2 h-full transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
            style={{
              width: 'min(70vw, 750px)',
              opacity: isActive ? 1 : 0.4,
              zIndex: 10 - Math.abs(offset),
              transform: `translateX(-50%) translateX(calc(${offset} * (min(70vw, 750px) - 8px))) perspective(500px) rotateY(${offset * 5}deg) translateY(${Math.abs(offset) * (-1.2 + Math.abs(offset) * -1)}%) translateX(${offset * 2}%) scale(${isActive ? 1 : 0.85})`,
            }}
          >
            <div
              className="w-full h-full rounded-2xl overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
              style={{
                boxShadow: isActive ? '0 25px 50px -12px rgba(0, 0, 0, 0.25)' : '0 10px 30px rgba(0,0,0,0.05)'
              }}
            >
              <img 
                src={scenario.output} 
                alt="" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScenarioComplete = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  const currentScenario = scenarios[currentIndex % scenarios.length];

  return (
    <div className="min-h-screen bg-white relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="wireframe-circle w-[120vw] h-[120vw] md:w-[80vw] md:h-[80vw] lg:w-[60vw] lg:h-[60vw]"></div>
      <div className="wireframe-circle w-[100vw] h-[100vw] md:w-[65vw] md:h-[65vw] lg:w-[50vw] lg:h-[50vw]"></div>
      <div className="wireframe-circle w-[80vw] h-[80vw] md:w-[50vw] md:h-[50vw] lg:w-[40vw] lg:h-[40vw]"></div>

      <Header />
      
      <main className="flex flex-col items-center justify-center pt-2 pb-12">
        <Hero />
        <DynamicInput 
          scenario={currentScenario} 
          onScenarioComplete={handleScenarioComplete} 
        />
        <Carousel currentIndex={currentIndex} />
      </main>
    </div>
  );
}
