import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { TemplateRenderer } from "../public/TemplateRenderer";
import { createLandingPagePreviewEvent } from "../../../lib/landingPagePreview";

export function LandingPagePreviewDialog({
  event,
  landingPage,
  open,
  onOpenChange,
}) {
  const previewEvent = createLandingPagePreviewEvent(event, landingPage);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[92vh] max-w-[calc(100%-1rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-7xl">
        <div className="shrink-0 border-b px-5 py-4 sm:px-6">
          <DialogHeader>
            <DialogTitle>Landing page preview</DialogTitle>
            <DialogDescription>
              Previewing the current template, theme, and enabled sections.
              Changes are not published from this view.
            </DialogDescription>
          </DialogHeader>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto bg-muted/30">
          <TemplateRenderer event={previewEvent} isPreview />
        </div>
      </DialogContent>
    </Dialog>
  );
}
