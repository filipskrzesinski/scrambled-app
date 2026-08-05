"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Badge } from "@/ui/components/Badge";
import { Button } from "@/ui/components/Button";
import { IconButton } from "@/ui/components/IconButton";
import { PageHeader } from "@/ui/components/PageHeader";
import { Select } from "@/ui/components/Select";
import { Switch } from "@/ui/components/Switch";
import { TextArea } from "@/ui/components/TextArea";
import { TextField } from "@/ui/components/TextField";
import { FeatherArrowLeft } from "@subframe/core";
import { FeatherTrash2 } from "@subframe/core";
import { FeatherUpload } from "@subframe/core";
import { FeatherStar } from "@subframe/core";
import { FeatherPlus } from "@subframe/core";
import { FeatherCheck } from "@subframe/core";
import { FeatherX } from "@subframe/core";
import { FeatherClock } from "@subframe/core";
import { FeatherStore } from "@subframe/core";
import { FeatherBell } from "@subframe/core";
import { FeatherUser } from "@subframe/core";
import { FeatherImage } from "@subframe/core";
import { FeatherAlertTriangle } from "@subframe/core";
import {
  RESTAURANT_NAME,
  RESTAURANT_ADDRESS,
  RESTAURANT_IMAGE_URL,
} from "@/src/lib/data";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

type GalleryPhoto = { id: string; url: string };

const INITIAL_GALLERY: GalleryPhoto[] = [
  { id: "cover", url: RESTAURANT_IMAGE_URL },
  {
    id: "g1",
    url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
  },
  {
    id: "g2",
    url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80",
  },
  {
    id: "g3",
    url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
  },
  {
    id: "g4",
    url: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=400&q=80",
  },
  {
    id: "g5",
    url: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=400&q=80",
  },
];

type ReviewPhoto = {
  id: string;
  url: string;
  guestName: string;
  date: string;
  rating: number;
  status: "pending" | "approved";
};

const INITIAL_REVIEW_PHOTOS: ReviewPhoto[] = [
  {
    id: "r1",
    url: "https://images.unsplash.com/photo-1533777324565-a040eb52facd?w=400&q=80",
    guestName: "Sarah Mitchell",
    date: "Jul 9, 2026",
    rating: 5,
    status: "pending",
  },
  {
    id: "r2",
    url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
    guestName: "James Rodriguez",
    date: "Jul 8, 2026",
    rating: 4,
    status: "approved",
  },
  {
    id: "r3",
    url: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?w=400&q=80",
    guestName: "Emily Chen",
    date: "Jul 6, 2026",
    rating: 5,
    status: "pending",
  },
  {
    id: "r4",
    url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80",
    guestName: "Michael Thompson",
    date: "Jul 3, 2026",
    rating: 3,
    status: "pending",
  },
  {
    id: "r5",
    url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=400&q=80",
    guestName: "Jessica Williams",
    date: "Jun 30, 2026",
    rating: 5,
    status: "approved",
  },
  {
    id: "r6",
    url: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80",
    guestName: "David Park",
    date: "Jun 28, 2026",
    rating: 4,
    status: "pending",
  },
];

type DayHours = { open: string; close: string; enabled: boolean };

const DEFAULT_HOURS: Record<string, DayHours> = {
  Monday: { open: "5:00 PM", close: "11:00 PM", enabled: true },
  Tuesday: { open: "5:00 PM", close: "11:00 PM", enabled: true },
  Wednesday: { open: "5:00 PM", close: "11:00 PM", enabled: true },
  Thursday: { open: "5:00 PM", close: "12:00 AM", enabled: true },
  Friday: { open: "5:00 PM", close: "1:00 AM", enabled: true },
  Saturday: { open: "11:00 AM", close: "1:00 AM", enabled: true },
  Sunday: { open: "", close: "", enabled: false },
};

const NOTIFICATION_ITEMS = [
  {
    id: "reservations",
    label: "New reservations",
    description: "Get notified the moment a booking comes in.",
    default: true,
  },
  {
    id: "reviews",
    label: "Guest reviews",
    description: "Know when a guest leaves feedback after dining.",
    default: true,
  },
  {
    id: "summary",
    label: "Daily summary email",
    description: "A recap of covers, revenue, and no-shows each night.",
    default: false,
  },
  {
    id: "inventory",
    label: "Low inventory alerts",
    description: "Warn me when key ingredients run low.",
    default: true,
  },
] as const;

