export const SUPPORTED_LANGUAGES = [
  {
    id: "python",
    label: "Python",
    ext: ".py",
    dot: "bg-[#1D4ED8]",
    pill: "bg-[#1D4ED8]/10 text-[#1D4ED8] border-[#1D4ED8]/20",
    sampleTitle: "Monthly Budget Check",
    code: `def check_budget(expenses, limit):
    spent = sum(expenses)
    remaining = limit - spent
    if remaining < 0:
        return f"Over budget by \${abs(remaining):.2f}"
    return f"You still have \${remaining:.2f} left"`,
  },
  {
    id: "javascript",
    label: "JavaScript",
    ext: ".js",
    dot: "bg-[#FF4F17]",
    pill: "bg-[#FF4F17]/10 text-[#C2410C] border-[#FF4F17]/25",
    sampleTitle: "Checkout Button Logic",
    code: `function applyPromo(cartTotal, code) {
  if (code === "WELCOME10" && cartTotal >= 25) {
    return Number((cartTotal * 0.9).toFixed(2));
  }
  return cartTotal;
}`,
  },
  {
    id: "cpp",
    label: "C++",
    ext: ".cpp",
    dot: "bg-[#15803D]",
    pill: "bg-[#15803D]/10 text-[#15803D] border-[#15803D]/25",
    sampleTitle: "Find Top Exam Score",
    code: `int findTopScore(int scores[], int count) {
    int highest = scores[0];
    for (int i = 1; i < count; i++) {
        if (scores[i] > highest) highest = scores[i];
    }
    return highest;
}`,
  },
  {
    id: "java",
    label: "Java",
    ext: ".java",
    dot: "bg-[#7C2D12]",
    pill: "bg-[#7C2D12]/10 text-[#7C2D12] border-[#7C2D12]/20",
    sampleTitle: "Password Rule Checker",
    code: `boolean isSafePassword(String text) {
    boolean longEnough = text.length() >= 8;
    boolean hasDigit = text.matches(".*\\\\d.*");
    return longEnough && hasDigit;
}`,
  },
];

export const EXPLANATION_STYLES = [
  {
    id: "plain-english",
    label: "Plain English",
    resultTitle: "Plain-English Explanation",
    badge: "Reading Level: Beginner",
    helper: "Warm, conversational everyday language with zero jargon.",
  },
  {
    id: "step-by-step",
    label: "Step-by-Step",
    resultTitle: "Step-by-Step Guide",
    badge: "Reading Level: Walkthrough",
    helper: "Numbered line-by-line flow from top to bottom.",
  },
  {
    id: "quick-summary",
    label: "Quick Summary",
    resultTitle: "Quick Summary",
    badge: "Reading Level: Executive",
    helper: "Short 30-second overview of the main goal.",
  },
];

