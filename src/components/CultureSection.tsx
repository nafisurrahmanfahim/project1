import { useEffect, useRef, useState } from "react";
import cultureImage from "@/assets/culture.jpg";

const CultureSection = () => {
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
      id="culture"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-background"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div
            className={`order-2 lg:order-1 transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <p className="section-label">Indonesian Culture</p>
            <h2 className="section-title mb-6">
              Our Culture Here
              <br />
              Is Very Friendly
              <br />
              To People
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Indonesians are known for their warmth and hospitality. Their genuine
              character and generosity make travelers feel like cherished guests.
              From centuries-old traditions passed down through generations to 
              vibrant festivals celebrating life, Indonesian culture embraces 
              visitors with open arms and welcoming smiles.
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

          {/* Image */}
          <div
            className={`order-1 lg:order-2 transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            <div className="card-hover relative overflow-hidden">
              <img
                src={cultureImage}
                alt="Indonesian Culture"
                className="w-full h-[500px] object-cover object-top transition-transform duration-700"
              />
              <div className="card-overlay absolute inset-0 bg-background/20 transition-opacity duration-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CultureSection;
