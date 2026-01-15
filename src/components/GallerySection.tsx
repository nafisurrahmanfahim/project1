import { useEffect, useRef, useState } from "react";
import templeImage from "@/assets/temple.jpg";
import boatImage from "@/assets/boat.jpg";
import marketImage from "@/assets/market.jpg";

const GallerySection = () => {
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

  const galleries = [
    {
      image: templeImage,
      title: "Ancient Temples",
      location: "Bali",
    },
    {
      image: boatImage,
      title: "Crystal Waters",
      location: "Raja Ampat",
      featured: true,
    },
    {
      image: marketImage,
      title: "Local Markets",
      location: "Ubud",
    },
  ];

  return (
    <section ref={sectionRef} className="py-16 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-6">
          {galleries.map((item, index) => (
            <div
              key={item.title}
              className={`transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="card-hover relative group overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  {item.featured && (
                    <p className="text-xs tracking-[0.2em] uppercase text-primary mb-2">
                      Explore
                    </p>
                  )}
                  <h3 className="font-serif text-xl mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.location}</p>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <button className="btn-primary scale-90 group-hover:scale-100 transition-transform duration-300">
                    Explore More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
