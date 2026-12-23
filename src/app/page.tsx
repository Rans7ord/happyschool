import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>HappySchool</h1>
      <p>
        <Link href="/worlds">See the worlds</Link>
      </p>
    </main>
  );
}