"use client";
import React, { useState } from "react";
import {
  Sparkles,
  Home,
  User,
  Briefcase,
  FolderOpen,
  PenTool,
  Mail,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import { homeData } from "../constants";

const Navbar = () => {
  // Define your nav items and their corresponding icons
  const navItems = [
    { name: "Home", icon: Home, href: "#home" },
    { name: "About", icon: User, href: "#about" },
    { name: "Services", icon: Briefcase, href: "#services" },
    { name: "Portfolio", icon: FolderOpen, href: "#portfolio" },
    { name: "Blog", icon: PenTool, href: "#blog" },
    { name: "Contact", icon: Mail, href: "#contact" },
  ];

  // Define social icons
  const socialIcons = [
    { name: "Github", icon: Github, href: homeData.contact.socials[0]?.url },
    {
      name: "Linkedin",
      icon: Linkedin,
      href: homeData.contact.socials[1]?.url,
    },
    { name: "Twitter", icon: Twitter, href: homeData.contact.socials[2]?.url },
  ];

  return (
    <nav className="fixed min-h-[80vh] justify-between justify-content-center top-1/2 right-6 -translate-y-1/2 z-50 flex flex-col items-center space-y-6 px-3 py-6 rounded-full backdrop-blur-[2px] border border-[#e5ff00] ">
      {/* Main Nav Icons */}
      <>
        {navItems.map(({ name, icon: Icon, href }) => (
          <a
            key={name}
            href={href}
            title={name}
            className="p-3 transition-all duration-200 hover:scale-110 group"
          >
            <Icon className="w-7 h-7 text-[#e5ff00] group-hover:text-primary" />
          </a>
        ))}
      </>
    </nav>
  );
};

export default Navbar;
