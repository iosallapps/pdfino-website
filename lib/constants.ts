/**
 * The app's tools, named and grouped as in the Tools tab (ConvertFeature.swift: compressTools,
 * convertTools, scanTools, organizeTools, editTools, securityTools; titles from ToolCategory in
 * Views/History/HistoryFilters.swift). Each tool is in exactly one section. Names are English
 * keys; the Romanian names live in COPY.ro.toolSections.
 */
export const TOOL_SECTIONS = [
  { title: "Compress", tools: ["Compress PDF", "Compress Video", "Compress Image", "Optimize PDF", "Repair PDF"] },
  { title: "Convert", tools: ["Word to PDF", "Images to PDF", "PDF to Images", "URL to PDF", "HTML to PDF", "Markdown to PDF"] },
  { title: "Scan & OCR", tools: ["Scan PDF", "Scan QR Code", "OCR PDF", "Extract Text"] },
  {
    title: "Organize",
    tools: [
      "Merge PDFs",
      "Split PDF",
      "Reorder Pages",
      "Rotate PDF",
      "Crop PDF",
      "Extract Pages",
      "Delete Pages",
      "Duplicate Pages",
      "Blank Pages",
      "Replace Pages",
      "Resize Pages",
    ],
  },
  {
    title: "Edit & Sign",
    tools: [
      "E-Sign PDF",
      "Fill Forms",
      "Annotate PDF",
      "Watermark",
      "Page Numbers",
      "Headers & Footers",
      "Add Bookmarks",
      "Redact PDF",
      "Flatten PDF",
      "Compare PDFs",
      "Translate PDF",
    ],
  },
  { title: "Security", tools: ["Protect PDF", "Unlock PDF", "Set Permissions", "Remove Metadata"] },
];

export const TOOL_COUNT = TOOL_SECTIONS.reduce((count, section) => count + section.tools.length, 0);

/**
 * Browser bar color: the aurora's top color while the page is at the top, the page
 * background once it scrolls (same switch as vistoapps.com). THEME_TOP is the static
 * theme-color in every layout; components/Overscroll.tsx swaps it on scroll.
 */
export const THEME_TOP = "#4a1726";
export const THEME_SCROLLED = "#14070d";
