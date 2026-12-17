import { DemoTimes } from "./DemoTimes";
import { frames } from "@/fixtures/frames";
import Link from "next/link";
export default function Page() {
  return (
    <main>
      <h1>Frame previews</h1>
      <DemoTimes />
      <ul>
        {Object.keys(frames).map((id) => (
          <li key={id}>
            <Link href={"/states/" + id}>{id}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
