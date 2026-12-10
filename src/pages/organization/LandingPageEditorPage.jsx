import { useEffect, useMemo, useState } from "react";
import {
  Eye,
  Globe2,
  Palette,
  Save,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { useOutletContext } from "react-router-dom";
import { Alert, AlertDescription, AlertTitle } from "../../components/ui/alert";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Skeleton } from "../../components/ui/skeleton";
import { Spinner } from "../../components/ui/spinner";
import { LandingPagePreviewDialog } from "../../components/events/landing-page/LandingPagePreviewDialog";
import { LandingPageSectionFields } from "../../components/events/landing-page/LandingPageSectionFields";
import { LandingPageSectionList } from "../../components/events/landing-page/LandingPageSectionList";
import { LandingPageThemeEditor } from "../../components/events/landing-page/LandingPageThemeEditor";
import { TemplatePicker } from "../../components/events/landing-page/TemplatePicker";
import { useLandingPage } from "../../hooks/landingPage/useLandingPage";
import {
  useReplaceLandingPageSections,
  useUpdateLandingPageSection,
  useUpdateLandingPageTheme,
  useUploadLandingPageImage,
} from "../../hooks/landingPage/useLandingPageMutations";
import {
  areLandingPageSectionsEqual,
  cloneLandingPageSections,
  createLandingPageSection,
  getLandingPageSectionKey,
  toLandingPageSectionsPayload,
  validateLandingPageSections,
  validateLandingPageTheme,
} from "../../lib/landingPageEditor";

function getErrorDetails(error) {
  const body = error?.response?.data;
  const details = body?.details ?? error?.details;
  const items = Array.isArray(details?.details)
    ? details.details
    : Array.isArray(details)
      ? details
      : [];
  return items
    .map((item) =>
      item?.path
        ? `${item.path}: ${item.message}`
        : item?.message || String(item),
    )
    .filter(Boolean);
}

function getErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "The landing page could not be saved."
  );
}

function EditorError({ title, message, details = [] }) {
  if (!message && !details.length) return null;

  return (
    <Alert variant="destructive">
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>
        {message ? <p>{message}</p> : null}
        {details.length ? (
          <ul className="list-disc pl-4">
            {details.map((detail, index) => (
              <li key={`${detail}-${index}`}>{detail}</li>
            ))}
          </ul>
        ) : null}
      </AlertDescription>
    </Alert>
  );
}

function LandingPageEditorLoading() {
  return (
    <div className="flex flex-col gap-5" aria-label="Loading landing page editor">
      <Skeleton className="h-16 w-full rounded-xl" />
      <Skeleton className="h-56 w-full rounded-xl" />
      <div className="grid gap-5 xl:grid-cols-[280px_minmax(0,1fr)]">
        <Skeleton className="h-80 rounded-xl" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    </div>
  );
}

