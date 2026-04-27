"use client";

import React, { ReactNode } from "react";
import Header from "../dashboard/Header";

interface AppLayoutProps {
  children: ReactNode;
  className?: string;
}

const Applayout = ({ children, className }: AppLayoutProps) => {
  return (
    <>
      <main className="relative w-full bg-transparent overflow-x-clip">
        <div className="relative z-10 flex flex-col w-full min-h-screen bg-tc-bg">
          <Header />
          <div className={`w-full mx-auto pb-14 ${className}`}>{children}</div>
        </div>
      </main>
    </>
  );
};

export default Applayout;
