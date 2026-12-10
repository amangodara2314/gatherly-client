import { useId, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../../ui/alert-dialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "../../ui/field";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { ImageUploadField } from "./ImageUploadField";
import { LANDING_PAGE_SECTIONS } from "../../../lib/landingPageEditor";

function TextInputField({
  label,
  description,
  value,
  onChange,
  maxLength,
  type = "text",
  disabled,
  placeholder,
}) {
  const id = useId();

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        id={id}
        type={type}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        maxLength={maxLength}
        disabled={disabled}
        placeholder={placeholder}
      />
      <FieldDescription>{description}</FieldDescription>
    </Field>
  );
}

function TextAreaField({
  label,
  description,
  value,
  onChange,
  maxLength,
  disabled,
  rows = 4,
}) {
  const id = useId();

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Textarea
        id={id}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        maxLength={maxLength}
        disabled={disabled}
        rows={rows}
      />
      <FieldDescription>{description}</FieldDescription>
    </Field>
  );
}

function SectionTitleField({ section, onChange, disabled }) {
  if (section.type === "hero") return null;
  return (
    <TextInputField
      label="Section heading"
      description="The heading visitors see above this section."
      value={section.data.title}
      onChange={(title) => onChange({ ...section.data, title })}
      maxLength={80}
      disabled={disabled}
    />
  );
}

const ITEM_FIELDS = {
  highlights: [
    {
      key: "title",
      label: "Highlight title",
      description: "A short, specific reason to attend.",
      maxLength: 80,
      required: true,
    },
    {
      key: "description",
      label: "Description",
      description: "Add useful context in one or two sentences.",
      maxLength: 300,
      multiline: true,
    },
  ],
  schedule: [
    {
      key: "time",
      label: "Time",
      description: "For example, 10:30 AM or 13:00.",
      maxLength: 40,
    },
    {
      key: "title",
      label: "Agenda item",
      description: "Name the talk, session, or activity.",
      maxLength: 120,
      required: true,
    },
    {
      key: "description",
      label: "Description",
      description: "Optional details about this agenda item.",
      maxLength: 500,
      multiline: true,
    },
  ],
  speakers: [
    {
      key: "name",
      label: "Speaker name",
      description: "Use the name guests should recognize.",
      maxLength: 100,
      required: true,
    },
    {
      key: "role",
      label: "Role or organization",
      description: "Add a title, role, or organization.",
      maxLength: 100,
    },
    {
      key: "bio",
      label: "Biography",
      description: "A short introduction to the speaker.",
      maxLength: 500,
      multiline: true,
    },
  ],
  sponsors: [
    {
      key: "name",
      label: "Sponsor name",
      description: "Use the sponsor's public-facing name.",
      maxLength: 100,
      required: true,
    },
    {
      key: "tier",
      label: "Sponsorship tier",
      description: "Optional tier such as Gold or Community.",
      maxLength: 40,
    },
    {
      key: "websiteUrl",
      label: "Website",
      description: "Optional link to the sponsor's website.",
      maxLength: 500,
      type: "url",
    },
  ],
  faqs: [
    {
      key: "question",
      label: "Question",
      description: "A question attendees commonly ask.",
      maxLength: 200,
      required: true,
    },
    {
      key: "answer",
      label: "Answer",
      description: "Provide a clear and complete answer.",
      maxLength: 1000,
      required: true,
      multiline: true,
    },
  ],
};

const ITEM_LIMITS = {
  highlights: 12,
  schedule: 40,
  speakers: 30,
  sponsors: 30,
  faqs: 20,
};

const ITEM_DEFAULTS = {
  highlights: { title: "", description: "" },
  schedule: { time: "", title: "", description: "" },
  speakers: { name: "", role: "", bio: "", photoUrl: null },
  sponsors: { name: "", tier: "", logoUrl: null, websiteUrl: "" },
  faqs: { question: "", answer: "" },
};

function ArrayItemsEditor({
  section,
  disabled,
  onChange,
  onUploadImage,
}) {
  const { type } = section;
  const items = Array.isArray(section.data.items) ? section.data.items : [];
  const limit = ITEM_LIMITS[type];
  const fields = ITEM_FIELDS[type];

  function updateItem(index, key, value) {
    onChange({
      ...section.data,
      items: items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item,
      ),
    });
  }

  function removeItem(index) {
    onChange({
      ...section.data,
      items: items.filter((_, itemIndex) => itemIndex !== index),
    });
  }

  function addItem() {
    onChange({
      ...section.data,
      items: [...items, { ...ITEM_DEFAULTS[type] }],
    });
  }

  return (
    <div className="flex flex-col gap-4">
      {items.map((item, index) => (
        <div
          key={`${type}-${index}`}
          className="flex flex-col gap-4 rounded-xl border bg-muted/10 p-4"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium">
              {type === "faqs" ? `Question ${index + 1}` : `Item ${index + 1}`}
            </p>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={`Remove ${type} item ${index + 1}`}
              disabled={disabled}
              onClick={() => removeItem(index)}
            >
              <Trash2 data-icon="inline-start" />
            </Button>
          </div>
          <FieldGroup className="grid gap-4 md:grid-cols-2">
            {fields.map((field) => {
              const commonProps = {
                key: field.key,
                label: field.label,
                description: field.required
                  ? `${field.description} Required.`
                  : field.description,
                value: item[field.key],
                maxLength: field.maxLength,
                disabled,
                onChange: (value) => updateItem(index, field.key, value),
              };

              return field.multiline ? (
                <TextAreaField
                  {...commonProps}
                  rows={field.key === "answer" ? 4 : 3}
                />
              ) : (
                <TextInputField
                  {...commonProps}
                  type={field.type || "text"}
                />
              );
            })}
            {type === "speakers" ? (
              <ImageUploadField
                label="Speaker photo"
                description="A clear portrait helps attendees recognize the speaker."
                value={item.photoUrl}
                disabled={disabled}
                onChange={(value) => updateItem(index, "photoUrl", value)}
                onUploadImage={onUploadImage}
              />
            ) : null}
            {type === "sponsors" ? (
              <ImageUploadField
                label="Sponsor logo"
                description="Use a transparent or high-contrast logo where possible."
                value={item.logoUrl}
                disabled={disabled}
                onChange={(value) => updateItem(index, "logoUrl", value)}
                onUploadImage={onUploadImage}
              />
            ) : null}
          </FieldGroup>
        </div>
      ))}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          {items.length} of {limit} items
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled || items.length >= limit}
          onClick={addItem}
        >
          <Plus data-icon="inline-start" />
          Add {type === "faqs" ? "question" : "item"}
        </Button>
      </div>
    </div>
  );
}

