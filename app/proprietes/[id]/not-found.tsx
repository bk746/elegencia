import Link from "next/link";
import DetailNavbar from "@/components/layouts/DetailNavbar";

export default function NotFound() {
  return (
    <>
      <DetailNavbar />
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6">
        <h1 className="text-2xl font-semibold text-neutral-900">Propriété introuvable</h1>
        <p className="text-sm text-neutral-500">Cette villa n&apos;existe pas ou a été retirée.</p>
        <Link href="/#proprietes" className="mt-4 rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900">
          Retour aux propriétés
        </Link>
      </div>
    </>
  );
}
