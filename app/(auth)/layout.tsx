import React from "react";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div className="p-4 border-b text-center">30% banner</div>
      {children}
    </div>
  );
}
