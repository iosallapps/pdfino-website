// English "how to" guides for PDF jobs on iPhone. They are the source for every translation
// in lib/guide-l10n/: same facts, same structure, local search phrasing.
//
// Built-in iOS steps follow Apple's iPhone User Guide for iOS 26 (Preview, Notes, Markup).
// Every Pdfino claim was checked against the app's code on origin/main: tool names come from
// ConvertFeature.swift, details from each tool's view. Pdfino cannot edit the existing text of
// a PDF, so no guide says it can. No prices, no dashes between clauses, no other brands.
//
// The visible steps and FAQ and the HowTo / FAQPage JSON-LD are both built from these objects.

export type GuideMethod = {
  heading: string;
  intro: string;
  steps: string[];
  note?: string;
};

export type Guide = {
  /** Stable id shared by every translation of a guide: the English slug. `related` lists ids. */
  id: string;
  /** URL slug in the page's language. */
  slug: string;
  /** Short name for cards and links. */
  name: string;
  /** <title>, under 60 characters. */
  title: string;
  /** Meta description, under 155 characters. */
  description: string;
  h1: string;
  /** One sentence for the guides index and the home section. */
  summary: string;
  intro: string[];
  /** The built-in iOS way, first. Also the HowTo JSON-LD. */
  builtIn: GuideMethod;
  /** An optional second built-in way. */
  alternative?: GuideMethod;
  pdfino: { heading: string; intro: string; steps: string[]; points: string[] };
  tips: { heading: string; items: string[] };
  faqs: { question: string; answer: string }[];
  related: string[];
};

/** The copy of a guides index page (one per language). `h1` may mark its accent run with **. */
export type GuidesIndexCopy = { title: string; description: string; h1: string; lead: string };

export const GUIDES_PATH = "/guides/";

/** Apple's own wording for where Preview lives, reused by several guides. */
const OPEN_IN_PREVIEW = "Open the Preview app and open your PDF. If it is in Files, find it there first.";

