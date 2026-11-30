import { notFound } from "next/navigation";
import { experts } from "@/data/mock";
import { ExpertProfileView } from "@/components/views/profile-view";
export function generateStaticParams() {
  return experts.map((expert) => ({ id: expert.id }));
}
export default async function ExpertPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const expert = experts.find((person) => person.id === id);
  if (!expert) notFound();
  return <ExpertProfileView expert={expert} />;
}
