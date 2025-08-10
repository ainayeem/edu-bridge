import { BookUser } from "lucide-react";
import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/" className="inline-block">
      <div className="flex items-center h-5 gap-1 justify-center">
        {/* <Image src={logoImg} alt="TutorMatch Logo" width={40} height={20} /> */}
        <BookUser className="h-10 w-10 text-primary" />
        <span className="text-xl font-bold text-primary">EDUBRIDGE</span>
      </div>
    </Link>
  );
};

export default Logo;
