import type { Metadata } from 'next';
import CvPage from '@/components/CvPage';

const title = 'Nathan FERRE - CV Alternance Systèmes, Cloud & DevOps';

export const metadata: Metadata = {
  title,
  openGraph: { title },
};

export default function Page() {
  return <CvPage target="alternance" />;
}