export const SPLIT_SHEET_PRESETS = [
  {
    id: "excel-script",
    tabLabel: "Excel-Style Data Script",
    language: "python",
    languageLabel: "Python",
    fileName: "clean_sales_sheet.py",
    summary:
      "Reads a list of monthly orders, removes cancelled rows, and totals up the real revenue.",
    pairs: [
      {
        code: "def monthly_revenue(rows):",
        english:
          "Creates a reusable calculation named monthly_revenue that accepts a table of order rows.",
        tag: "Setup",
      },
      {
        code: '    active = [r for r in rows if r["status"] != "cancelled"]',
        english:
          "Filters out any order marked as cancelled so only real, completed sales remain.",
        tag: "Filter",
      },
      {
        code: '    total = sum(r["amount"] for r in active)',
        english:
          "Adds up the dollar amount from every remaining active order, just like an Excel SUM formula.",
        tag: "Calculate",
      },
      {
        code: "    return round(total, 2)",
        english:
          "Hands back the final revenue neatly rounded to two decimal places for clean reporting.",
        tag: "Result",
      },
    ],
  },
  {
    id: "checkout-logic",
    tabLabel: "Checkout Button Logic",
    language: "javascript",
    languageLabel: "JavaScript",
    fileName: "checkoutButton.js",
    summary:
      "Checks if a customer qualifies for free shipping and a promo discount before charging their card.",
    pairs: [
      {
        code: "function calculateCheckout(subtotal, promoCode) {",
        english:
          "Starts the checkout math using the cart subtotal and whatever coupon code the shopper typed.",
        tag: "Inputs",
      },
      {
        code: '  const discount = promoCode === "SAVE15" ? subtotal * 0.15 : 0;',
        english:
          'Takes 15% off if the shopper entered "SAVE15"; otherwise leaves the discount at zero.',
        tag: "Discount",
      },
      {
        code: "  const shipping = subtotal - discount >= 50 ? 0 : 6.99;",
        english:
          "Makes shipping free whenever the discounted cart is $50 or more; below that, adds $6.99.",
        tag: "Shipping",
      },
      {
        code: "  return Number((subtotal - discount + shipping).toFixed(2));",
        english:
          "Combines the subtotal, discount, and shipping into one clean final price ready for payment.",
        tag: "Total",
      },
    ],
  },
  {
    id: "customer-query",
    tabLabel: "Customer Database Query",
    language: "java",
    languageLabel: "Java",
    fileName: "VipCustomers.java",
    summary:
      "Scans a list of customer accounts and picks out active VIP members who ordered this year.",
    pairs: [
      {
        code: "List<Customer> findActiveVips(List<Customer> all) {",
        english:
          "Takes your full customer directory and prepares to return a shorter list of matching VIPs.",
        tag: "Directory",
      },
      {
        code: "    return all.stream()",
        english:
          "Opens a clean assembly line to inspect every customer record one by one.",
        tag: "Scan",
      },
      {
        code: "        .filter(c -> c.isActive() && c.ordersThisYear() >= 5)",
        english:
          "Keeps only people whose account is still active and who placed at least 5 orders this year.",
        tag: "Criteria",
      },
      {
        code: "        .toList();",
        english:
          "Packages the matching VIP customers into a fresh list you can send an invite or thank-you note to.",
        tag: "Output",
      },
    ],
  },
];

export const STORYBOARD_STEPS = [
  {
    number: "01",
    title: "Paste any snippet",
    shortTitle: "Paste or drop a file",
    description:
      "Copy a confusing block from class notes, a colleague's message, or a tutorial—or drop in a small code file directly.",
    visualTag: "Step 01 • Input",
    visualHeadline: "No account walls or formatting needed.",
    visualPoints: [
      "Supports JavaScript, Python, Java, and C++",
      "Upload a file or paste straight from your clipboard",
      "Clean warm-paper canvas with crisp line numbers",
    ],
  },
  {
    number: "02",
    title: "Pick your reading level",
    shortTitle: "Choose how it reads",
    description:
      "Decide whether you want friendly plain English, a numbered step-by-step walkthrough, or a 30-second quick summary.",
    visualTag: "Step 02 • Style",
    visualHeadline: "Tailored to how much detail you want today.",
    visualPoints: [
      "Plain English — warm, everyday language for beginners",
      "Step-by-Step — numbered flow from top to bottom",
      "Quick Summary — the big picture before a meeting",
    ],
  },
  {
    number: "03",
    title: "Read it like a friend explained it",
    shortTitle: "Keep & share clarity",
    description:
      "Get a calm, typeset explanation sheet in seconds. Copy it into study notes, download a Markdown handout, or revisit it later in your history.",
    visualTag: "Step 03 • Clarity",
    visualHeadline: "Typeset like a book, ready to save.",
    visualPoints: [
      "One-click copy or Markdown download",
      "Saved automatically in your local History drawer",
      "Zero walls of dense textbook phrasing",
    ],
  },
];

export const AUDIENCE_INDEX = [
  {
    index: "01",
    role: "Students",
    headline: "Finish assignments with real understanding.",
    body: "Turn dense lecture snippets and textbook loops into calm study notes you actually remember on exam day.",
    sampleLang: "cpp",
  },
  {
    index: "02",
    role: "Founders & PMs",
    headline: "Follow technical discussions with confidence.",
    body: "Read pricing rules, feature logic, or data scripts in plain English before your next product sync.",
    sampleLang: "javascript",
  },
  {
    index: "03",
    role: "Career Switchers",
    headline: "Bridge the gap from tutorials to real projects.",
    body: "Stop guessing why an example works. Unpack unfamiliar patterns line by line at your own pace.",
    sampleLang: "python",
  },
  {
    index: "04",
    role: "Self-Taught Creators",
    headline: "Customize starter code without breaking it.",
    body: "See what every section does before you tweak a template for your portfolio, newsletter, or side business.",
    sampleLang: "java",
  },
];
