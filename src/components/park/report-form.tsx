"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  Camera,
  Check,
  CheckCircle2,
  Copy,
  Hammer,
  ImagePlus,
  LocateFixed,
  MapPin,
  Phone,
  Shield,
  Trash2,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { park } from "@/content/park";

type Category = "rota" | "mantenimiento" | "limpieza" | "seguridad";

const categories: { id: Category; label: string; Icon: LucideIcon }[] = [
  { id: "rota", label: "Zona rota", Icon: Hammer },
  { id: "mantenimiento", label: "Mantenimiento", Icon: Wrench },
  { id: "limpieza", label: "Limpieza", Icon: Trash2 },
  { id: "seguridad", label: "Seguridad", Icon: Shield },
];

const adminContact = park.contacts[0];

export function ReportForm() {
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(file));
    setPhotoName(file.name);
  };

  const clearPhoto = () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(null);
    setPhotoName(null);
    if (cameraInputRef.current) cameraInputRef.current.value = "";
    if (galleryInputRef.current) galleryInputRef.current.value = "";
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!description.trim()) return;
    setSubmitted(true);
  };

  const categoryLabel =
    categories.find((c) => c.id === category)?.label ?? "Reporte general";
  const reportText = `Reporte · ${categoryLabel}\n\n${description.trim()}\n\nUbicación: Parque La Queretana`;

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (submitted) {
    return (
      <div className="glass-panel rounded-lg p-8 shadow-[0_30px_60px_-15px_rgba(45,90,39,0.12)]">
        <div className="text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-secondary-container text-on-secondary-container">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <h2 className="mt-4 text-2xl font-semibold text-on-surface">
            Reporte listo
          </h2>
          <p className="mt-2 text-sm text-on-surface-variant">
            Llama al parque y comparte estos datos. Si tomaste foto,
            descríbela durante la llamada.
          </p>
        </div>

        <pre className="mt-6 whitespace-pre-line rounded-lg border border-outline-variant bg-surface-container-lowest p-4 text-left font-sans text-sm text-on-surface">
          {reportText}
        </pre>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={`tel:${adminContact.tel}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:bg-primary/90 active:scale-[0.99]"
          >
            <Phone className="h-4 w-4" />
            Llamar · {adminContact.phone}
          </a>
          <button
            type="button"
            onClick={onCopy}
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-surface-container-low"
          >
            {copied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copied ? "Copiado" : "Copiar texto"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            clearPhoto();
            setCategory(null);
            setDescription("");
            setSubmitted(false);
          }}
          className="mt-6 block w-full text-center text-sm font-semibold text-on-surface-variant underline-offset-4 hover:text-primary hover:underline"
        >
          Empezar otro reporte
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="glass-panel space-y-6 rounded-lg p-6 shadow-[0_30px_60px_-15px_rgba(45,90,39,0.08)]"
    >
      <div className="space-y-element-gap">
        <label className="label-caps text-on-surface-variant">
          Fotos del lugar
        </label>
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={onFile}
          className="sr-only"
          id="photo-camera"
        />
        <input
          ref={galleryInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={onFile}
          className="sr-only"
          id="photo-gallery"
        />
        {photoUrl ? (
          <div className="relative h-48 w-full overflow-hidden rounded-lg border border-outline-variant bg-surface-container-low">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoUrl}
              alt={photoName ?? "Foto del reporte"}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={clearPhoto}
              aria-label="Quitar foto"
              className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-on-surface shadow-md hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>
            {photoName ? (
              <div className="absolute inset-x-3 bottom-3 truncate rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-on-surface shadow">
                {photoName}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <label
              htmlFor="photo-camera"
              className="group flex h-40 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-primary bg-primary-fixed/20 transition-all hover:bg-primary-fixed/40"
            >
              <Camera className="mb-1 h-10 w-10 text-primary transition-transform group-hover:scale-110" />
              <span className="text-base font-semibold text-primary">
                Tomar foto
              </span>
              <span className="text-xs text-on-surface-variant">
                Abre la cámara
              </span>
            </label>
            <label
              htmlFor="photo-gallery"
              className="group flex h-40 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-outline-variant bg-surface-container-lowest transition-all hover:border-primary hover:bg-primary-fixed/20"
            >
              <ImagePlus className="mb-1 h-10 w-10 text-on-surface-variant transition-transform group-hover:scale-110 group-hover:text-primary" />
              <span className="text-base font-semibold text-on-surface group-hover:text-primary">
                Subir foto
              </span>
              <span className="text-xs text-on-surface-variant">
                JPG o PNG hasta 10 MB
              </span>
            </label>
          </div>
        )}
      </div>

      <div className="space-y-element-gap">
        <span className="label-caps text-on-surface-variant">Categoría</span>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {categories.map(({ id, label, Icon }) => {
            const active = category === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setCategory(id)}
                aria-pressed={active}
                className={cn(
                  "flex flex-col items-center gap-2 rounded-lg border p-3 text-center transition-all",
                  active
                    ? "border-primary bg-primary-fixed/40 text-primary shadow-md"
                    : "border-transparent bg-surface-container text-on-surface hover:border-primary hover:bg-white",
                )}
              >
                <Icon
                  className={cn(
                    "h-6 w-6",
                    active ? "text-primary" : "text-primary",
                  )}
                  strokeWidth={active ? 2.4 : 2}
                />
                <span className="text-sm">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-element-gap">
        <label
          htmlFor="description"
          className="label-caps text-on-surface-variant"
        >
          Descripción breve
        </label>
        <textarea
          id="description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe lo que sucede..."
          className="w-full resize-none rounded-lg border border-outline-variant bg-surface-container-lowest p-4 text-base text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="space-y-element-gap">
        <span className="label-caps text-on-surface-variant">Ubicación</span>
        <div className="relative h-40 overflow-hidden rounded-lg border border-outline-variant shadow-inner">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 50% at 35% 35%, rgba(189,202,190,0.6), transparent 70%), radial-gradient(50% 40% at 70% 65%, rgba(153,248,153,0.45), transparent 70%), linear-gradient(135deg,#f3f3f3,#e8e8e8)",
            }}
          />
          <svg
            aria-hidden
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 400 200"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M 20 160 Q 100 100 180 130 T 320 90 T 400 110"
              fill="none"
              stroke="#2d5a27"
              strokeWidth="2.5"
              strokeDasharray="6 5"
              opacity="0.6"
            />
          </svg>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <MapPin
              className="h-10 w-10 text-error drop-shadow-md"
              fill="currentColor"
              strokeWidth={1.5}
            />
          </div>
          <button
            type="button"
            className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full border border-outline-variant/40 bg-white px-3 py-2 shadow-lg hover:bg-primary-fixed/30"
          >
            <LocateFixed className="h-4 w-4 text-primary" />
            <span className="label-caps text-primary">Mi ubicación</span>
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={!description.trim()}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-container py-4 text-lg font-medium text-on-primary-container shadow-[0_10px_20px_-5px_rgba(45,90,39,0.25)] transition-all hover:bg-primary hover:text-primary-foreground active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-primary-container disabled:hover:text-on-primary-container"
      >
        <Phone className="h-5 w-5" />
        Continuar
      </button>
    </form>
  );
}
