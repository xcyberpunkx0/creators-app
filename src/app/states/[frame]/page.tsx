import { notFound } from "next/navigation";
import { frames, isFrameId } from "@/fixtures/frames";

import { gallery } from "@/fixtures/gallery";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ frame: string }>;
}) {
  const { frame } = await params;
  return {
    title: isFrameId(frame)
      ? gallery[frame].name + " · " + frame
      : "Page not found",
  };
}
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
