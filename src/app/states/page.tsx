import Link from "next/link";
export default function Page(){return <main><h1>Frame previews</h1><ul>{["L0","3a","3b","C1"].map(id=><li key={id}><Link href={"/states/"+id}>{id}</Link></li>)}</ul></main>}
