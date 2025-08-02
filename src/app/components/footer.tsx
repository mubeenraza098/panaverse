import { link } from "fs";
import { Manrope } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

const manrop = Manrope({ subsets: ["latin"] });
const Footer = () => {
  return (
    <div
      className={` flex md:flex-row flex-col   justify-between md:w-[1200px] h-[590px] mx-auto p-8`}
    >
      {/* left  */}
      <div className={`md:w-[500px] md:h-[400px]`}>
        <Image
          src={"/assests/fimage.png"}
          alt="jello"
          width={500}
          height={500}
        />
      </div>
      {/* left end */}

      {/* right  */}
      <div className={` md:w-[600px] md:h-[450px]`}>
        <div className={`flex flex-col justify-evenly  md:h-[450px]`}>
          <h1 className={`${manrop.className} font-extrabold text-[40px] md:text-start text-center`}>
            The Outcome for Participants of the Program
          </h1>

          <div
            className={`${manrop.className} font-medium text-[19px] md:w-[618px] md:text-start text-center `}
          >
            <p>
              As a graduate of this program, you will own valuable products such
              as Full-Stack App Templates, AR and VR Experiences, and APIs that
              are marketed globally by the Panaverse DAO. You will also have the
              opportunity to offer your services at a rate of $50 per hour,
              providing a path to financial stability while contributing to the
              growth of Pakistan's software exports.
            </p>
          </div>
          <div
          className={`w-[158px] h-[50px] mt-3 cursor-pointer bg-[#00616C] rounded-full flex justify-center items-center mx-auto md:m-0`}
        >
          <Link href={"#"}>
            <button
              className={`${manrop.className} font-bold cursor-pointer text-[#FFFFFF] text-[18px]`}
            >
              {" "}
              Learn More
            </button>
          </Link>
        </div>
        </div>
      </div>
      {/* right end */}

      {/* main end  */}
    </div>
  );
};

export default Footer;