const EN_GUIDES: Omit<Guide, "id">[] = [
  {
    slug: "scan-document-iphone",
    name: "Scan a document to PDF",
    title: "How to Scan a Document to PDF on iPhone",
    description:
      "Scan paper documents to PDF on iPhone with the Notes and Preview apps, step by step. Plus a faster way with filters, page cleanup and OCR.",
    h1: "How to scan a document to PDF on iPhone",
    summary: "Turn paper into a clean, multi page PDF with the camera, using Notes, Preview or Pdfino.",
    intro: [
      "You do not need a scanner to turn a letter, a receipt or a signed contract into a PDF. Your iPhone camera finds the edges of the page, straightens it and saves the result as a PDF you can email or upload.",
      "Below are the two built-in ways that come with iOS 26, then a faster workflow if you scan often and want to clean up, sign or compress the file right after.",
    ],
    builtIn: {
      heading: "Scan with the Notes app",
      intro: "Notes is on every iPhone, and its scanner saves each scan as a PDF inside a note.",
      steps: [
        "Open Notes and start a new note, or open the note where the scan should go.",
        "Tap the Attachments button (the paper clip), then tap Scan Documents.",
        "Hold your iPhone over the page. It captures the page on its own when it finds the edges. To take the picture yourself, turn off automatic capture and tap the shutter button, then drag the corners and tap Keep.",
        "Scan the next pages the same way. Use the Flash and Filters options if the light is poor.",
        "Tap Done. The scan is saved in the note as a PDF.",
        "To get the PDF out of Notes, open the scan, tap the Share button and choose Save to Files, Mail or Messages.",
      ],
    },
    alternative: {
      heading: "Scan with the Preview app",
      intro:
        "Since iOS 26, iPhone has a Preview app for PDFs, and it scans straight to a PDF file instead of into a note. That is handy when the scan should end up in Files.",
      steps: [
        "Open the Preview app.",
        "Tap Scan Documents.",
        "Position the page on screen. It is captured automatically, or tap Auto to switch to Manual and use the shutter button.",
        "Scan more pages if you need them, then tap a thumbnail to crop, rotate or adjust the colors.",
        "Tap Done. Preview creates the PDF, which you can rename, move or share.",
      ],
    },
    pdfino: {
      heading: "The faster way with Pdfino",
      intro:
        "Pdfino uses the same iPhone camera scanner, then keeps the whole job in one place: review the pages, pick a look, and finish the document without hopping between apps.",
      steps: [
        "Open Pdfino and go to Scan PDF.",
        "Tap Scan Document, or import pictures you already took from Photos.",
        "Review the pages: rotate or delete any page, add more pages, and apply one of four filters (Original, B&W, Enhance or High Contrast) to every page at once.",
        "Create the PDF, then use the quick actions underneath to compress, crop, sign, add a watermark, protect, merge or pull the text out of it.",
      ],
      points: [
        "Four filters for faded or shadowed paper",
        "Scan straight into compress, sign or protect",
        "OCR PDF makes scanned text searchable",
        "Processed on your iPhone, nothing uploaded",
      ],
    },
    tips: {
      heading: "Tips for a sharper scan",
      items: [
        "Put the page on a dark, flat surface so the edges stand out.",
        "Scan in even daylight and avoid your own shadow over the paper.",
        "Hold the phone straight above the page instead of at an angle.",
        "For text you want to search or copy later, run OCR on the finished PDF.",
        "A many page scan can get large. Compress it before you email it.",
      ],
    },
    faqs: [
      {
        question: "Does iPhone have a built-in document scanner?",
        answer:
          "Yes. The Notes app has one under Attachments, then Scan Documents. On iOS 26 the Preview app also has a Scan Documents button that saves the scan as a PDF file.",
      },
      {
        question: "How do I scan a document to PDF on iPhone for free?",
        answer:
          "Use Notes or Preview. Both save scans as PDF and come with iOS. Pdfino is also free to download if you want filters and follow-on tools like compress and sign in the same place.",
      },
      {
        question: "Where do scans from Notes go?",
        answer:
          "They stay inside the note as a PDF. Open the scan and use the Share button to save it to Files or send it.",
      },
      {
        question: "Can I make a scanned PDF searchable?",
        answer:
          "A camera scan is a picture of the page. To search or copy its text, run text recognition on it. In Pdfino, the OCR PDF tool adds a searchable text layer and Extract Text gives you the text itself.",
      },
      {
        question: "Can I scan several pages into one PDF?",
        answer:
          "Yes. In Notes, Preview and Pdfino you keep scanning page after page before you tap Done, and all of them end up in a single PDF.",
      },
    ],
    related: ["photo-to-pdf-iphone", "compress-pdf-iphone", "sign-pdf-iphone"],
  },
  {
    slug: "sign-pdf-iphone",
    name: "Sign a PDF",
    title: "How to Sign a PDF on iPhone (Free, Built-In Way)",
    description:
      "Sign a PDF on iPhone for free with Markup in Preview or Files, step by step. Plus a faster way to place saved signatures on any page.",
    h1: "How to sign a PDF on iPhone",
    summary: "Add your handwritten signature to any PDF with Markup, or keep saved signatures ready in Pdfino.",
    intro: [
      "Someone sent you a PDF to sign and there is no printer in sight. Good news: your iPhone can put your handwritten signature on the document in under a minute, and you can send it straight back.",
      "Here is the free way that is built into iOS, followed by a quicker routine if you sign documents often.",
    ],
    builtIn: {
      heading: "Sign with Markup (built into iOS)",
      intro:
        "Markup is available wherever iOS opens a PDF, including Preview, Files and Mail attachments. These steps use Preview on iOS 26.",
      steps: [
        OPEN_IN_PREVIEW,
        "Tap the Markup button to show the Markup toolbar.",
        "Tap the Add button (the plus), then tap Add Signature.",
        "Sign with your finger. Tap Clear to try again, then tap Done.",
        "Drag the signature to the signature line and pinch or drag its corners to resize it.",
        "Tap Done, then use the Share button to send the signed PDF by Mail, Messages or AirDrop.",
      ],
      note:
        "iOS remembers the signatures you create. Next time, Add Signature lets you pick one, and Add or Remove Signature manages the list.",
    },
    pdfino: {
      heading: "The faster way with Pdfino",
      intro:
        "E-Sign PDF in Pdfino is built for documents with several pages to sign, like contracts with initials on every page.",
      steps: [
        "Open Pdfino and go to E-Sign PDF.",
        "Draw your signature, or pick one of up to five saved signatures.",
        "Choose the PDF you want to sign.",
        "Drag the signature into place on a live preview of the page, and choose which pages get it.",
        "Save the signed PDF and share it.",
      ],
      points: [
        "Up to five saved signatures",
        "Sign several pages in one go",
        "Sign right after you scan a paper document",
        "Nothing uploaded, no account to create",
      ],
    },
    tips: {
      heading: "Tips for a clean signature",
      items: [
        "Turn the iPhone sideways before you sign to get a wider pad.",
        "Sign slowly. A steady line looks more like your pen signature.",
        "Zoom into the page before you place the signature so it sits right on the line.",
        "If the form also needs your name and date, fill those first, then sign last.",
        "Keep the original unsigned file by duplicating it before you sign.",
      ],
    },
    faqs: [
      {
        question: "Can I sign a PDF on iPhone for free?",
        answer:
          "Yes. Markup is part of iOS. Open the PDF in Preview or Files, tap Markup, then the Add button and Add Signature.",
      },
      {
        question: "How do I sign a PDF attachment from an email?",
        answer:
          "Open the attachment in Mail and tap the Markup button, or save it to Files first. Then add your signature and reply with the signed copy.",
      },
      {
        question: "Is a signature drawn on iPhone legally valid?",
        answer:
          "In many places a drawn signature is accepted for everyday agreements, but the rules depend on the country and the document. When in doubt, ask whoever sent you the PDF what they accept. Some official forms must be printed and signed by hand.",
      },
      {
        question: "Can I save my signature for next time?",
        answer:
          "Yes. iOS keeps the signatures you create in Markup. Pdfino keeps up to five of its own, ready to place.",
      },
      {
        question: "Can I sign more than one page at once?",
        answer:
          "With Markup you place the signature page by page. In Pdfino's E-Sign PDF you choose the pages to sign and it places the signature on each of them.",
      },
    ],
    related: ["fill-pdf-form-iphone", "scan-document-iphone", "password-protect-pdf-iphone"],
  },
  {
    slug: "compress-pdf-iphone",
    name: "Compress a PDF",
    title: "How to Compress a PDF on iPhone (Reduce File Size)",
    description:
      "PDF too big to email? Reduce PDF file size on iPhone with the export slider in Preview, or compress a batch and see the size before and after.",
    h1: "How to compress a PDF on iPhone",
    summary: "Shrink a PDF that is too big to email or upload, with Preview or with five quality levels in Pdfino.",
    intro: [
      "Email limits, upload forms and messaging apps all reject files above a certain size, and scanned PDFs are often the worst offenders. Compressing the PDF shrinks the pictures inside it so the file gets much smaller while staying readable.",
      "iOS 26 can now do a basic version of this in Preview. If you compress PDFs regularly, or need to know the final size before you send, there is a faster way below.",
    ],
    builtIn: {
      heading: "Reduce file size with Preview",
      intro: "The Preview app on iOS 26 has a size slider in its export options.",
      steps: [
        OPEN_IN_PREVIEW,
        "Tap the Actions menu button next to the file name, then tap Export.",
        "Choose PDF as the format.",
        "Move the slider toward a smaller file size.",
        "Save the exported copy, then check its size in Files before you send it.",
      ],
      note:
        "On older iOS versions there is no built-in compress option for PDFs. Updating to iOS 26 or using an app is the way to go.",
    },
    pdfino: {
      heading: "The faster way with Pdfino",
      intro:
        "Compress PDF is what Pdfino was first built for. It shows you the real size before and after, so you know the file will go through before you hit send.",
      steps: [
        "Open Pdfino and go to Compress PDF.",
        "Choose one PDF or a whole batch.",
        "Pick a quality level, from Maximum Quality to Extreme Compression.",
        "Compress, check the before and after sizes, then share or save the smaller files.",
      ],
      points: [
        "Five quality levels",
        "Batch compression of several PDFs",
        "Real before and after file sizes",
        "Ask Siri to compress a PDF",
      ],
    },
    tips: {
      heading: "Tips for a smaller PDF",
      items: [
        "Start with a middle setting. Go stronger only if the file is still too big.",
        "Scans and photo heavy PDFs shrink the most. Text only PDFs are already small.",
        "Zoom in on fine print after compressing to make sure it is still sharp.",
        "Remove pages you do not need first. Fewer pages means a smaller file.",
        "Keep the original until the smaller copy has arrived where it needs to go.",
      ],
    },
    faqs: [
      {
        question: "Can I compress a PDF on iPhone without an app?",
        answer:
          "On iOS 26, yes. Open the PDF in Preview, tap the Actions menu, tap Export, choose PDF and use the slider to reduce the file size.",
      },
      {
        question: "Why is my PDF so large?",
        answer:
          "Usually because of images. A scanned page is a full photo of the paper, so a ten page scan carries ten photos. Compression makes those images lighter.",
      },
      {
        question: "Will compressing a PDF lower the quality?",
        answer:
          "Stronger compression makes images softer. A balanced setting usually keeps text easy to read while cutting the size a lot. Check the result before you send it.",
      },
      {
        question: "Can I compress several PDFs at once?",
        answer: "Yes, in Pdfino. Choose a batch of PDFs and they are all compressed with the quality level you pick.",
      },
      {
        question: "Are my files uploaded to compress them?",
        answer: "Not with Preview and not with Pdfino. Both compress the PDF on your iPhone.",
      },
    ],
    related: ["merge-pdf-iphone", "remove-pages-pdf-iphone", "scan-document-iphone"],
  },
  {
    slug: "merge-pdf-iphone",
    name: "Merge PDFs",
    title: "How to Merge PDF Files on iPhone",
    description:
      "Combine several PDFs into one on iPhone with the Files app or Preview, step by step. Plus a faster way to merge in the exact order you want.",
    h1: "How to merge PDF files on iPhone",
    summary: "Combine several PDFs into a single file with Files or Preview, or drag them into order in Pdfino.",
    intro: [
      "Applications, expense reports and school forms often ask for one PDF, while you have three or four. You can combine them on your iPhone without a computer.",
      "Here are the two built-in ways, then a faster one that lets you set the order before you merge.",
    ],
    builtIn: {
      heading: "Merge with the Files app",
      intro: "Files can turn several selected files into one new PDF.",
      steps: [
        "Open Files and go to the folder with your PDFs. Move them into one folder first if they are spread out.",
        "Tap the More button (the three dots), then tap Select.",
        "Select the PDFs in the order you want them combined.",
        "Tap the More button at the bottom right, then tap Create PDF.",
        "A new PDF appears in the same folder. Rename it by touching and holding it, then tapping Rename.",
      ],
      note: "Files combines the selected files in its own order, so name them 1, 2, 3 first if the order matters.",
    },
    alternative: {
      heading: "Add pages from another PDF in Preview",
      intro: "On iOS 26 you can also add a second file into an open PDF in Preview.",
      steps: [
        OPEN_IN_PREVIEW,
        "If you do not see page thumbnails, tap the page count.",
        "Touch and hold the thumbnail of the page the new pages should follow.",
        "Tap Insert from File, then choose the PDF or image to add.",
      ],
    },
    pdfino: {
      heading: "The faster way with Pdfino",
      intro: "Merge PDFs shows every file with its page count and lets you drag them into the order you want before anything is combined.",
      steps: [
        "Open Pdfino and go to Merge PDFs.",
        "Add two or more PDFs.",
        "Drag the files into the right order. Each one shows how many pages it brings.",
        "Tap Merge, then save or share the combined PDF.",
      ],
      points: [
        "Drag to set the order",
        "Page count shown for every file",
        "Compress the merged PDF right after",
        "Processed on your iPhone",
      ],
    },
    tips: {
      heading: "Tips for merging",
      items: [
        "Check the page order in the finished file before you send it.",
        "A merged PDF can get big. Compress it if an email or upload rejects it.",
        "Remove blank or duplicate pages before merging so you do not carry them along.",
        "Give the merged file a clear name, like the form name and your surname.",
      ],
    },
    faqs: [
      {
        question: "Can I combine PDFs on iPhone without an app?",
        answer:
          "Yes. In Files, select the PDFs, tap the More button and choose Create PDF. On iOS 26 you can also use Insert from File in Preview.",
      },
      {
        question: "How do I control the order of merged PDFs?",
        answer:
          "In Files, the order follows how the files are sorted, so renaming them with numbers helps. In Pdfino you drag the files into the order you want.",
      },
      {
        question: "Can I merge photos and PDFs together?",
        answer:
          "Files can create one PDF from a mix of images and PDFs, and Preview's Insert from File accepts images too. In Pdfino, turn the photos into a PDF with Images to PDF, then merge.",
      },
      {
        question: "Is there a limit to how many PDFs I can merge?",
        answer: "There is no fixed number. Very large files take longer and produce a bigger PDF, which you can compress afterwards.",
      },
    ],
    related: ["compress-pdf-iphone", "remove-pages-pdf-iphone", "photo-to-pdf-iphone"],
  },
  {
    slug: "photo-to-pdf-iphone",
    name: "Convert a photo to PDF",
    title: "How to Convert a Photo to PDF on iPhone",
    description:
      "Turn photos and pictures into a PDF on iPhone with the Files app or Print, step by step. Plus a faster way to put many photos in order.",
    h1: "How to convert a photo to PDF on iPhone",
    summary: "Turn one picture or a whole set of photos into a PDF, in the order you choose.",
    intro: [
      "Many forms and portals only accept PDFs, while the document you need is a photo in your library. Converting a picture to PDF on iPhone takes a few taps.",
      "Here are two built-in ways, then a faster one for several photos at once.",
    ],
    builtIn: {
      heading: "Convert with the Files app",
      intro: "Files can create a PDF from images, but the photos need to be in Files first.",
      steps: [
        "In Photos, select the pictures, tap the Share button and choose Save to Files. Pick a folder.",
        "Open Files and go to that folder.",
        "For one picture, touch and hold it and choose Create PDF from the menu.",
        "For several, tap the More button, tap Select, select the pictures, then tap the More button at the bottom and tap Create PDF.",
        "The new PDF appears in the same folder, ready to rename and share.",
      ],
    },
    alternative: {
      heading: "Convert with Print",
      intro: "The print preview can be saved as a PDF without a printer.",
      steps: [
        "In Photos, select the pictures and tap the Share button.",
        "Tap Print.",
        "On the print preview, spread two fingers on the first page to open it as a PDF.",
        "Tap the Share button and choose Save to Files or send it.",
      ],
    },
    pdfino: {
      heading: "The faster way with Pdfino",
      intro: "Images to PDF takes pictures straight from your library, so there is no detour through Files.",
      steps: [
        "Open Pdfino and go to Images to PDF.",
        "Choose the images from your library.",
        "Drag them into the order you want. Each one becomes a page.",
        "Tap Create PDF, then save or share it.",
      ],
      points: [
        "Pick photos straight from your library",
        "Drag pages into order",
        "Works with JPEG, PNG and HEIC",
        "Scan PDF imports photos too, with filters",
      ],
    },
    tips: {
      heading: "Tips for a good photo PDF",
      items: [
        "If the photo is of a paper page, scanning it gives a flatter, cleaner page than a normal picture.",
        "Crop out the table and background before converting.",
        "Many photos make a large PDF. Compress it before you upload it.",
        "Put the pages in order before converting. It is quicker than reordering afterwards.",
      ],
    },
    faqs: [
      {
        question: "How do I save a picture as a PDF on iPhone?",
        answer:
          "Save the picture to Files, then touch and hold it and tap Create PDF. You can also use Print from the Share menu and spread your fingers on the preview to get a PDF.",
      },
      {
        question: "Can I put several photos into one PDF?",
        answer:
          "Yes. Select them together in Files and tap Create PDF, or choose them all in Pdfino's Images to PDF and drag them into order.",
      },
      {
        question: "Does converting a photo to PDF reduce quality?",
        answer: "No, the picture is placed in the PDF as it is. If the file is too large afterwards, compress the PDF.",
      },
      {
        question: "Can I turn a PDF back into images?",
        answer: "Yes. Pdfino's PDF to Images tool exports the pages as PNG or JPEG.",
      },
    ],
    related: ["scan-document-iphone", "merge-pdf-iphone", "compress-pdf-iphone"],
  },
  {
    slug: "fill-pdf-form-iphone",
    name: "Fill out a PDF form",
    title: "How to Fill Out a PDF Form on iPhone",
    description:
      "Fill out PDF forms on iPhone with Preview and AutoFill, step by step, and what to do when a PDF form will not let you type in it.",
    h1: "How to fill out a PDF form on iPhone",
    summary: "Type into PDF forms with AutoFill, and fix the forms that will not let you type.",
    intro: [
      "A PDF form arrives by email and you need to send it back filled in today. On iPhone you can type into it, sign it and return it without printing anything.",
      "There are two kinds of PDF forms. Fillable forms have real fields you can tap. Flat forms are just a picture of a form, so you place text boxes on top. Both are covered below.",
    ],
    builtIn: {
      heading: "Fill a form with Preview and AutoFill",
      intro: "On iOS 26, Preview fills forms and can suggest your details from your contact card.",
      steps: [
        OPEN_IN_PREVIEW,
        "Tap the Form Filling button.",
        "Tap a field and type, or tap an AutoFill suggestion above the keyboard. AutoFill uses your My Card in Contacts.",
        "For a field that will not take text, tap the Add button, choose Add Text Form Box and drag the box into place.",
        "To sign, tap the Add button and choose Add Signature.",
        "Tap Done, then share the filled PDF.",
      ],
      note: "Fill in your own My Card in Contacts first. AutoFill can then put your name, address, phone and email into the right fields.",
    },
    pdfino: {
      heading: "The faster way with Pdfino",
      intro:
        "Fill Forms in Pdfino finds every fillable field in the PDF and keeps count of what is done, so nothing gets missed on a long form.",
      steps: [
        "Open Pdfino and go to Fill Forms.",
        "Choose the PDF form. Pdfino lists how many fields it found.",
        "Fill the fields on the page itself and watch the filled count go up.",
        "Save the form, then sign it with E-Sign PDF or lock it with Protect PDF.",
      ],
      points: [
        "Finds every fillable field",
        "Shows how many fields are filled",
        "Flatten PDF locks the answers in place",
        "Sign and protect in the same app",
      ],
    },
    tips: {
      heading: "If you cannot fill a PDF form on iPhone",
      items: [
        "The form is probably flat, with no real fields. Use Add Text Form Box in Markup or Preview and place your text on the lines. Pdfino will tell you when it finds no form fields.",
        "The form is locked. If the PDF asks for a password or blocks editing, you need the password from whoever sent it. Pdfino's Unlock PDF removes it once you enter that password.",
        "The form opened in a viewer that only displays it, such as a web preview. Save it to Files first, then open it in Preview.",
        "Typed answers disappear in another app. Flatten the PDF before sending so every reader shows the same answers.",
      ],
    },
    faqs: [
      {
        question: "Why can't I fill out a PDF form on my iPhone?",
        answer:
          "Usually the form has no fillable fields, so there is nothing to tap. Add text boxes on top with Add Text Form Box instead. If the PDF is password protected, you need the password first.",
      },
      {
        question: "How do I know if a PDF form is fillable?",
        answer:
          "Tap a blank field. If a cursor appears and the keyboard opens, it is fillable. Pdfino's Fill Forms also tells you how many fields it found.",
      },
      {
        question: "Can AutoFill fill PDF forms on iPhone?",
        answer: "Yes. Tap the AutoFill or Form Filling button, tap a field and choose a suggestion. It uses the details on your My Card in Contacts.",
      },
      {
        question: "Can I sign the form after filling it?",
        answer: "Yes. Use the Add button and Add Signature in Preview or Markup, or Pdfino's E-Sign PDF.",
      },
      {
        question: "Can Pdfino change the text that is already printed on a PDF?",
        answer:
          "No. Pdfino fills form fields, annotates and adds signatures and watermarks, but it does not edit the existing text of a PDF.",
      },
    ],
    related: ["sign-pdf-iphone", "password-protect-pdf-iphone", "scan-document-iphone"],
  },
  {
    slug: "password-protect-pdf-iphone",
    name: "Password protect a PDF",
    title: "How to Password Protect a PDF on iPhone",
    description:
      "Lock a PDF with a password on iPhone using Preview, step by step. Plus how to remove a password you know and set what others can do with the file.",
    h1: "How to password protect a PDF on iPhone",
    summary: "Lock a PDF with a password before you share it, and unlock one when you know the password.",
    intro: [
      "Bank statements, contracts and ID scans should not travel as open files. A password on the PDF means only people you give the password to can open it.",
      "On iOS 26, Preview can lock a PDF. Below are those steps, plus how to remove a password you know.",
    ],
    builtIn: {
      heading: "Lock a PDF with Preview",
      intro: "Preview on iOS 26 has a Lock option for PDFs.",
      steps: [
        OPEN_IN_PREVIEW,
        "To keep an open copy as well, tap the Actions menu button and tap Duplicate first.",
        "Tap the Actions menu button next to the file name, then tap Lock.",
        "Turn on Require Password and type the same password in Password and Verify.",
        "Tap Done. The PDF now asks for the password every time it opens.",
      ],
      note: "Send the password through a different channel than the file, for example the PDF by email and the password by text message.",
    },
    pdfino: {
      heading: "The faster way with Pdfino",
      intro: "Protect PDF adds the password in one screen, and Unlock PDF takes it off again when you know it.",
      steps: [
        "Open Pdfino and go to Protect PDF.",
        "Choose the PDF.",
        "Type a password. The strength meter tells you if it is weak.",
        "Save the protected PDF and share it.",
      ],
      points: [
        "Password strength meter",
        "Unlock PDF removes a password you know",
        "Set Permissions limits printing and copying",
        "Remove Metadata before sharing",
      ],
    },
    tips: {
      heading: "Tips for a safe PDF password",
      items: [
        "Use a long password, such as three or four random words.",
        "Save the password in your password manager. A forgotten PDF password cannot be recovered.",
        "Never put the password in the same email as the file.",
        "To remove a password, open the PDF with it, then use Unlock PDF in Pdfino. No tool should claim to crack a password you do not know.",
      ],
    },
    faqs: [
      {
        question: "Can I password protect a PDF on iPhone for free?",
        answer: "Yes, on iOS 26. Open the PDF in Preview, tap the Actions menu, tap Lock, turn on Require Password and enter the password.",
      },
      {
        question: "How do I remove a password from a PDF on iPhone?",
        answer:
          "You need the current password. In Pdfino, open Unlock PDF, choose the file and enter the password to save an unlocked copy. Pdfino cannot open a PDF whose password you do not know.",
      },
      {
        question: "Will the password work on a computer too?",
        answer: "Yes. The password is stored in the PDF itself, so any PDF reader asks for it.",
      },
      {
        question: "Can I stop people from printing or copying my PDF?",
        answer: "Pdfino's Set Permissions tool sets those restrictions. Keep in mind that some readers do not respect them.",
      },
    ],
    related: ["sign-pdf-iphone", "fill-pdf-form-iphone", "compress-pdf-iphone"],
  },
  {
    slug: "remove-pages-pdf-iphone",
    name: "Remove pages from a PDF",
    title: "How to Remove Pages from a PDF on iPhone",
    description:
      "Delete and reorder pages in a PDF on iPhone with Preview, step by step. Plus a faster way to remove several pages at once or keep only some.",
    h1: "How to remove pages from a PDF on iPhone",
    summary: "Delete, reorder or keep only the pages you need, with Preview or Pdfino.",
    intro: [
      "A blank page from the scanner, a cover sheet nobody needs, a page in the wrong place. You can fix all of it on your iPhone without touching the rest of the document.",
      "Here is the built-in way in Preview, then a quicker one when there are many pages to remove.",
    ],
    builtIn: {
      heading: "Delete pages with Preview",
      intro: "Preview on iOS 26 lets you delete, move and rotate pages from the thumbnails.",
      steps: [
        OPEN_IN_PREVIEW,
        "If you do not see page thumbnails, tap the page count.",
        "Touch and hold the thumbnail of the page you want to remove.",
        "Tap Delete Page.",
        "To move a page instead, touch and hold its thumbnail until the menu appears, then drag it above or below another page.",
      ],
    },
    pdfino: {
      heading: "The faster way with Pdfino",
      intro:
        "Delete Pages shows every page in a grid. Tap all the pages you want gone and Pdfino tells you how many will be deleted and how many remain.",
      steps: [
        "Open Pdfino and go to Delete Pages.",
        "Choose the PDF.",
        "Tap every page you want to remove.",
        "Check the count of pages that remain, then save the new PDF.",
      ],
      points: [
        "Remove many pages in one pass",
        "Extract Pages keeps only the pages you pick",
        "Reorder Pages by dragging",
        "Rotate, crop and replace pages too",
      ],
    },
    tips: {
      heading: "Tips for editing pages",
      items: [
        "Duplicate the PDF first if you might need the removed pages later.",
        "If you only need two pages out of fifty, extract them instead of deleting the other 48.",
        "After removing pages, the file is often smaller. Compress it if it is still too big.",
        "Pdfino edits pages, not the words on them. It cannot change existing text in a PDF.",
      ],
    },
    faqs: [
      {
        question: "How do I delete a page from a PDF on iPhone?",
        answer:
          "Open the PDF in Preview, show the thumbnails by tapping the page count, touch and hold the page and tap Delete Page.",
      },
      {
        question: "Can I delete several pages at once?",
        answer: "In Preview you remove pages one at a time. In Pdfino's Delete Pages you select all of them and remove them together.",
      },
      {
        question: "How do I rearrange PDF pages on iPhone?",
        answer:
          "In Preview, touch and hold a thumbnail and drag it to its new place. Pdfino's Reorder Pages works the same way and shows where each page came from.",
      },
      {
        question: "Can I undo a deleted page?",
        answer: "Pdfino saves the result as a new PDF, so your original file keeps every page.",
      },
    ],
    related: ["merge-pdf-iphone", "compress-pdf-iphone", "scan-document-iphone"],
  },
];

