import {
  BookOpen,
  Github,
  HelpCircle,
  Mail,
  MessageCircle,
  Shield,
  Sparkles,
  Twitter,
} from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary">
                <Sparkles className="w-3.5 h-3.5 text-primary-foreground" />
              </div>
              <span className="font-extrabold tracking-widest text-sm uppercase">
                Mopai <span className="text-primary">Rewards</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your trusted source for free, 100% working redeem codes. Updated
              daily with new rewards.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm text-foreground mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "#home" },
                { label: "Rewards Catalogue", href: "#rewards" },
                { label: "How It Works", href: "#how" },
                { label: "My Rewards", href: "#history" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-xs text-muted-foreground hover:text-primary transition-colors"
                    data-ocid="footer.link"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-sm text-foreground mb-3">Support</h4>
            <ul className="space-y-2">
              {[
                { label: "FAQ", icon: BookOpen },
                { label: "Contact Us", icon: Mail },
                { label: "Privacy Policy", icon: Shield },
              ].map(({ label, icon: Icon }) => (
                <li key={label}>
                  <button
                    type="button"
                    className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5"
                    data-ocid="footer.link"
                  >
                    <Icon className="w-3 h-3" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-sm text-foreground mb-3">
              Social Media
            </h4>
            <div className="flex gap-3">
              {[
                { icon: Github, label: "GitHub" },
                { icon: Twitter, label: "Twitter" },
                { icon: MessageCircle, label: "Discord" },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                  data-ocid="footer.link"
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {year} Mopai Rewards. All rights reserved.</span>
          <a
            href={utmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>

      {/* Floating help button */}
      <button
        type="button"
        aria-label="Help"
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors z-50"
        data-ocid="footer.button"
      >
        <HelpCircle className="w-5 h-5" />
      </button>
    </footer>
  );
}
