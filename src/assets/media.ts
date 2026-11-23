/**
 * media.ts
 * Photos and videos by name, for pages and components.
 * A name is the path under the images folder without ".jpg": "work/oven-after", "services/deep".
 * Every photo and video is the current trade's (src/trade/images, src/trade/videos, that is trades/<trade>/).
 */

const tradePhotos = import.meta.glob<{ default: ImageMetadata }>("../trade/images/**/*.jpg", { eager: true });
const tradeVideos = import.meta.glob<string>("../trade/videos/*", { eager: true, query: "?url", import: "default" });

// "../trade/images/work/oven-after.jpg" → "work/oven-after".
const byName = <T>(files: Record<string, T>, folder: string) =>
    new Map(Object.entries(files).map(([file, value]) => [file.slice(file.indexOf(folder) + folder.length).replace(/\.jpg$/, ""), value]));

const photos = byName(tradePhotos, "/images/");
const videos = byName(tradeVideos, "/videos/");

// The photo named `name`; `usedBy` says where it was asked for when it is missing ("Deep clean").
export function photo(name: string, usedBy?: string): ImageMetadata {
    const file = photos.get(name);
    if (!file) throw new Error(`Missing photo ${name}.jpg in trades/<trade>/images${usedBy ? ` for "${usedBy}"` : ""}`);
    return file.default;
}

// The built URL of the video file `name` ("floor-sweep.mp4") in trades/<trade>/videos.
export function video(name: string, usedBy?: string): string {
    const file = videos.get(name);
    if (!file) throw new Error(`Missing video ${name} in trades/<trade>/videos${usedBy ? ` for "${usedBy}"` : ""}`);
    return file;
}
