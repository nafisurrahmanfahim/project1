const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: "Destination", href: "#destination" },
      { label: "Services", href: "#" },
      { label: "Booking", href: "#" },
      { label: "Online", href: "#" },
    ],
    about: [
      { label: "Company", href: "#" },
      { label: "Benefits", href: "#" },
      { label: "Team", href: "#" },
      { label: "Career", href: "#" },
    ],
    help: [
      { label: "FAQ", href: "#" },
      { label: "Contact Us", href: "#contact" },
    ],
  };

  return (
    <footer id="contact" className="bg-background pt-20 pb-8">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Top Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 pb-12 border-b border-border">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="font-serif text-2xl italic text-foreground mb-4 block">
              Toury's
            </a>
            <p className="text-muted-foreground mb-6 max-w-xs">
              Let's Go On Vacation,
              <br />
              Make Your Day
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {["facebook", "twitter", "instagram"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-300"
                  aria-label={social}
                >
                  {social === "facebook" && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                    </svg>
                  )}
                  {social === "twitter" && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                    </svg>
                  )}
                  {social === "instagram" && (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="2" />
                      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" strokeWidth="2" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="lg:col-span-1 flex flex-col items-start lg:items-center justify-center">
            <p className="text-muted-foreground mb-4">Ready to Explore?</p>
            <a href="#home" className="btn-primary text-sm">
              Get Started
            </a>
          </div>

          {/* Links */}
          <div className="grid grid-cols-3 gap-8 lg:col-span-2">
            <div>
              <h4 className="font-medium text-foreground mb-4">Services</h4>
              <ul className="space-y-2">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-4">About</h4>
              <ul className="space-y-2">
                {footerLinks.about.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-4">Help</h4>
              <ul className="space-y-2">
                {footerLinks.help.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            Copyright {currentYear} Toury's
          </p>
          <a
            href="#"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Terms & Conditions
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
