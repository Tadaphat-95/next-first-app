import Link from "next/link";

// napage สร้าง component ชื่อ page
export default function Page() {
  return (
    <div>
      <Link href="/about">About</Link> |
      <Link href="/contact"> Contact</Link> |
      <Link href="/member"> Member</Link> |
      <Link href="/artsci"> ArtSci</Link>
      <hr />
      Welcome to Next.js 
    </div>
  );
}