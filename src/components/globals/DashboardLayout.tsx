import React, { ReactNode } from "react";

interface AppLayoutProps {
  children: ReactNode;
  className?: string;
}

const DashboardLayout: React.FC<AppLayoutProps> = ({ children, className }) => {
  return (
    <>
      {/* <DrawerContainer /> */}
      <main className="flex w-full relative h-screen bg-primary-100-100">
        <div className="overflow-y-scroll w-full lg:w-[80%] xl:w-[82%] relative bg-primary-100-100">
          {/* <Header /> */}
          <div
            className={`w-full relative pt-8 lg:pt-4 pb-12 sm:px-5 ${className}`}>
            {children}
          </div>
        </div>
      </main>
    </>
  );
};

export default DashboardLayout;
