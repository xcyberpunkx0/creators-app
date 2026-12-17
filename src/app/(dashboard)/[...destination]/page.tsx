import { notFound } from "next/navigation";
import Link from "next/link";

import { navigation } from "@/components/layout/navigation";
import styles from "@/features/bookings/bookings.module.css";

export default async function Page({
  params,
}: {
  params: Promise<{ destination: string[] }>;
}) {
  const destination = (await params).destination.join("/");
  const item = navigation
    .flatMap((group) => group.items)
    .find((item) => item.slug === destination);
  const title =
    item?.label ??
    (destination === "onboarding/website"
      ? "Your website"
      : destination === "bookings/availability"
        ? "Availability"
        : destination === "account"
          ? "Account"
          : undefined);
  if (!title) notFound();
  return (
    <main className={styles.bookingMain}>
      <h1>{title}</h1>
      <p>This page is not part of this assignment.</p>
      <Link href="/bookings">Back to Bookings</Link>
    </main>
  );
}
