import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, Download, FileText, Pencil } from "lucide-react";
import Button from "../components/ui/Button";
import Container from "../components/ui/Container";
import ResumeDocument from "../components/preview/ResumeDocument";
import { loadResumeDraft } from "../utils/resumeStorage";

export default function ResumePreview() {
  const navigate = useNavigate();
  const [draft] = useState(loadResumeDraft);

  if (!draft) {
    return (
      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-md text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 dark:bg-violet-500/15">
            <FileText className="h-7 w-7 text-violet-600 dark:text-violet-400" />
          </span>
          <h1 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white">No resume to preview yet</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Fill in your details first, and your resume will appear here.
          </p>
          <Button className="mt-6" onClick={() => navigate("/builder")}>
            Start building
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-8 sm:py-12 print:p-0">
      {/* Toolbar: hidden when printing */}
      <div className="mx-auto mb-6 flex max-w-[210mm] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <div>
          <Link
            to="/builder"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to editor
          </Link>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Resume preview
          </h1>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="flex-1 sm:flex-none"
            leftIcon={<Pencil className="h-4 w-4" />}
            onClick={() => navigate("/builder")}
          >
            Edit
          </Button>
          <Button
            className="flex-1 sm:flex-none"
            leftIcon={<Download className="h-4 w-4" />}
            onClick={() => window.print()}
          >
            Download PDF
          </Button>
        </div>
      </div>

      <ResumeDocument data={draft.data} />

      <p className="mx-auto mt-4 max-w-[210mm] text-center text-xs text-slate-500 dark:text-slate-400 print:hidden">
        Tip: in the print window, choose <strong>Save as PDF</strong> as the destination.
      </p>
    </Container>
  );
}
