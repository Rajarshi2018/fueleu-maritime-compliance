import React, { useState } from "react";
import Header from "./adapters/ui/components/Header";
import Tabs, { TabId } from "./adapters/ui/components/Tabs";
import RoutesPage from "./adapters/ui/pages/RoutesPage";
import ComparePage from "./adapters/ui/pages/ComparePage";
import BankingPage from "./adapters/ui/pages/BankingPage";
import PoolingPage from "./adapters/ui/pages/PoolingPage";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("routes");

  const renderPage = () => {
    switch (activeTab) {
      case "routes":  return <RoutesPage />;
      case "compare": return <ComparePage />;
      case "banking": return <BankingPage />;
      case "pooling": return <PoolingPage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0d14]">
      <Header />
      <Tabs active={activeTab} onChange={setActiveTab} />
      <main className="flex-1 p-6 max-w-[1400px] w-full mx-auto">
        {renderPage()}
      </main>
    </div>
  );
}
