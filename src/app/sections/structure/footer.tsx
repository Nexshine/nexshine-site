

import { SITE_CONFIG } from "@/app/config/site-config";
import Logo from "../../../../assets/logo/Name logo.svg"
import { GithubIcon, Instagram, Linkedin, Mail } from "lucide-react";



function Footer() {
  const footerLinks = {
    Navigation: [
      { label: "Home", href: "#" },
      { label: "Services", href: "#services" },
      { label: "AI Solutions", href: "#ai-solutions" },
      { label: "Work", href: "#work" },
      { label: "Process", href: "#process" },
      { label: "Contact", href: "#contact" },
    ],
    Services: [
      { label: "AI Chatbots", href: "#services" },
      { label: "AI Web Apps", href: "#services" },
      { label: "Web Development", href: "#services" },
      { label: "Mobile Apps", href: "#services" },
      { label: "UI/UX Design", href: "#services" },
      { label: "Digital Marketing", href: "#services" },
    ],
  };




  return (
    <footer
      className="py-14 md:py-20 px-4"
      style={{ borderTop: "1px solid rgba(90,86,194,0.14)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <img src={Logo} width={200} />
            </div>
            <p className="text-sm leading-relaxed mb-5 max-w-xs" style={{ color: "#B8B8D4" }}>
              We design, engineer and scale intelligent digital products for ambitious businesses.
            </p>
            <div
              className="inline-block text-sm font-medium mb-5"
              style={{ color: "#E6E5FF" }}
            >
              Have an idea?{" "}
              <a href={SITE_CONFIG.contact.emailLink} className="transition-colors" style={{ color: "#8F8BFF" }}>
                Let's build it.
              </a>
            </div>
            <div className="flex gap-3">
              {[
                { icon: GithubIcon, href: SITE_CONFIG.social.github },
                { icon: Linkedin, href: SITE_CONFIG.social.linkedin },
                { icon: Instagram, href: SITE_CONFIG.social.instagram },
                { icon: Mail, href: SITE_CONFIG.contact.emailLink },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <a
                    key={i}
                    href={s.href}
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
                    style={{
                      background: "rgba(90,86,194,0.1)",
                      border: "1px solid rgba(90,86,194,0.2)",
                      color: "#B8B8D4",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "rgba(90,86,194,0.25)";
                      (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "rgba(90,86,194,0.1)";
                      (e.currentTarget as HTMLAnchorElement).style.color = "#B8B8D4";
                    }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <div className="font-display font-semibold text-white text-sm mb-4">{group}</div>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm transition-colors duration-200"
                      style={{ color: "#B8B8D4" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#B8B8D4"; }}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(90,86,194,0.12)" }}
        >
          <span className="font-mono-custom text-xs" style={{ color: "#B8B8D4" }}>
            © {new Date().getFullYear()} NexShine. All rights reserved.
          </span>

        </div>
      </div>
    </footer>
  );
}


export default Footer