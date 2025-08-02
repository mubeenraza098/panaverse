import { Manrope } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import { IoStar } from "react-icons/io5";
import { TiTick } from "react-icons/ti";

const manrop = Manrope({ subsets: ["latin"] });
const HeroSection = () => {
  return (
    // main div
    <div
      className={`  flex md:flex-row flex-col-reverse mt-20 items-center justify-between  md:w-[1200px] md:mx-auto p-8`}
    >
      {/* left */}
      <div
        className={`md:w-[600px] md:h-[560px] flex flex-col justify-evenly mt-10 md:m-0 `}
      >
        <h2
          className={`${manrop.className} font-bold text-[18px] text-[#00616C] md:text-start text-center`}
        >
          Presidential Initiative for Artificial Intelligence and Computing
          (PIAIC)
        </h2>

        <h1 className={`${manrop.className} text-[56px] font-extrabold md:text-start text-center`}>
          Certified Web 3.0 and Metaverse Developer
        </h1>
        <div
          className={`${manrop.className} text-[20px] font-normal text-[#4A5B5C] flex flex-col gap-3 md:text-start text-center`}
        >
          <p>
            A One and Quarter Years Panaverse DAO Earn as you Learn Program
            Getting Ready for the Next Generation of the Internet
          </p>
          <p>
            Consolidating Web 3.0, Metaverse, Artificial Intelligence (AI),
            Cloud, Edge, Ambient Computing/IoT, Network Automation, and
            Bioinformatics Technologies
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
      {/* left end */}

      <div>
        <Image
          src={"/assests/image.jpg"}
          alt="jello"
          width={500}
          height={500}
        />
      </div>

      {/* main div end  */}
    </div>
  );
};

export default HeroSection;
