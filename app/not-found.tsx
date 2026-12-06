import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="text-6xl font-black text-violet-500">404</p>
      <h1 className="mt-3 text-2xl font-bold text-white">Not found</h1>
      <Link href="/" className="mt-6 inline-block rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black">
        Back home
      </Link>
    </div>
  );
}