import { useEffect, useRef, useState } from "react";
import bromoImage from "@/assets/bromo.jpg";

const BromoSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="destination"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-background"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-2xl mx-auto">
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            {/* Image Container */}
            <div className="card-hover relative overflow-hidden">
              <img
                src={bromoImage}
                alt="Mount Bromo"
                className="w-full h-[600px] object-cover transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              
              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <p className="section-label mb-4">Bromo</p>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-6 leading-tight">
                  Steady Your Steps, We
                  <br />
                  Will Climb Together!
                </h2>
                <p className="text-foreground/70 max-w-md mb-8 text-sm leading-relaxed">
                  Experience the otherworldly beauty of Mount Bromo at sunrise. 
                  Walk across the sea of sand and witness the most spectacular 
                  volcanic landscapes Indonesia has to offer.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-primary font-medium tracking-wide group"
                >
                  <span className="relative">
                    Read More
                    <span className="absolute left-0 -bottom-1 w-full h-px bg-primary" />
                  </span>
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BromoSection;
