import { Join } from "@/features/bookings/Join";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <Join id={(await params).id} />;
}

export const metadata = { title: "Call lobby" };
