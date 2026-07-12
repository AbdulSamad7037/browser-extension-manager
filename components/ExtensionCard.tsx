import Image from "next/image";

const extensions = [
  {
    logo: "/images/logo-devlens.svg",
    name: "DevLens",
    description: "Quickly inspect page layouts and visualize element boundaries.",
    isActive: true,
  },
  {
    logo: "/images/logo-style-spy.svg",
    name: "StyleSpy",
    description: "Instantly analyze and copy CSS from any webpage element.",
    isActive: true,
  },
  {
    logo: "/images/logo-speed-boost.svg",
    name: "SpeedBoost",
    description: "Optimizes browser resource usage to accelerate page loading.",
    isActive: false,
  },
  {
    logo: "/images/logo-json-wizard.svg",
    name: "JSONWizard",
    description: "Formats, validates, and prettifies JSON responses in-browser.",
    isActive: true,
  },
  {
    logo: "/images/logo-tab-master-pro.svg",
    name: "TabMaster Pro",
    description: "Organizes browser tabs into groups and sessions.",
    isActive: true,
  },
  {
    logo: "/images/logo-viewport-buddy.svg",
    name: "ViewportBuddy",
    description: "Simulates various screen resolutions directly within the browser.",
    isActive: false,
  },
  {
    logo: "/images/logo-markup-notes.svg",
    name: "Markup Notes",
    description: "Enables annotation and notes directly onto webpages for collaborative debugging.",
    isActive: true,
  },
  {
    logo: "/images/logo-grid-guides.svg",
    name: "GridGuides",
    description: "Overlay customizable grids and alignment guides on any webpage.",
    isActive: false,
  },
  {
    logo: "/images/logo-palette-picker.svg",
    name: "Palette Picker",
    description: "Instantly extracts color palettes from any webpage.",
    isActive: true,
  },
  {
    logo: "/images/logo-link-checker.svg",
    name: "LinkChecker",
    description: "Scans and highlights broken links on any page.",
    isActive: true,
  },
  {
    logo: "/images/logo-dom-snapshot.svg",
    name: "DOM Snapshot",
    description: "Capture and export DOM structures quickly.",
    isActive: false,
  },
  {
    logo: "/images/logo-console-plus.svg",
    name: "ConsolePlus",
    description: "Enhanced developer console with advanced filtering and logging.",
    isActive: true,
  },
];

export default function ExtensionCard({ selected }:  { selected: string }) {
  const filteredExtensions = extensions.filter((ext) => {
    if (selected === "All") return true;
    if (selected === "Active") return ext.isActive;
    if (selected === "Inactive") return !ext.isActive;
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 py-4">
      {filteredExtensions.map((ext, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex flex-col"
        >
          {/* Logo & Title */}
          <div className="flex items-start gap-4">
            <Image
              src={ext.logo}
              alt={ext.name}
              width={50}
              height={50}
            />

            <div>
              <h2 className="font-bold text-lg text-[#091540]">
                {ext.name}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                {ext.description}
              </p>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex items-center justify-between mt-auto pt-6">
            <button className="px-4 py-2 rounded-full border border-gray-300 text-[#091540] text-sm hover:bg-gray-100 transition">
              Remove
            </button>

            <div
              className={`w-11 h-6 rounded-full flex items-center px-1 transition ${
                ext.isActive
                  ? "bg-red-500 justify-end"
                  : "bg-gray-300 justify-start"
              }`}
            >
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}