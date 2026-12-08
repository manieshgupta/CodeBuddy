import AmbientBackdrop from "./shared/AmbientBackdrop";
import Header from "./Header";
import CodeExplainForm from "./forms/CodeExplainForm";

function CodeBuddy() {
  return (
    <div className="cb-page-shell flex flex-col">
      <AmbientBackdrop variant="workspace" />
      <Header />
      <main className="relative z-10 flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <CodeExplainForm />
      </main>
    </div>
  );
}

export default CodeBuddy;
