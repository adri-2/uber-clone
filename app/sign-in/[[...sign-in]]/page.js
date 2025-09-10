import { SignIn } from "@clerk/nextjs";
import Image from "next/image";

export default function Page() {
  return (
    <div className="relative h-full w-full">
      <Image
        src="/uberbanner.jpeg"
        alt="Logo"
        width={1240}
        height={300}
        className="h-full w-full "
      />
      <div className="absolute top-16 right-10">
        <SignIn />
      </div>
    </div>
  );
}
