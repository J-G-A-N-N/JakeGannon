import PdfViewer from "@/components/pdf-viewer";
import { withBasePath } from "@/lib/utils";

const resumePdf = withBasePath("/resume/jake-gannon-resume.pdf");
const alternateResumePdf = withBasePath("/resume/jake-gannon-resume-alternate.pdf");
const resumePreview = withBasePath("/resume/jake-gannon-resume-preview.png");

export default function ResumePage() {
  return (
    <main className="mx-auto -mt-8 w-full max-w-5xl space-y-6 pb-24 sm:-mt-10">
      <header className="space-y-3 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Jake Gannon
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Resume</h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          View the complete resume below or open the alternate version.
        </p>
      </header>
      <PdfViewer src={resumePdf} previewSrc={resumePreview} />
      <p className="text-center text-sm text-muted-foreground">
        <a href={alternateResumePdf} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
          Open the alternate resume PDF
        </a>
      </p>
    </main>
  );
}
