import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <h1 className="heading-section mb-4">Welcome to Expense Tracker</h1>
      <p className="subtitle mb-8">Your personal finance companion.</p>
      <Link href="/dashboard" className="btn btn-primary">
        Go to Dashboard
      </Link>
    </div>
  );
}