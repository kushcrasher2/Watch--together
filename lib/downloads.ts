export interface DownloadItem {
    id: number;
    type: "movie" | "tv";
    title: string;
    poster_path: string | null;
    savedAt: number;
}

const key = (uid: string) => `wt:downloads:${uid}`;

export function readDownloads(uid: string): DownloadItem[] {
    try {
        const parsed = JSON.parse(window.localStorage.getItem(key(uid)) ?? "[]");
        return Array.isArray(parsed) ? (parsed as DownloadItem[]) : [];
    } catch {
        return [];
    }
}

export function writeDownloads(uid: string, items: DownloadItem[]) {
    window.localStorage.setItem(key(uid), JSON.stringify(items));
}

export function isDownloaded(uid: string, id: number, type: string) {
    return readDownloads(uid).some((i) => i.id === id && i.type === type);
}

export function addDownload(uid: string, item: DownloadItem) {
    const list = readDownloads(uid).filter((i) => !(i.id === item.id && i.type === item.type));
    list.unshift(item);
    writeDownloads(uid, list);
}

export function removeDownload(uid: string, id: number, type: string) {
    writeDownloads(uid, readDownloads(uid).filter((i) => !(i.id === id && i.type === type)));
}