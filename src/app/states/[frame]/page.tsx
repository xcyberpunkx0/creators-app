import { notFound } from "next/navigation";
import { frames, isFrameId } from "@/fixtures/frames";

export function generateStaticParams() {
  return Object.keys(frames).map((frame) => ({ frame }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ frame: string }>;
}) {
  const { frame } = await params;
  if (!isFrameId(frame)) notFound();
  const Frame = frames[frame];
  return <Frame />;
}
