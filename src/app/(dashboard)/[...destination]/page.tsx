import { notFound } from "next/navigation";
import Link from "next/link";

import { navigation } from "@/components/layout/navigation";
import styles from "@/features/bookings/bookings.module.css";

function titleFor(destination: string) {
  const item = navigation
    .flatMap((group) => group.items)
    .find((item) => item.slug === destination);
  return item?.label ?? (destination === "account" ? "Account" : undefined);
}
type Props = { params: Promise<{ destination: string[] }> };
export async function generateMetadata({ params }: Props) {
  return {
    title: titleFor((await params).destination.join("/")) ?? "Page not found",
  };
}
export default async function Page({ params }: Props) {
  const title = titleFor((await params).destination.join("/"));
  if (!title) notFound();
  return (
    <main className={styles.bookingMain}>
      <h1>{title}</h1>
      <p>This page is not part of this assignment.</p>
      <Link href="/bookings">Back to Bookings</Link>
    </main>
  );
}