const SECTIONS = [
  { id: "profile", label: "Restaurant profile" },
  { id: "hours", label: "Hours" },
  { id: "notifications", label: "Notifications" },
  { id: "account", label: "Account" },
  { id: "reviews", label: "Review photos" },
  { id: "danger", label: "Danger zone" },
] as const;

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-body-bold font-body-bold text-primary-text">
      {children}
    </span>
  );
}

function SectionHeader({
  icon,
  title,
  subtitle,
  tone = "default",
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  tone?: "default" | "danger";
}) {
  const titleColor = tone === "danger" ? "text-error-700" : "text-primary-text";
  return (
    <div className="flex w-full flex-col items-start gap-1">
      <div className="flex items-center gap-2">
        <span className={`flex items-center text-[18px] ${titleColor}`}>
          {icon}
        </span>
        <span className={`text-heading-3 font-heading-3 ${titleColor}`}>
          {title}
        </span>
      </div>
      <span className="text-support font-support text-subtext-color">
        {subtitle}
      </span>
    </div>
  );
}

function Divider() {
  return <div className="flex h-px w-full flex-none items-start bg-neutral-border" />;
}

export default function SettingsPage() {
  const [name, setName] = useState(RESTAURANT_NAME);
  const [address, setAddress] = useState(RESTAURANT_ADDRESS);
  const [phone, setPhone] = useState("(415) 555-0199");
  const [description, setDescription] = useState(
    "Levantine cooking with a wood-fired hearth, natural wine, and a warm neighborhood room in Tribeca."
  );
  const [hours, setHours] = useState<Record<string, DayHours>>(DEFAULT_HOURS);
  const [notifications, setNotifications] = useState<Record<string, boolean>>(
    Object.fromEntries(NOTIFICATION_ITEMS.map((n) => [n.id, n.default]))
  );
  const [ownerName, setOwnerName] = useState("Rima Haidar");
  const [email, setEmail] = useState("rima@beitrima.com");
  const [timezone, setTimezone] = useState("et");

  const [tags, setTags] = useState<string[]>([
    "Levantine",
    "Mediterranean",
    "Wood-fired",
    "Natural wine",
  ]);
  const [tagInput, setTagInput] = useState("");

  const addTag = (raw: string) => {
    const tag = raw.trim();
    if (!tag) return;
    setTags((prev) =>
      prev.some((t) => t.toLowerCase() === tag.toLowerCase())
        ? prev
        : [...prev, tag]
    );
  };

  const removeTag = (tag: string) =>
    setTags((prev) => prev.filter((t) => t !== tag));

  const SUGGESTED_TAGS = [
    "Outdoor seating",
    "Vegetarian-friendly",
    "Cocktails",
    "Brunch",
  ];
  const availableSuggestions = SUGGESTED_TAGS.filter(
    (s) => !tags.some((t) => t.toLowerCase() === s.toLowerCase())
  );

  const [gallery, setGallery] = useState<GalleryPhoto[]>(INITIAL_GALLERY);
  const [coverId, setCoverId] = useState<string>(INITIAL_GALLERY[0].id);
  const addInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const coverPhoto = gallery.find((p) => p.id === coverId) ?? gallery[0];

  const updateDay = (day: string, patch: Partial<DayHours>) =>
    setHours((prev) => ({ ...prev, [day]: { ...prev[day], ...patch } }));

  const filesToPhotos = (files: FileList | null): GalleryPhoto[] =>
    Array.from(files ?? []).map((file) => ({
      id:
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${file.name}`,
      url: URL.createObjectURL(file),
    }));

  const handleAddPhotos = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newPhotos = filesToPhotos(event.target.files);
    if (newPhotos.length > 0) {
      setGallery((prev) => [...prev, ...newPhotos]);
    }
    event.target.value = "";
  };

  const handleChangeCover = (event: React.ChangeEvent<HTMLInputElement>) => {
    const [newPhoto] = filesToPhotos(event.target.files);
    if (newPhoto) {
      setGallery((prev) => [newPhoto, ...prev]);
      setCoverId(newPhoto.id);
    }
    event.target.value = "";
  };

  const handleRemovePhoto = (id: string) => {
    setGallery((prev) => {
      const next = prev.filter((p) => p.id !== id);
      if (id === coverId) {
        setCoverId(next[0]?.id ?? "");
      }
      return next;
    });
  };

  const [reviewPhotos, setReviewPhotos] = useState<ReviewPhoto[]>(
    INITIAL_REVIEW_PHOTOS
  );

  const pendingReviewCount = reviewPhotos.filter(
    (p) => p.status === "pending"
  ).length;

  const toggleReviewApproval = (id: string) =>
    setReviewPhotos((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "approved" ? "pending" : "approved" }
          : p
      )
    );

  const removeReviewPhoto = (id: string) =>
    setReviewPhotos((prev) => prev.filter((p) => p.id !== id));

  const [activeSection, setActiveSection] = useState<string>(SECTIONS[0].id);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="flex h-full w-full flex-col items-start overflow-hidden bg-base-background">
      <PageHeader
        leftSlot={
          <Link href="/">
            <IconButton
              variant="tertiary"
              icon={<FeatherArrowLeft />}
              onClick={(event: React.MouseEvent<HTMLButtonElement>) => {}}
            />
          </Link>
        }
        title="Settings"
        rightSlot={
          <Button
            variant="primary"
            onClick={(event: React.MouseEvent<HTMLButtonElement>) => {}}
          >
            Save
          </Button>
        }
      />
      <div className="flex w-full grow shrink-0 basis-0 justify-center gap-8 px-6 py-6 overflow-auto mobile:px-4 mobile:py-4">
        <nav className="sticky top-0 flex w-56 flex-none flex-col items-stretch gap-1 self-start mobile:hidden">
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(section.id)}
              className={`flex w-full items-center rounded-lg px-3 py-2 text-left text-body-bold font-body-bold transition-colors hover:bg-neutral-100 ${
                activeSection === section.id ? "bg-neutral-100" : ""
              } ${
                section.id === "danger"
                  ? "text-error-700"
                  : activeSection === section.id
                    ? "text-primary-text"
                    : "text-secondary-text hover:text-primary-text"
              }`}
            >
              {section.label}
            </button>
          ))}
        </nav>
        <div className="flex w-full max-w-[768px] flex-col items-start gap-6">
          {/* Restaurant profile */}
          <div
            id="profile"
            className="flex w-full scroll-mt-6 flex-col items-start gap-6 rounded-2xl bg-primary-background p-8 mobile:px-4 mobile:py-4"
          >
            <SectionHeader
              icon={<FeatherStore />}
              title="Restaurant profile"
              subtitle="Photos and info"
            />
            <div className="flex w-full flex-col items-start gap-4">
              <input
                ref={coverInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleChangeCover}
              />
              <input
                ref={addInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleAddPhotos}
              />
              {coverPhoto && (
                <div className="relative flex h-40 w-full flex-none items-start overflow-hidden rounded-lg">
                  <img
                    className="grow shrink-0 basis-0 self-stretch object-cover"
                    src={coverPhoto.url}
                    alt={`${name} cover`}
                  />
                  <button
                    type="button"
                    onClick={() => coverInputRef.current?.click()}
                    className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-neutral-900/70 px-3 py-1.5 hover:bg-neutral-900/80"
                  >
                    <FeatherUpload className="text-caption font-caption text-white" />
                    <span className="text-caption-bold font-caption-bold text-white">
                      Change cover
                    </span>
                  </button>
                </div>
              )}
              <span className="text-body-bold font-body-bold text-primary-text">
                Gallery photos
              </span>
              <div className="flex w-full flex-wrap items-start gap-3">
                {gallery.map((photo) => {
                  const isCover = photo.id === coverId;
                  return (
                    <div
                      key={photo.id}
                      className={`group/thumb relative flex h-[88px] w-[88px] items-start overflow-hidden rounded-lg ${
                        isCover ? "ring-2 ring-brand-600 ring-offset-2" : ""
                      }`}
                    >
                      <img
                        className="grow shrink-0 basis-0 self-stretch object-cover"
                        src={photo.url}
                        alt=""
                      />
                      <button
                        type="button"
                        onClick={() => setCoverId(photo.id)}
                        aria-label={isCover ? "Cover photo" : "Set as cover"}
                        className={`absolute left-1.5 top-1.5 flex h-6 w-6 flex-none items-center justify-center rounded-full opacity-0 transition-opacity group-hover/thumb:opacity-100 ${
                          isCover
                            ? "bg-brand-600"
                            : "bg-neutral-900/60 hover:bg-neutral-900/80"
                        }`}
                      >
                        <FeatherStar
                          className={`text-caption font-caption ${
                            isCover ? "text-white" : "text-white/80"
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(photo.id)}
                        aria-label="Remove photo"
                        className="absolute right-1.5 top-1.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-neutral-900/70 opacity-0 transition-opacity hover:bg-neutral-900/90 group-hover/thumb:opacity-100"
                      >
                        <FeatherTrash2 className="text-caption font-caption text-white" />
                      </button>
                    </div>
                  );
                })}
                <button
                  type="button"
                  onClick={() => addInputRef.current?.click()}
                  className="flex h-[88px] w-[88px] flex-none flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-neutral-border text-subtext-color hover:border-brand-600 hover:text-brand-600"
                >
                  <FeatherPlus className="text-heading-3 font-heading-3" />
                  <span className="text-caption font-caption">Add</span>
                </button>
              </div>
            </div>
            <div className="flex w-full flex-col items-start gap-4">
              <div className="flex w-full flex-col items-start gap-1.5">
                <FieldLabel>Restaurant name</FieldLabel>
                <TextField className="h-9 w-full flex-none">
                  <TextField.Input
                    placeholder="Beit Rima"
                    value={name}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                      setName(event.target.value)
                    }
                  />
                </TextField>
              </div>
              <div className="flex w-full flex-col items-start gap-1.5">
                <FieldLabel>Address</FieldLabel>
                <TextField className="h-9 w-full flex-none">
                  <TextField.Input
                    placeholder="138 Church St."
                    value={address}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                      setAddress(event.target.value)
                    }
                  />
                </TextField>
              </div>
              <div className="flex w-full flex-col items-start gap-1.5">
                <FieldLabel>Phone</FieldLabel>
                <TextField className="h-9 w-full flex-none">
                  <TextField.Input
                    placeholder="(415) 555-0199"
                    value={phone}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                      setPhone(event.target.value)
                    }
                  />
                </TextField>
              </div>
              <div className="flex w-full flex-col items-start gap-1.5">
                <FieldLabel>Short description</FieldLabel>
                <TextArea className="w-full">
                  <TextArea.Input
                    placeholder="Tell guests about your restaurant..."
                    value={description}
                    onChange={(
                      event: React.ChangeEvent<HTMLTextAreaElement>
                    ) => setDescription(event.target.value)}
                  />
                </TextArea>
              </div>
              <div className="flex w-full flex-col items-start gap-1.5">
                <div className="flex w-full flex-col items-start gap-0.5">
                  <FieldLabel>Tags</FieldLabel>
                  <span className="text-caption font-caption text-secondary-text">
                    Help guests find you — add cuisine, features, and dietary
                    labels.
                  </span>
                </div>
                <div className="flex min-h-[36px] w-full flex-wrap items-center gap-2 rounded-md border border-solid border-neutral-border bg-white px-2 py-1.5">
                  {tags.map((tag) => (
                    <div
                      key={tag}
                      className="flex items-center gap-1 rounded-full bg-neutral-200 pl-2.5 pr-1.5 py-0.5"
                    >
                      <span className="text-caption-bold font-caption-bold text-neutral-800">
                        {tag}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        aria-label={`Remove ${tag}`}
                        className="flex items-center justify-center rounded-full text-neutral-500 hover:text-neutral-800"
                      >
                        <FeatherX className="text-caption font-caption" />
                      </button>
                    </div>
                  ))}
                  <input
                    className="h-6 grow shrink-0 basis-0 bg-transparent px-1 text-body font-body text-primary-text outline-none placeholder:text-neutral-400 min-w-[100px]"
                    placeholder="Add a tag…"
                    value={tagInput}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                      setTagInput(event.target.value)
                    }
                    onKeyDown={(
                      event: React.KeyboardEvent<HTMLInputElement>
                    ) => {
                      if (event.key === "Enter" || event.key === ",") {
                        event.preventDefault();
                        addTag(tagInput);
                        setTagInput("");
                      } else if (
                        event.key === "Backspace" &&
                        tagInput === "" &&
                        tags.length > 0
                      ) {
                        removeTag(tags[tags.length - 1]);
                      }
                    }}
                  />
                </div>
                {availableSuggestions.length > 0 && (
                  <div className="flex w-full flex-col items-start gap-1.5 pt-0.5">
                    <span className="text-caption font-caption text-secondary-text">
                      Suggested
                    </span>
                    <div className="flex w-full flex-wrap items-center gap-2">
                      {availableSuggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => addTag(suggestion)}
                          className="flex items-center gap-1 rounded-full border border-solid border-neutral-border bg-transparent pl-1.5 pr-2.5 py-0.5 hover:border-neutral-border-emphasis hover:bg-neutral-container"
                        >
                          <FeatherPlus className="text-caption font-caption text-neutral-500" />
                          <span className="text-caption-bold font-caption-bold text-neutral-700">
                            {suggestion}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Hours */}
          <div
            id="hours"
            className="flex w-full scroll-mt-6 flex-col items-start gap-6 rounded-2xl bg-primary-background p-8 mobile:px-4 mobile:py-4"
          >
            <SectionHeader
              icon={<FeatherClock />}
              title="Hours"
              subtitle="Set your weekly opening and closing times"
            />
            <div className="flex w-full flex-col items-start">
              {DAYS.map((day) => {
                const value = hours[day];
                return (
                  <React.Fragment key={day}>
                    <div className="flex w-full items-center gap-4 py-3 mobile:flex-col mobile:items-start">
                      <span className="w-28 flex-none text-body-bold font-body-bold text-primary-text">
                        {day}
                      </span>
                      <div className="flex grow shrink-0 basis-0 items-center gap-3 mobile:w-full">
                        <TextField
                          className="h-9 grow shrink-0 basis-0"
                          disabled={!value.enabled}
                        >
                          <TextField.Input
                            placeholder="Open"
                            value={value.enabled ? value.open : "Closed"}
                            disabled={!value.enabled}
                            onChange={(
                              event: React.ChangeEvent<HTMLInputElement>
                            ) => updateDay(day, { open: event.target.value })}
                          />
                        </TextField>
                        <span className="text-body font-body text-subtext-color">
                          to
                        </span>
                        <TextField
                          className="h-9 grow shrink-0 basis-0"
                          disabled={!value.enabled}
                        >
                          <TextField.Input
                            placeholder="Close"
                            value={value.enabled ? value.close : "Closed"}
                            disabled={!value.enabled}
                            onChange={(
                              event: React.ChangeEvent<HTMLInputElement>
                            ) => updateDay(day, { close: event.target.value })}
                          />
                        </TextField>
                        <Switch
                          checked={value.enabled}
                          onCheckedChange={(checked: boolean) =>
                            updateDay(day, { enabled: checked })
                          }
                        />
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Notifications */}
          <div
            id="notifications"
            className="flex w-full scroll-mt-6 flex-col items-start gap-6 rounded-2xl bg-primary-background p-8 mobile:px-4 mobile:py-4"
          >
            <SectionHeader
              icon={<FeatherBell />}
              title="Notifications"
              subtitle="Choose which service alerts reach your inbox"
            />
            <div className="flex w-full flex-col items-start">
              {NOTIFICATION_ITEMS.map((item, index) => (
                <React.Fragment key={item.id}>
                  {index > 0 && <Divider />}
                  <div className="flex w-full items-center gap-4 py-3">
                    <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                      <span className="text-body-bold font-body-bold text-primary-text">
                        {item.label}
                      </span>
                      <span className="text-caption font-caption text-secondary-text">
                        {item.description}
                      </span>
                    </div>
                    <Switch
                      checked={notifications[item.id]}
                      onCheckedChange={(checked: boolean) =>
                        setNotifications((prev) => ({
                          ...prev,
                          [item.id]: checked,
                        }))
                      }
                    />
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Account */}
          <div
            id="account"
            className="flex w-full scroll-mt-6 flex-col items-start gap-6 rounded-2xl bg-primary-background p-8 mobile:px-4 mobile:py-4"
          >
            <SectionHeader
              icon={<FeatherUser />}
              title="Account"
              subtitle="Your login details and the timezone service runs on"
            />
            <div className="flex w-full flex-col items-start gap-4">
              <div className="flex w-full flex-col items-start gap-1.5">
                <FieldLabel>Owner name</FieldLabel>
                <TextField className="h-9 w-full flex-none">
                  <TextField.Input
                    placeholder="Owner name"
                    value={ownerName}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                      setOwnerName(event.target.value)
                    }
                  />
                </TextField>
              </div>
              <div className="flex w-full flex-col items-start gap-1.5">
                <FieldLabel>Email</FieldLabel>
                <TextField className="h-9 w-full flex-none">
                  <TextField.Input
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                      setEmail(event.target.value)
                    }
                  />
                </TextField>
              </div>
              <div className="flex w-full flex-col items-start gap-1.5">
                <FieldLabel>Timezone</FieldLabel>
                <Select
                  className="h-9 w-full flex-none"
                  value={timezone}
                  onValueChange={(value: string) => setTimezone(value)}
                >
                  <Select.Item value="pt">Pacific Time (PT)</Select.Item>
                  <Select.Item value="mt">Mountain Time (MT)</Select.Item>
                  <Select.Item value="ct">Central Time (CT)</Select.Item>
                  <Select.Item value="et">Eastern Time (ET)</Select.Item>
                </Select>
              </div>
            </div>
          </div>

          {/* Review photos */}
          <div
            id="reviews"
            className="flex w-full scroll-mt-6 flex-col items-start gap-6 rounded-2xl bg-primary-background p-8 mobile:px-4 mobile:py-4"
          >
            <div className="flex w-full items-start justify-between gap-4">
              <SectionHeader
                icon={<FeatherImage />}
                title="Review photos"
                subtitle="Approve the photos guests attach to their reviews"
              />
              {pendingReviewCount > 0 && (
                <Badge variant="notice">{pendingReviewCount} pending</Badge>
              )}
            </div>
            {reviewPhotos.length === 0 ? (
              <div className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-neutral-border px-6 py-16">
                <span className="text-body-bold font-body-bold text-primary-text">
                  No review photos
                </span>
                <span className="text-caption font-caption text-secondary-text">
                  When guests attach photos to their reviews, they&#39;ll show up
                  here for you to review.
                </span>
              </div>
            ) : (
              <div className="w-full items-start gap-4 grid grid-cols-4 mobile:grid-cols-1">
                {reviewPhotos.map((photo) => {
                  const isApproved = photo.status === "approved";
                  return (
                    <div
                      key={photo.id}
                      className="flex flex-col items-start gap-3 rounded-2xl bg-primary-background px-3 py-3"
                    >
                      <div className="relative flex h-32 w-full flex-none items-start overflow-hidden rounded-lg">
                        <img
                          className="grow shrink-0 basis-0 self-stretch object-cover"
                          src={photo.url}
                          alt={`Review photo from ${photo.guestName}`}
                        />
                        <div className="absolute left-2 top-2">
                          <Badge variant="neutral">
                            {isApproved ? "Approved" : "Pending"}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex w-full flex-col items-start gap-0.5">
                        <span className="line-clamp-1 text-body-bold font-body-bold text-primary-text">
                          {photo.guestName}
                        </span>
                        <div className="flex w-full items-center justify-between">
                          <span className="text-caption font-caption text-secondary-text">
                            {photo.date}
                          </span>
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <FeatherStar
                                key={i}
                                className={`text-caption font-caption ${
                                  i < photo.rating
                                    ? "text-warning-500"
                                    : "text-neutral-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex w-full items-center gap-2">
                        <Button
                          className="grow shrink-0 basis-0"
                          variant={isApproved ? "secondary" : "primary"}
                          size="small"
                          icon={<FeatherCheck />}
                          onClick={() => toggleReviewApproval(photo.id)}
                        >
                          {isApproved ? "Approved" : "Approve"}
                        </Button>
                        <IconButton
                          size="small"
                          icon={<FeatherX />}
                          onClick={() => removeReviewPhoto(photo.id)}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Danger zone */}
          <div
            id="danger"
            className="flex w-full scroll-mt-6 flex-col items-start gap-6 rounded-2xl bg-primary-background p-8 mobile:px-4 mobile:py-4"
          >
            <SectionHeader
              icon={<FeatherAlertTriangle />}
              title="Danger zone"
              subtitle="Permanent actions that can't be undone"
              tone="danger"
            />
            <div className="flex w-full items-center gap-4 mobile:flex-col mobile:items-start">
              <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                <span className="text-body-bold font-body-bold text-primary-text">
                  Delete restaurant
                </span>
                <span className="text-caption font-caption text-secondary-text">
                  Permanently remove {name} and all its data. This cannot be
                  undone.
                </span>
              </div>
              <Button
                variant="primary-destructive"
                icon={<FeatherTrash2 />}
                className="mobile:w-full"
                onClick={(event: React.MouseEvent<HTMLButtonElement>) => {}}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
