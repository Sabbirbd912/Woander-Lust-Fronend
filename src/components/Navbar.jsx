import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex justify-between p-5">
      <ul className="flex gap-4">
        <li>
          <Link href={"/"}>Home</Link>
        </li>
        <li>
          <Link href={"/destinations"}>Destinations</Link>
        </li>
        <li>
          <Link href={"/my-bookinkgs"}>My Bookings</Link>
        </li>
      </ul>
      <div>
        <Image
          src="/assets/Wanderlast.png"
          alt="Wanderlast"
          width={140}
          height={40}
          className="h-auto"
        />
      </div>
      <ul className="flex gap-4">
        <li>
          <Link href={"/profile"}>Profile</Link>
        </li>
        <li>
          <Link href={"/signin"}>Sign In</Link>
        </li>
        <li>
          <Link href={"/signup"}>Sign Up</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