/** The English guides. The English slug is also the id that ties translations together. */
export const GUIDES: Guide[] = EN_GUIDES.map((guide) => ({ ...guide, id: guide.slug }));

export const GUIDES_INDEX: GuidesIndexCopy = {
  title: "iPhone PDF Guides: Scan, Sign, Compress and More",
  description:
    "Step by step guides for PDF jobs on iPhone: scan, sign, compress, merge, fill forms, convert photos, add a password and remove pages.",
  h1: "PDF guides for **iPhone.**",
  lead: "Clear steps for the PDF jobs people search for most. Each guide shows the free way built into iOS first, then the faster way with Pdfino.",
};

/** Words a reader sees on the page, for the report. */
export function guideWordCount(guide: Guide): number {
  const parts = [
    guide.h1,
    ...guide.intro,
    ...[guide.builtIn, guide.alternative].filter((m): m is GuideMethod => Boolean(m)).flatMap((m) => [m.heading, m.intro, ...m.steps, m.note ?? ""]),
    guide.pdfino.heading,
    guide.pdfino.intro,
    ...guide.pdfino.steps,
    ...guide.pdfino.points,
    guide.tips.heading,
    ...guide.tips.items,
    ...guide.faqs.flatMap((f) => [f.question, f.answer]),
  ];
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
}

/** The date the guides were last reviewed against iOS and the app (sitemap and JSON-LD). */
export const GUIDES_UPDATED = "2026-12-09";
