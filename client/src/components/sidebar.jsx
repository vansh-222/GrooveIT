import { useState } from "react";
import {
  Compass,
  Library,
  Search,
  ListMusic,
  UserPlus,
  LogIn,
} from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Discover");

  const menuItems = [
    { label: "Discover", icon: Compass },
    { label: "Browse", icon: Library },
    { label: "Search", icon: Search },
  ];

  const libraryItems = [{ label: "Create Playlists", icon: ListMusic }];

  const accountItems = [
    { label: "Sign Up", icon: UserPlus },
    { label: "Sign In", icon: LogIn },
  ];

  const Item = ({ item, showLabel = true }) => {
    const isActive = activeItem === item.label;
    const Icon = item.icon;

    return (
      <button
        type="button"
        onClick={() => {
          setActiveItem(item.label);
          setOpen(false);
        }}
        className={`w-full flex items-center rounded-lg px-3 py-3 font-medium transition-colors duration-200 ${
          showLabel ? "gap-3 justify-start" : "justify-center"
        } ${
          isActive
            ? "bg-[#2a1021] text-[#FE366E]"
            : "text-white/90 hover:bg-white/5 hover:text-white"
        }`}
        title={item.label}
      >
        <Icon
          size={18}
          strokeWidth={2.2}
          className={isActive ? "text-[#FE366E]" : "text-white/80"}
        />
        {showLabel && <span className="text-base">{item.label}</span>}
      </button>
    );
  };

  const SectionTitle = ({ children, showLabel = true }) =>
    showLabel ? (
      <p className="text-sm uppercase tracking-widest text-sky-200/70 mb-3 px-1">
        {children}
      </p>
    ) : (
      <div className="h-4" />
    );

  const SidebarContent = ({ collapsed = false, mobile = false }) => (
    <div className="h-full flex flex-col">
      <div className={`flex items-center ${collapsed ? "justify-center" : "gap-2"} mb-8 px-1`}>
        <span className="text-[#FE366E] pb-4 text-3xl">♪</span>
        {!collapsed && (
          <h1 className="text-xl font-medium pt-2 pb-5 tracking-tight text-[#FE366E]">
            GrooveIT
          </h1>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="mb-6">
          <SectionTitle showLabel={!collapsed}>Menu</SectionTitle>
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <Item key={item.label} item={item} showLabel={!collapsed} />
            ))}
          </nav>
        </div>

        <div className="mb-6">
          <SectionTitle showLabel={!collapsed}>Library</SectionTitle>
          <nav className="space-y-1">
            {libraryItems.map((item) => (
              <Item key={item.label} item={item} showLabel={!collapsed} />
            ))}
          </nav>
        </div>

        <div className="mb-2">
          <SectionTitle showLabel={!collapsed}>Account</SectionTitle>
          <nav className="space-y-1">
            {accountItems.map((item) => (
              <Item key={item.label} item={item} showLabel={!collapsed} />
            ))}
          </nav>
        </div>
      </div>

      {mobile && (
        <button
          onClick={() => setOpen(false)}
          className="mt-4 w-full rounded-lg bg-white/10 py-2 text-sm hover:bg-white/20"
        >
          Close
        </button>
      )}
    </div>
  );

  return (
    <>
      <header className="md:hidden fixed top-0 inset-x-0 z-40 h-14 bg-[#121212] border-b border-white/10 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="text-[#FE366E]">♪</span>
          <span className="font-medium text-[#FE366E]">GrooveIT</span>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="rounded-md px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white"
        >
          ☰
        </button>
      </header>

      <div
        className={`md:hidden fixed inset-0 z-50 transition ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/50 transition-opacity ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          className={`absolute left-0 top-0 h-full w-[85%] max-w-[280px] bg-[#090d18] p-4 transition-transform duration-300 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <SidebarContent mobile />
        </aside>
      </div>

      <aside className="hidden md:flex lg:hidden fixed left-0 top-0 h-screen w-[88px] bg-[#090d18] p-3">
        <SidebarContent collapsed />
      </aside>
      <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-[200px] bg-[#121212] p-4">
        <SidebarContent />
      </aside>
    </>
  );
}