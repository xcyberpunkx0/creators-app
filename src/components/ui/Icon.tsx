import Image from "next/image";

export function Icon({
  name,
  width,
  height = width,
}: {
  name: string;
  width: number;
  height?: number;
}) {
  return (
    <Image
      src={"/assets/icons/" + name + ".svg"}
      alt=""
      aria-hidden
      width={width}
      height={height}
      unoptimized
      style={{ width, height, flexShrink: 0 }}
    />
  );
}
