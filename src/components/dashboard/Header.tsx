"use client";

import React from "react";
import Image from "next/image";
import {
  IoHomeOutline,
  IoCalendarOutline,
  IoChatbubbleEllipsesOutline,
} from "react-icons/io5";
import { FiUsers, FiCreditCard } from "react-icons/fi";
import { IoMdSettings } from "react-icons/io";
import { BsThreeDotsVertical } from "react-icons/bs";
import { LogoIcon } from "../utils/svgIcons";
import { docImg } from "../../../public";
import Picture from "../picture/Index";

const navItems = [
  { label: "Overview", icon: IoHomeOutline, active: false },
  { label: "Patients", icon: FiUsers, active: true },
  { label: "Schedule", icon: IoCalendarOutline, active: false },
  { label: "Message", icon: IoChatbubbleEllipsesOutline, active: false },
  { label: "Transactions", icon: FiCreditCard, active: false },
];

const Header = () => {
  return (
    <header
      id="dashboard-header"
      className="bg-white rounded-full mx-4 mt-4 px-8 py-3 flex items-center justify-between shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <LogoIcon />
      </div>

      {/* Navigation */}
      <nav className="flex items-center gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              id={`nav-${item.label.toLowerCase()}`}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                item.active ?
                  "bg-tc-primary text-tc-text-primary"
                : "text-tc-text-primary hover:bg-gray-100"
              }`}>
              <Icon size={17} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Doctor Profile */}
      <div className="flex items-center gap-3">
        <Picture
          src={docImg}
          alt="Dr. Jose Simmons"
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
        <div className="text-right">
          <p className="text-sm font-bold text-tc-text-primary leading-tight">
            Dr. Jose Simmons
          </p>
          <p className="text-xs text-tc-text-secondary">General Practitioner</p>
        </div>
        <div className="w-px h-10 bg-tc-border mx-2"></div>
        <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
          <IoMdSettings size={20} className="text-tc-text-primary" />
        </button>
        <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
          <BsThreeDotsVertical size={18} className="text-tc-text-primary" />
        </button>
      </div>
    </header>
  );
};

export default Header;
