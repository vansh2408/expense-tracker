import React from 'react';
import Card from '../components/ui/Card';
import Link from 'next/link';

const DashboardPage = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <Card>
        <h2 className="text-xl font-bold mb-2">Incomes</h2>
        <p>View and manage your incomes.</p>
        <Link href="/income" className="text-blue-500 hover:underline">
          Go to Incomes
        </Link>
      </Card>
      <Card>
        <h2 className="text-xl font-bold mb-2">Expenses</h2>
        <p>View and manage your expenses.</p>
        <Link href="/expenses" className="text-blue-500 hover:underline">
          Go to Expenses
        </Link>
      </Card>
    </div>
  );
};

export default DashboardPage;
