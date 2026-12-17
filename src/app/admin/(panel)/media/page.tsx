import Image from "next/image";
import { requireStaff } from "@/lib/admin/auth";
import { MEDIA_WRITE_ROLES } from "@/lib/admin/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Notice } from "@/components/admin/notice";
import { uploadMedia } from "./actions";

const INPUT =
  "mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-charcoal focus:border-orange focus:ring-1 focus:ring-orange";

const ERRORS: Record<string, string> = {
  file: "Choose a JPEG, PNG, WebP or GIF image under 5 MB.",
  alt: "Alt text is required. Describe what the image shows.",
  upload: "Upload failed. Try again.",
  permission: "Your role cannot upload media.",
};

export const instant = false;

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { saved, error } = await searchParams;
  const staff = await requireStaff();
  const canUpload = MEDIA_WRITE_ROLES.includes(staff.role);

  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("media")
    .select("id, url, filename, alt_text")
    .order("created_at", { ascending: false })
    .limit(120);
  const items = data ?? [];

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-charcoal">Media library</h1>
      <p className="mt-1 text-sm text-gray-500">
        Upload images here, then paste the URL into a content form. Every image needs alt text.
      </p>

      <div className="mt-6 space-y-4">
        {error && <Notice tone="error">{ERRORS[error] ?? ERRORS.upload}</Notice>}
        {saved && !error && <Notice tone="success">Uploaded.</Notice>}
      </div>

      {canUpload && (
        <form action={uploadMedia} className="mt-6 grid gap-4 rounded-xl border border-gray-200 bg-white p-6 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <div>
            <label htmlFor="file" className="block text-sm font-medium text-charcoal">Image</label>
            <input id="file" name="file" type="file" accept="image/jpeg,image/png,image/webp,image/gif" required className={INPUT} />
          </div>
          <div>
            <label htmlFor="alt_text" className="block text-sm font-medium text-charcoal">Alt text <span className="text-red-600">*</span></label>
            <input id="alt_text" name="alt_text" type="text" required maxLength={300} className={INPUT} />
          </div>
          <button type="submit" className="inline-flex h-10 items-center justify-center rounded-lg bg-orange-dark px-5 text-sm font-semibold text-white hover:bg-orange-hover">
            Upload
          </button>
        </form>
      )}

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.length === 0 && <li className="text-sm text-gray-500">No media yet.</li>}
        {items.map((item) => (
          <li key={item.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="relative aspect-video bg-gray-100">
              <Image src={item.url} alt={item.alt_text} fill unoptimized sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-3">
              <p className="truncate text-xs font-medium text-charcoal">{item.filename}</p>
              <p className="mt-1 break-all text-xs text-gray-500">{item.url}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
