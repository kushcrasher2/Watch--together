import sharp from "sharp";
import { mkdir } from "node:fs/promises";

await mkdir("public", { recursive: true });

const outputs = [
    ["public/icon-192.png", 192],
    ["public/icon-512.png", 512],
    ["public/icon-maskable-512.png", 512],
    ["app/apple-icon.png", 180],
];

for (const [file, size] of outputs) {
    await sharp("public/logo.svg").resize(size, size).png().toFile(file);
    console.log("wrote", file);
}