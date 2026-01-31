import { CaseDetails } from '@/components/Games/CasesGame/CaseDetails/CaseDetails';
import { notFound } from 'next/navigation';

interface CaseDetailsRouteProps {
  params: Promise<{
    slug: string;
    caseId: string;
  }>;
}

export default async function CaseDetailsRoute({
  params,
}: CaseDetailsRouteProps) {
  const { slug, caseId } = await params;

  if (slug !== 'cases') {
    notFound();
  }

  return (
    <main>
      <CaseDetails caseId={caseId} />
    </main>
  );
}

export async function generateMetadata({ params }: CaseDetailsRouteProps) {
  const { caseId } = await params;

  return {
    title: `Case ${caseId}`,
    description: `Details for case ${caseId}`,
  };
}
