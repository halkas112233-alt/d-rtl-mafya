import Link from "next/link";
import { Compass } from "lucide-react";
import { Button, EmptyState } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center py-10">
      <EmptyState
        icon={<Compass className="h-6 w-6 text-text-primary" aria-hidden="true" />}
        title="Sayfa bulunamadı (404)"
        description="Aradığınız bağlantı taşınmış ya da henüz oluşturulmamış olabilir."
        action={
          <Link
            href="/"
            className="inline-flex rounded-xl focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
          >
            <Button variant="primary">Merkeze Dön</Button>
          </Link>
        }
      />
    </div>
  );
}
