import { useEffect, useRef, useState } from "react";
import nusaTenggara from "@/assets/nusa-tenggara.jpg";

const DestinationSection = () => {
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
      id="about"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-background"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="card-hover relative overflow-hidden">
              <img
                src={nusaTenggara}
                alt="East Nusa Tenggara"
                className="w-full h-[500px] object-cover transition-transform duration-700"
              />
              <div className="card-overlay absolute inset-0 bg-background/20 transition-opacity duration-500" />
            </div>
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            <p className="section-label">East Nusa Tenggara</p>
            <h2 className="section-title mb-6">
              Have You
              <br />
              Enjoyed Your
              <br />
              Holiday?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Nusa Tenggara is a paradise for nature lovers. With its stunning 
              coral reefs, dramatic coastlines, and ancient villages perched on 
              hillsides, this region offers an authentic Indonesian experience 
              away from the tourist crowds. Discover pristine beaches, dive with 
              manta rays, and explore traditional villages where time seems to 
              have stood still.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-foreground font-medium tracking-wide group"
            >
              <span className="relative">
                Read More
                <span className="absolute left-0 -bottom-1 w-full h-px bg-primary scale-x-100 group-hover:scale-x-0 transition-transform duration-300 origin-right" />
                <span className="absolute left-0 -bottom-1 w-full h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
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
    </section>
  );
};

export default DestinationSection;
