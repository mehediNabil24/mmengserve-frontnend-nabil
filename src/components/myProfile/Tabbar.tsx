"use client"

interface Tab {
  key: string
  label: string
}

interface TabBarProps {
  tabs: Tab[]
  activeTab: string
  onTabChange: (tabKey: string) => void
}

export default function TabBar({ tabs, activeTab, onTabChange }: TabBarProps) {
  return (
    <div>
    <h1 className="font-roboto font-semibold text-[32px] mt-[32px] underline underline-offset-4  ">Manage Account</h1>
    <div className="flex flex-wrap gap-2 mt-4 md:mt-10  mb-8">
      
      
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onTabChange(tab.key)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors font-roboto ${
            activeTab === tab.key
              ? "bg-gray-800 text-white"
              : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 font-roboto"
          }`}
        >
          {tab.label}
        </button>
      ))}
      
    </div>
    </div>
  )
}
