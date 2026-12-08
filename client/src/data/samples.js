export const SUPPORTED_LANGUAGES = [
  {
    id: "python",
    label: "Python",
    short: "PY",
    accent: "text-sky-300",
    dot: "bg-sky-400",
    badge: "bg-sky-500/15 text-sky-300 border-sky-400/25",
    file: "tip_calculator.py",
    code: `def split_bill(total, people, tip_percent=15):
    tip_amount = total * (tip_percent / 100)
    grand_total = total + tip_amount
    return round(grand_total / people, 2)`,
    steps: [
      {
        line: 0,
        title: "Sets up the recipe",
        body: "Creates a reusable helper that takes the bill total, group size, and an optional 15% tip.",
      },
      {
        line: 1,
        title: "Figures out the tip",
        body: "Turns the percentage into a dollar amount and adds it onto the original bill.",
      },
      {
        line: 3,
        title: "Splits it evenly",
        body: "Divides the final total by the number of people and rounds neatly to two decimals.",
      },
    ],
  },
  {
    id: "javascript",
    label: "JavaScript",
    short: "JS",
    accent: "text-amber-300",
    dot: "bg-amber-400",
    badge: "bg-amber-500/15 text-amber-300 border-amber-400/25",
    file: "greeting.js",
    code: `function getGreeting(hour, name) {
  if (hour < 12) return "Good morning, " + name;
  if (hour < 18) return "Good afternoon, " + name;
  return "Good evening, " + name;
}`,
    steps: [
      {
        line: 0,
        title: "Checks the time of day",
        body: "Takes the current hour and a person's name to pick the right welcome message.",
      },
      {
        line: 1,
        title: "Morning or afternoon",
        body: "Before noon it greets with morning; before 6 PM it switches to afternoon.",
      },
      {
        line: 3,
        title: "Friendly evening fallback",
        body: "For any later hour, it automatically returns a warm evening greeting.",
      },
    ],
  },
  {
    id: "cpp",
    label: "C++",
    short: "C++",
    accent: "text-indigo-300",
    dot: "bg-indigo-400",
    badge: "bg-indigo-500/15 text-indigo-300 border-indigo-400/25",
    file: "find_highest.cpp",
    code: `int findHighest(int scores[], int count) {
    int best = scores[0];
    for (int i = 1; i < count; i++) {
        if (scores[i] > best) best = scores[i];
    }
    return best;
}`,
    steps: [
      {
        line: 1,
        title: "Starts with the first score",
        body: "Assumes the very first number in the list is the highest score so far.",
      },
      {
        line: 2,
        title: "Compares each score in order",
        body: "Walks through the rest of the list one item at a time, updating the top score whenever it spots a bigger one.",
      },
      {
        line: 5,
        title: "Hands back the winner",
        body: "Once every score has been checked, it returns the highest value found.",
      },
    ],
  },
  {
    id: "java",
    label: "Java",
    short: "Java",
    accent: "text-rose-300",
    dot: "bg-rose-400",
    badge: "bg-rose-500/15 text-rose-300 border-rose-400/25",
    file: "PasswordCheck.java",
    code: `boolean isStrong(String password) {
    boolean longEnough = password.length() >= 8;
    boolean hasNumber = password.matches(".*\\\\d.*");
    return longEnough && hasNumber;
}`,
    steps: [
      {
        line: 1,
        title: "Checks minimum length",
        body: "Verifies the password has at least 8 characters so it is not too short.",
      },
      {
        line: 2,
        title: "Looks for a number",
        body: "Scans the text to confirm there is at least one digit somewhere inside.",
      },
      {
        line: 3,
        title: "Approves only if both pass",
        body: "Returns true only when the password meets both rules at the same time.",
      },
    ],
  },
];

export const USE_CASES = [
  {
    id: "students",
    label: "Students & Beginners",
    badge: "Learning Faster",
    headline: "Turn tricky homework snippets into clear study notes.",
    description:
      "Stuck on a class assignment or textbook example at midnight? Paste the code and get a calm, numbered walkthrough that explains what each part actually does.",
    highlights: [
      "Friendly explanations written for real people, not textbooks",
      "Short, focused summaries you can read in under 30 seconds",
      "Copy explanations straight into your study doc in one click",
    ],
    sampleLanguage: "cpp",
    sampleCode: SUPPORTED_LANGUAGES[2].code,
    previewTitle: "Homework Helper",
    previewQuote:
      "Instead of staring at a loop for 40 minutes, I saw what each line was doing in 10 seconds.",
  },
  {
    id: "builders",
    label: "Self-Taught Builders",
    badge: "Unblock Momentum",
    headline: "Make sense of tutorials and starter code without slowing down.",
    description:
      "Copy-pasting code from a guide is easy—knowing how to change it for your own idea is the hard part. CodeBuddy breaks down every step so you stay in control.",
    highlights: [
      "Understand unfamiliar functions before editing them",
      "Works seamlessly across JavaScript, Python, Java, and C++",
      "No account walls or setup—just open, paste, and learn",
    ],
    sampleLanguage: "javascript",
    sampleCode: SUPPORTED_LANGUAGES[1].code,
    previewTitle: "Side-Project Companion",
    previewQuote:
      "Now I actually understand the tutorial snippets I use instead of guessing and hoping they work.",
  },
  {
    id: "teams",
    label: "Teams & Founders",
    badge: "Shared Clarity",
    headline: "Get up to speed on unfamiliar code before your next meeting.",
    description:
      "Whether you are reviewing a teammate's work or stepping into an older project, get the plain-English big picture fast so everyone stays aligned.",
    highlights: [
      "Clear opening summary plus step-by-step logic breakdown",
      "Spot what a block of code intends to do in seconds",
      "Share clean explanations with non-technical teammates",
    ],
    sampleLanguage: "python",
    sampleCode: SUPPORTED_LANGUAGES[0].code,
    previewTitle: "Quick Context",
    previewQuote:
      "Our product and engineering teammates finally speak the same language when walking through features.",
  },
  {
    id: "educators",
    label: "Teachers & Study Groups",
    badge: "Better Walkthroughs",
    headline: "Create clean, beginner-friendly walkthroughs for any lesson.",
    description:
      "Turn live classroom examples into crisp, easy-to-follow handouts. Paste an example, grab the plain-English steps, and share them with your group.",
    highlights: [
      "Consistent, bite-sized steps students can follow at their own pace",
      "One-click copy for slides, handouts, and group chats",
      "Clean layout that looks great on classroom screens and phones",
    ],
    sampleLanguage: "java",
    sampleCode: SUPPORTED_LANGUAGES[3].code,
    previewTitle: "Lesson Prep in Seconds",
    previewQuote:
      "I use it before workshops to draft clear plain-English notes for every code example I teach.",
  },
];
