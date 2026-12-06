import { parse } from "path";
import type { MediaType } from "./types";

export interface WatchItem {
    id: number;
    type: MediaType;
    title: string;
    poster_path: string | null;
}

const KEY = "wt:watchlist";

export function readList(): WatchItem[] {
    if (typeof window === "undefined") return [];
    try{
        const parsed = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
        return Array.isArray(parsed) ? (parsed as WatchItem[]) : [];
    } catch {
        return [];
    }
}

export function writeList(items: WatchItem[]) {
    window.localStorage.setItem(KEY, JSON.stringify(items));
}

export function isSaved(id: number, type: MediaType) {
    return readList().some((i) => i.id === id && i.type === type);
}

export function toggleSaved(item: WatchItem) {
    const list = readList();
    const index = list.findIndex((i) => i.id === item.id && i.type === item.type);
    if (index >= 0) {
        list.splice(index, 1);
        writeList(list);
        return false;
    }
    list.unshift(item);
    writeList(list);
    return true;
}