import { useCallback, useEffect, useRef, useState } from "react";
import Header from "./Header";
import CodeExplainForm from "./forms/CodeExplainForm";
import HistoryDrawer from "./HistoryDrawer";
import Toast from "./shared/Toast";

const HISTORY_STORAGE_KEY = "codebuddy_history_v1";

function loadInitialHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(0, 25) : [];
  } catch {
    return [];
  }
}

function CodeBuddy() {
  const [history, setHistory] = useState(loadInitialHistory);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [externalSample, setExternalSample] = useState(null);
  const [restoredItem, setRestoredItem] = useState(null);
  const [toast, setToast] = useState({ message: "", tone: "sage" });
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [history]);

  useEffect(() => {
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  const showToast = useCallback((message, tone = "sage") => {
    setToast({ message, tone });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast({ message: "", tone: "sage" });
    }, 2400);
  }, []);

  const handlePickExample = useCallback(
    ({ language, code, label }) => {
      setExternalSample({ language, code, _ts: Date.now() });
      showToast(`Loaded "${label}"`);
    },
    [showToast]
  );

  const handleSaveHistory = useCallback((entry) => {
    setHistory((prev) => [entry, ...prev.filter((i) => i.id !== entry.id)].slice(0, 25));
  }, []);

  const handleDeleteHistory = useCallback(
    (id) => {
      setHistory((prev) => prev.filter((item) => item.id !== id));
      showToast("Removed item from history", "info");
    },
    [showToast]
  );

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    showToast("Cleared saved history", "info");
  }, [showToast]);

  const handleSelectHistory = useCallback(
    (item) => {
      setRestoredItem({ ...item, _ts: Date.now() });
      showToast("Restored saved translation");
    },
    [showToast]
  );

  return (
    <div className="cb-workspace-shell flex flex-col">
      <Header
        onPickExample={handlePickExample}
        onOpenHistory={() => setHistoryOpen(true)}
        historyCount={history.length}
      />

      <main className="relative z-10 flex-1 px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <CodeExplainForm
          externalSample={externalSample}
          restoredItem={restoredItem}
          onSaveHistory={handleSaveHistory}
          onNotify={showToast}
        />
      </main>

      <HistoryDrawer
        open={historyOpen}
        items={history}
        onClose={() => setHistoryOpen(false)}
        onSelect={handleSelectHistory}
        onDelete={handleDeleteHistory}
        onClearAll={handleClearHistory}
      />

      <Toast message={toast.message} tone={toast.tone} />
    </div>
  );
}

export default CodeBuddy;