function SectionSpecificFields({
  section,
  onChange,
  disabled,
  onUploadImage,
}) {
  const data = section.data || {};
  const update = (key, value) => onChange({ ...data, [key]: value });

  if (ITEM_FIELDS[section.type]) {
    return (
      <ArrayItemsEditor
        section={{ ...section, data }}
        disabled={disabled}
        onChange={onChange}
        onUploadImage={onUploadImage}
      />
    );
  }

  if (section.type === "hero") {
    return (
      <FieldGroup>
        <TextInputField
          label="Hero heading"
          description="The main headline at the top of the event page. Required when the event is published."
          value={data.heading}
          onChange={(value) => update("heading", value)}
          maxLength={150}
          disabled={disabled}
        />
        <TextAreaField
          label="Supporting text"
          description="A concise introduction that explains why this event matters."
          value={data.subheading}
          onChange={(value) => update("subheading", value)}
          maxLength={300}
          disabled={disabled}
          rows={3}
        />
        <TextInputField
          label="Primary button label"
          description="The button links to the registration area."
          value={data.ctaText}
          onChange={(value) => update("ctaText", value)}
          maxLength={40}
          disabled={disabled}
          placeholder="Register now"
        />
      </FieldGroup>
    );
  }

  if (section.type === "about") {
    return (
      <TextAreaField
        label="About this event"
        description="Describe the event, its audience, and what attendees will take away."
        value={data.body}
        onChange={(value) => update("body", value)}
        maxLength={5000}
        disabled={disabled}
        rows={8}
      />
    );
  }

  if (section.type === "venue") {
    return (
      <FieldGroup>
        <TextInputField
          label="Address"
          description="Provide the venue address or online access information."
          value={data.address}
          onChange={(value) => update("address", value)}
          maxLength={300}
          disabled={disabled}
        />
        <TextInputField
          label="Map link"
          description="Optional HTTP(S) link to a map or directions page."
          value={data.mapLink}
          onChange={(value) => update("mapLink", value)}
          maxLength={500}
          type="url"
          disabled={disabled}
          placeholder="https://"
        />
        <TextAreaField
          label="Directions"
          description="Share arrival instructions, parking details, or transit advice."
          value={data.directions}
          onChange={(value) => update("directions", value)}
          maxLength={1000}
          disabled={disabled}
          rows={4}
        />
      </FieldGroup>
    );
  }

  if (section.type === "contact") {
    return (
      <FieldGroup className="grid gap-4 md:grid-cols-2">
        <TextInputField
          label="Contact email"
          description="An email address attendees can use for questions."
          value={data.email}
          onChange={(value) => update("email", value)}
          maxLength={254}
          type="email"
          disabled={disabled}
          placeholder="events@example.com"
        />
        <TextInputField
          label="Contact phone"
          description="Optional phone number for event-related enquiries."
          value={data.phone}
          onChange={(value) => update("phone", value)}
          maxLength={30}
          type="tel"
          disabled={disabled}
        />
        <div className="md:col-span-2">
          <TextAreaField
            label="Contact note"
            description="Add context about response times or the best way to get help."
            value={data.note}
            onChange={(value) => update("note", value)}
            maxLength={500}
            disabled={disabled}
            rows={3}
          />
        </div>
      </FieldGroup>
    );
  }

  return null;
}

export function LandingPageSectionFields({
  section,
  disabled,
  onChange,
  onRemove,
  onUploadImage,
}) {
  const [removeOpen, setRemoveOpen] = useState(false);
  const sectionInfo = LANDING_PAGE_SECTIONS.find(
    (item) => item.type === section.type,
  );
  const data = section.data || {};

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1.5">
          <CardTitle>{sectionInfo?.name || "Section content"}</CardTitle>
          <CardDescription>
            {sectionInfo?.description ||
              "Update the content displayed in this section."}
          </CardDescription>
        </div>
        {section.type !== "hero" ? (
          <AlertDialog open={removeOpen} onOpenChange={setRemoveOpen}>
            <AlertDialogTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={disabled}
                />
              }
            >
              <Trash2 data-icon="inline-start" />
              Remove section
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Remove this section?</AlertDialogTitle>
                <AlertDialogDescription>
                  {sectionInfo?.name || "This section"} will be removed from
                  your draft page when you save content changes.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep section</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={() => {
                    onRemove();
                    setRemoveOpen(false);
                  }}
                >
                  Remove section
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ) : null}
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <FieldGroup>
          <SectionTitleField
            section={{ ...section, data }}
            onChange={onChange}
            disabled={disabled}
          />
          <SectionSpecificFields
            section={{ ...section, data }}
            onChange={onChange}
            disabled={disabled}
            onUploadImage={onUploadImage}
          />
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
