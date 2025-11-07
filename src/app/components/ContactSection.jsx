import React from "react";
import { Sparkles, Github, Linkedin, Twitter, Mail } from "lucide-react";
import { homeData } from "../constants";

const ContactSection = () => (
  <section className="py-20">
    <div className="max-w-4xl mx-auto px-6 text-center">
      {/* Enhanced Header */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 text-secondary mb-4 px-4 py-2 rounded-full border border-secondary/20 bg-secondary/10">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">Get In Touch</span>
        </div>
        <h2 className="text-5xl font-bold text-white mb-4">
          Let's <span className="text-secondary">Connect</span>
        </h2>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Ready to start your next project? Let's discuss how we can work
          together.
        </p>
      </div>

      {/* Enhanced Card */}
      <div className="relative">
        {/* Static Border Effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-secondary to-primary rounded-3xl blur opacity-20"></div>
        
        <div className="relative backdrop-blur-lg border bg-white/5 rounded-3xl p-12 border-white/10">
          <p className="text-2xl text-white mb-10 font-light leading-relaxed">
            {homeData.contact.text}
          </p>

          {/* Enhanced Social Links */}
          <div className="flex justify-center gap-6">
            {homeData.contact.socials.map((social, i) => {
              const getIcon = (name) => {
                const icons = {
                  github: Github,
                  linkedin: Linkedin,
                  twitter: Twitter,
                  mail: Mail,
                };
                return icons[name?.toLowerCase()] || Sparkles;
              };
              const IconComponent = getIcon(social.name);
              return (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative"
                  title={social.name}
                >
                  <div className="absolute inset-0 bg-secondary rounded-xl blur opacity-10"></div>
                  
                  {/* Icon Container */}
                  <div className="relative w-14 h-14 bg-secondary rounded-xl flex items-center text-black justify-center shadow-xl shadow-secondary/20">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Text */}
      <div className="mt-12">
        <p className="text-gray-400 text-lg">
          Let's create something amazing together ✨
        </p>
      </div>
    </div>
  </section>
);

export default ContactSection;