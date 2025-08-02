import Image from "next/image";
import { Manrope } from "next/font/google";
import Link from "next/link";
const manrope = Manrope({ subsets: ["latin"] });
import { IoIosArrowDown } from "react-icons/io";

const Corcourse = () => {
  return (
    <>    {/* cour courses  */}
    <div className={`md:w-[1200px] mt-12 md:h-[691px]  mx-auto  p-8`}>
    {/* div1  */}
    <div className={`md:w-[816px] md:h-[332px]    `}>
      <div
        className={`md:w-[646px] md:h-[276px] relative z-50  flex flex-col justify-between text-center md:text-start `}
      >
        {/* headin */}
        <div>
          <h2
            className={`${manrope.className} text-[14px] font-bold text-[#00616C] uppercase`}
          >
            Program of Studies
          </h2>
        </div>

        {/* heding 2 */}
        <div>
          <h2 className={`${manrope.className} text-[40px] font-extrabold`}>
            Core Courses
          </h2>
          <h2 className={`${manrope.className} text-[40px] font-extrabold`}>
            {" "}
            (Common in All Specializations):
          </h2>
        </div>

        {/* paragraph  */}
        <div className={`md:w-[618px]`}>
          <p className={`${manrope.className} font-medium text-[20px]`}>
            Every participant of the program will start by completing the
            following three core courses:
          </p>
        </div>

        {/* button */}
        <div
          className={`w-[158px] h-[50px] cursor-pointer bg-[#00616C] rounded-full flex justify-center items-center md:m-0 mt-3 mx-auto`}
        >
          <Link href={"#"}>
            <button
              className={`${manrope.className} font-bold cursor-pointer text-[#FFFFFF] text-[18px]`}
            >
              {" "}
              Learn More
            </button>
          </Link>
        </div>
        {/* button end  */}
      </div>

      <div
        className={`md:w-[350px] md:h-[400px]  absolute rounded-full md:top-[900px] blur-[180px] left-0 -z-10 bg-[#05C19C99]`}
      ></div>
    </div>

    {/* div1 end  */}

    {/* div 2 */}
    <div className={`md:w-[1100px] md:mt-3 mt-16 md:h-[279px] flex md:flex-row flex-col justify-between gap-10 md:gap-0  `}>
      {/* cart 1 */}
      <div
        className={`md:w-[350px] h-[250px] relative border-2 border-black/30 rounded-md overflow-hidden`}
      >
        {/* Background Number */}
        <div
          className={`absolute top-0 left-56  h-[204px] w-[93px] z-0 opacity-5`}
        >
          <h2
            className={`${manrope.className} font-extrabold text-[180px] leading-none`}
          >
            1
          </h2>
        </div>

        {/* Content */}
        <div
          className={`relative z-10 w-[307px] h-[222px] flex flex-col justify-center mx-auto`}
        >
          <h2 className={`${manrope.className} font-extrabold text-[16px]`}>
            Quarter I
          </h2>
          <p className={`${manrope.className} font-medium text-[16px] text-[#4A5B5C]`}>
            CS-101: Object-Oriented Programming using TypeScript
          </p>
        </div>
      </div>
      {/* cart 1 end */}

      {/* cart 2 */}
      <div
        className={`md:w-[350px] h-[250px] relative border-2 border-black/30 rounded-md overflow-hidden`}
      >
        {/* Background Number */}
        <div
          className={`absolute top-0 left-52  h-[204px] w-[93px] z-0 opacity-5`}
        >
          <h2
            className={`${manrope.className} font-extrabold text-[180px] leading-none`}
          >
            2
          </h2>
        </div>

        {/* Content */}
        <div
          className={`relative z-10 w-[315px] h-[222px] mt-4 flex flex-col justify-center mx-auto`}
        >
          <h2 className={`${manrope.className} font-extrabold text-[16px]`}>
            Quarter II
          </h2>
          <p
            className={`${manrope.className} font-medium text-[16px] text-[#4A5B5C]`}
          >
            W2-201: Developing Planet-Scale Web 2.0 Serverless Cloud Cloud
            Apps and APIs using Next.js 13 and Cloud Development Kit (CDK)
            for Terraform
          </p>
        </div>
      </div>
      {/* cart 2 end  */}

      {/* cart 3 */}
      <div
        className={`md:w-[350px] h-[250px]  relative border-2 border-black/30 rounded-md overflow-hidden`}
      >
        {/* Background Number */}
        <div
          className={`absolute top-0 left-56  h-[204px] w-[93px] z-0 opacity-5`}
        >
          <h2
            className={`${manrope.className} font-extrabold text-[180px] leading-none`}
          >
            3
          </h2>
        </div>

        {/* Content */}
        <div
          className={`relative z-10 -m-2  w-[320px] h-[222px] flex flex-col justify-center mx-auto`}
        >
          <h2 className={`${manrope.className} font-extrabold text-[16px]`}>
            Quarter III
          </h2>
          <p className={`${manrope.className} font-medium text-[16px] text-[#4A5B5C]`}>
            $-101: Dollar Making Bootcamp - Full-Stack Template and API
            Product Development
          </p>
        </div>
      </div>
      {/* cart 3 end  */}

    </div>
    {/* div 2 end */}

  </div>
  {/* cour courses end  */}
  </>

  )
}

export default Corcourse