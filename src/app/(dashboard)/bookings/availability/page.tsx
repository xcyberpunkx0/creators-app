import { Availability } from "@/features/availability/Availability";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ setup?: string }>;
}) {
  return <Availability tabs={(await searchParams).setup !== "1"} />;
}
