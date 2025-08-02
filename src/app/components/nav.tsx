import Image from "next/image";
import { Manrope } from "next/font/google";
import Link from "next/link";
const manrope = Manrope({ subsets: ["latin"] });
import { IoIosArrowDown } from "react-icons/io";

const Nav = () => {
  return (
    
    <div
    className={`md:w-[1200px] mx-auto md:h-[65px] flex items-center justify-between mt-2   p-8`}
  >
    {/* image div  */}
    <div>
      <Image
        src={"/assests/logo.png"}
        width={133}
        height={70}
        alt="logo"
        className={`w-[120px] h-[70px]`}
      />
    </div>
    {/* image div end  */}

    {/* nav item  */}
    <div className={`w-[277px] h-[19px] flex justify-between `}>
      <Link href={"/"}>
        {" "}
        <div className={`flex gap-1 items-center `}>
          <h2 className={`${manrope.className} text-[14px] font-semibold`}>
            Courses
          </h2>
          <IoIosArrowDown />
        </div>
      </Link>
      <Link href={"/"}>
        <h2 className={`${manrope.className} text-[14px] font-semibold`}>
          Blog
        </h2>{" "}
      </Link>
      <Link href={"/"}>
        {" "}
        <h2 className={`${manrope.className} text-[14px] font-semibold`}>
          Videos
        </h2>
      </Link>
    </div>
    {/* nav item end  */}
  </div>
  )
}

export default Nav