export function LandingPageEditorPage() {
  const { event, eventId } = useOutletContext();
  const landingPageQuery = useLandingPage(eventId);
  const updateTheme = useUpdateLandingPageTheme(eventId);
  const replaceSections = useReplaceLandingPageSections(eventId);
  const updateSection = useUpdateLandingPageSection(eventId);
  const uploadImage = useUploadLandingPageImage(eventId);
  const responseLandingPage = landingPageQuery.data?.data?.landingPage;

  const [loadedEventId, setLoadedEventId] = useState(null);
  const [savedLandingPage, setSavedLandingPage] = useState(null);
  const [template, setTemplate] = useState("classic");
  const [theme, setTheme] = useState(null);
  const [sections, setSections] = useState([]);
  const [activeSectionKey, setActiveSectionKey] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [themeErrors, setThemeErrors] = useState([]);
  const [sectionErrors, setSectionErrors] = useState([]);
  const [themeSaveError, setThemeSaveError] = useState(null);
  const [sectionSaveError, setSectionSaveError] = useState(null);

  useEffect(() => {
    if (
      !eventId ||
      !responseLandingPage ||
      loadedEventId === eventId
    ) {
      return;
    }

    const nextSections = cloneLandingPageSections(
      responseLandingPage.sections || [],
    );
    setSavedLandingPage(responseLandingPage);
    setTemplate(responseLandingPage.template || "classic");
    setTheme({ ...(responseLandingPage.theme || {}) });
    setSections(nextSections);
    setActiveSectionKey(
      nextSections[0] ? getLandingPageSectionKey(nextSections[0]) : null,
    );
    setLoadedEventId(eventId);
    setThemeErrors([]);
    setSectionErrors([]);
    setThemeSaveError(null);
    setSectionSaveError(null);
  }, [eventId, loadedEventId, responseLandingPage]);

  const isReady = loadedEventId === eventId && Boolean(savedLandingPage);
  const isReadOnly = event.status === "cancelled";
  const activeSection = sections.find(
    (section) => getLandingPageSectionKey(section) === activeSectionKey,
  );
  const designDirty =
    isReady &&
    (template !== savedLandingPage.template ||
      ["primaryColor", "backgroundColor", "textColor", "fontFamily"].some(
        (key) => theme?.[key] !== savedLandingPage.theme?.[key],
      ));
  const sectionsDirty =
    isReady &&
    !areLandingPageSectionsEqual(sections, savedLandingPage.sections || []);
  const designPreview = useMemo(
    () =>
      savedLandingPage
        ? {
            ...savedLandingPage,
            template,
            theme: theme || savedLandingPage.theme,
            sections,
          }
        : null,
    [savedLandingPage, sections, template, theme],
  );
  const isSectionSaving = replaceSections.isPending || updateSection.isPending;
  const sectionControlsDisabled =
    isReadOnly || isSectionSaving || uploadImage.isPending;

  async function saveDesign() {
    const errors = validateLandingPageTheme(theme);
    setThemeErrors(errors);
    setThemeSaveError(null);
    if (errors.length || !savedLandingPage) return;

    const payload = {};
    if (template !== savedLandingPage.template) payload.template = template;
    const themeChanges = Object.fromEntries(
      ["primaryColor", "backgroundColor", "textColor", "fontFamily"]
        .filter((key) => theme[key] !== savedLandingPage.theme?.[key])
        .map((key) => [key, theme[key]]),
    );
    if (Object.keys(themeChanges).length) payload.theme = themeChanges;
    if (!Object.keys(payload).length) return;

    try {
      const response = await updateTheme.mutateAsync(payload);
      const updated = response?.data?.landingPage;
      if (!updated) throw new Error("The server returned no updated landing page.");
      setSavedLandingPage(updated);
      setTemplate(updated.template);
      setTheme({ ...updated.theme });
      toast.success("Landing page design saved.");
    } catch (error) {
      setThemeSaveError({
        message: getErrorMessage(error),
        details: getErrorDetails(error),
      });
    }
  }

  async function saveSections() {
    const errors = validateLandingPageSections(sections, event.status);
    setSectionErrors(errors);
    setSectionSaveError(null);
    if (errors.length) return;

    try {
      const response = await replaceSections.mutateAsync(
        toLandingPageSectionsPayload(sections),
      );
      const updated = response?.data?.landingPage;
      if (!updated) throw new Error("The server returned no updated sections.");
      const updatedSections = cloneLandingPageSections(updated.sections || []);
      setSavedLandingPage(updated);
      setSections(updatedSections);
      setActiveSectionKey((current) =>
        updatedSections.some(
          (section) => getLandingPageSectionKey(section) === current,
        )
          ? current
          : updatedSections[0]
            ? getLandingPageSectionKey(updatedSections[0])
            : null,
      );
      setSectionErrors([]);
      toast.success("Landing page content saved.");
    } catch (error) {
      setSectionSaveError({
        message: getErrorMessage(error),
        details: getErrorDetails(error),
      });
    }
  }

  function updateSectionData(sectionKey, data) {
    setSectionErrors([]);
    setSectionSaveError(null);
    setSections((current) =>
      current.map((section) =>
        getLandingPageSectionKey(section) === sectionKey
          ? { ...section, data }
          : section,
      ),
    );
  }

  function addSection(type) {
    const section = createLandingPageSection(type);
    setSections((current) => [...current, section]);
    setActiveSectionKey(getLandingPageSectionKey(section));
    setSectionErrors([]);
    setSectionSaveError(null);
  }

  function removeSection(sectionKey) {
    const index = sections.findIndex(
      (section) => getLandingPageSectionKey(section) === sectionKey,
    );
    if (index < 0) return;
    const nextSections = sections.filter(
      (section) => getLandingPageSectionKey(section) !== sectionKey,
    );
    const nextActive =
      nextSections[Math.min(index, nextSections.length - 1)] || null;
    setSections(nextSections);
    setActiveSectionKey(
      nextActive ? getLandingPageSectionKey(nextActive) : null,
    );
    setSectionErrors([]);
    setSectionSaveError(null);
  }

  function moveSection(index, direction) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= sections.length) return;
    setSections((current) => {
      const next = [...current];
      [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
      return next;
    });
    setSectionErrors([]);
    setSectionSaveError(null);
  }

  function updateThemeDraft(nextTheme) {
    setTheme(nextTheme);
    setThemeErrors([]);
    setThemeSaveError(null);
  }

  function selectTemplate(nextTemplate) {
    setTemplate(nextTemplate);
    setThemeErrors([]);
    setThemeSaveError(null);
  }

  async function toggleSection(section, enabled) {
    setSectionSaveError(null);
    setSectionErrors([]);

    if (section.id && !sectionsDirty) {
      try {
        const response = await updateSection.mutateAsync({
          sectionId: section.id,
          payload: { enabled },
        });
        const savedSection = response?.data?.section;
        if (!savedSection) throw new Error("The server returned no updated section.");

        setSections((current) =>
          current.map((item) =>
            item.id === section.id ? { ...item, enabled: savedSection.enabled } : item,
          ),
        );
        setSavedLandingPage((current) =>
          current
            ? {
                ...current,
                sections: current.sections.map((item) =>
                  item.id === section.id
                    ? { ...item, enabled: savedSection.enabled }
                    : item,
                ),
              }
            : current,
        );
        toast.success(
          enabled ? "Section is now visible." : "Section is now hidden.",
        );
      } catch (error) {
        setSectionSaveError({
          message: getErrorMessage(error),
          details: getErrorDetails(error),
        });
      }
      return;
    }

    const key = getLandingPageSectionKey(section);
    setSections((current) =>
      current.map((item) =>
        getLandingPageSectionKey(item) === key ? { ...item, enabled } : item,
      ),
    );
  }

  async function uploadSectionImage(file, onProgress) {
    const response = await uploadImage.mutateAsync({
      file,
      onUploadProgress: (progressEvent) => {
        const total = progressEvent.total;
        onProgress(total ? Math.round((progressEvent.loaded / total) * 100) : 0);
      },
    });
    const url = response?.data?.url;
    if (!url) throw new Error("The image upload response did not include a URL.");
    return url;
  }

  if (landingPageQuery.isLoading || (!isReady && !landingPageQuery.isError)) {
    return <LandingPageEditorLoading />;
  }

  if (!isReady) {
    return (
      <EditorError
        title="Landing page configuration is unavailable"
        message={getErrorMessage(landingPageQuery.error)}
        details={getErrorDetails(landingPageQuery.error)}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col justify-between gap-4 border-b pb-5 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2">
          <Badge variant="outline" className="w-fit gap-1.5">
            <Globe2 aria-hidden="true" className="size-3.5" />
            Public experience
          </Badge>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Landing page
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
              Choose a template, shape your event story, and preview the public
              page before sharing it.
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => setPreviewOpen(true)}
        >
          <Eye data-icon="inline-start" />
          Preview page
        </Button>
      </header>

      {isReadOnly ? (
        <Alert variant="destructive">
          <AlertTitle>This event is read-only</AlertTitle>
          <AlertDescription>
            Landing page settings cannot be changed for cancelled events.
          </AlertDescription>
        </Alert>
      ) : null}

      <section className="flex flex-col gap-5">
        <TemplatePicker
          event={event}
          value={template}
          savedValue={savedLandingPage.template}
          onChange={selectTemplate}
          disabled={isReadOnly || updateTheme.isPending}
        />
        <LandingPageThemeEditor
          theme={theme || savedLandingPage.theme}
          onChange={updateThemeDraft}
          disabled={isReadOnly || updateTheme.isPending}
        />
        <EditorError
          title="Review your page style"
          message={themeSaveError?.message}
          details={[...themeErrors, ...(themeSaveError?.details || [])]}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Palette aria-hidden="true" className="size-4" />
            {designDirty ? "Unsaved design changes" : "Design is up to date"}
          </p>
          <Button
            type="button"
            disabled={isReadOnly || !designDirty || updateTheme.isPending}
            onClick={saveDesign}
          >
            {updateTheme.isPending ? (
              <Spinner data-icon="inline-start" />
            ) : (
              <Save data-icon="inline-start" />
            )}
            {updateTheme.isPending ? "Saving design..." : "Save design"}
          </Button>
        </div>
      </section>

      <section className="flex flex-col gap-4 border-t pt-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              <Sparkles aria-hidden="true" className="size-3.5" />
              Content builder
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight">
              Build your event story
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Add, edit, reorder, and hide sections without changing event
              registration data.
            </p>
          </div>
          <Button
            type="button"
            disabled={
              isReadOnly ||
              !sectionsDirty ||
              isSectionSaving ||
              uploadImage.isPending
            }
            onClick={saveSections}
          >
            {replaceSections.isPending ? (
              <Spinner data-icon="inline-start" />
            ) : (
              <Save data-icon="inline-start" />
            )}
            {replaceSections.isPending ? "Saving content..." : "Save content"}
          </Button>
        </div>

        <EditorError
          title="Review your page content"
          message={sectionSaveError?.message}
          details={[...sectionErrors, ...(sectionSaveError?.details || [])]}
        />

        <div className="grid items-start gap-5 xl:grid-cols-[minmax(260px,0.78fr)_minmax(0,1.72fr)]">
          <LandingPageSectionList
            sections={sections}
            activeSectionKey={activeSectionKey}
            onSelect={setActiveSectionKey}
            onMove={moveSection}
            onToggle={toggleSection}
            onAdd={addSection}
            disabled={sectionControlsDisabled}
            togglePending={updateSection.isPending}
          />
          {activeSection ? (
            <LandingPageSectionFields
              section={activeSection}
              disabled={sectionControlsDisabled}
              onChange={(data) =>
                updateSectionData(
                  getLandingPageSectionKey(activeSection),
                  data,
                )
              }
              onRemove={() =>
                removeSection(getLandingPageSectionKey(activeSection))
              }
              onUploadImage={uploadSectionImage}
            />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Select a section to edit</CardTitle>
                <CardDescription>
                  Choose a section from the list or add a new one to start
                  building your page.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Section order and visibility are reflected in the page preview.
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      <LandingPagePreviewDialog
        event={event}
        landingPage={designPreview}
        open={previewOpen}
        onOpenChange={setPreviewOpen}
      />
    </div>
  );
}
