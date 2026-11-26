
import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f6f3] px-6">
      <div className="w-full max-w-xl rounded-2xl bg-white p-10 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
          ✓
        </div>

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-[#aa8953]">
          Skyline Properties
        </p>

        <h1 className="mt-4 text-3xl font-semibold text-[#202020] md:text-4xl">
          Thank You!
        </h1>

        <p className="mt-5 leading-7 text-gray-600">
          Your demonstration enquiry has been submitted successfully.
          Thank you for exploring our Dubai Marina property campaign.
        </p>

        <p className="mt-4 text-xs text-gray-400">
          This is a simulated portfolio experience. No enquiry data
          has been stored or sent.
        </p>

        <Link
          href="/project-3/dubai-real-estate"
          className="mt-8 inline-block rounded-full bg-[#b18e55] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#92713e]"
        >
          Back to Landing Page
        </Link>
      </div>
    </main>
  );
}
