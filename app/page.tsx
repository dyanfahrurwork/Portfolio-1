import PortfolioShell from '@/components/PortfolioShell';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ autostart?: string }>;
}) {
  const params = await searchParams;
  const initialShowIntro = params.autostart !== '1';
  return <PortfolioShell initialShowIntro={initialShowIntro} />;
}
