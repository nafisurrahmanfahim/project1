import heroImage from "@/assets/hero-indonesia.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Discover Indonesia"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-background/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-24">
        <div className="max-w-2xl">
          <p className="section-label animate-fade-up">
            Explore the Nature Beauty
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight mb-6 animate-fade-up animate-delay-100">
            <span className="block">Discover</span>
            <span className="block font-normal">
              Wonderful <span className="text-gradient-gold">Indo Nesia</span>
            </span>
          </h1>
          <p className="text-foreground/70 text-lg max-w-md mb-8 animate-fade-up animate-delay-200">
            Experience the breathtaking beauty of Indonesia's pristine islands, 
            ancient temples, and rich cultural heritage.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-up animate-delay-300">
            <a href="#destination" className="btn-primary">
              Start Exploring
            </a>
            <a href="#about" className="btn-outline">
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-foreground/30 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-fade-in" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
