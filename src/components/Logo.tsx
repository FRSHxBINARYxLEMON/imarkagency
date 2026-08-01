import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link href="/" className="group inline-flex items-center">
      <Image
        src="/imgs/imark-logo.webp"
        alt="iMark"
        width={819}
        height={226}
        priority
        className="h-5 w-auto md:h-6"
      />
    </Link>
  );
}
