import type { Metadata } from 'next';
import Link from "next/link";
import { ContributionCalendar } from '../../components/ContributionCalendar';
import './activity.css';

export const metadata: Metadata = {
  title: 'GitHub Activity | Rene Christian',
  alternates: { canonical: '/activity' },
};

export default function Activity() {
  return (
    <main className="shell activity-page">
      <p><Link href="/">Back to portfolio</Link></p>
      <h1>GitHub activity</h1>
      <ContributionCalendar />
    </main>
  );
}
