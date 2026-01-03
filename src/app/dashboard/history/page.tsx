import { HistoryList } from "@/components/app/history-list";

export default function HistoryPage() {
  return (
    <div className="container py-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight font-headline">Refueling History</h1>
          <p className="mt-2 text-muted-foreground">
            A log of all your past fuel verifications.
          </p>
        </div>
        <HistoryList />
      </div>
    </div>
  );
}
