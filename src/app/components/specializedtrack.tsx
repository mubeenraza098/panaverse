import Image from "next/image";
import { Manrope } from "next/font/google";
import Link from "next/link";
const manrope = Manrope({ subsets: ["latin"] });
import { MdKeyboardArrowRight } from "react-icons/md";

const Specializedtrack = () => {
  return (
    <div className={` md:w-[1200px] md:h-[1000px]  mx-auto p-8`}>
      {/* heading */}
      <div className={`md:w-[663px] md:h-[164px]   flex flex-col gap-3 md:text-start text-center`}>
        <h1 className={`${manrope.className} text-[40px] font-extrabold`}>
          Specialized Tracks:
        </h1>
        <p
          className={`${manrope.className} text-[20px] font-medium text-[#4A5B5C]`}
        >
          After completing the first three quarters the participants will select
          one or more specializations consisting of two courses each:{" "}
        </p>
      </div>
      {/* heading end */}



      

      {/* specialized program  */}
      <div className={`flex  md:flex-row  flex-col  md:gap-6`}>
        {/* left     */}
        <div
          className={`md:w-[761px] md:h-[699px] border-1 border-black/30 rounded-2xl mt-4 p-8 shadow-md text-center md:text-start`}
        >
          {/* div 1  */}
          <div
            className={`md:w-[659px] md:h-[303.09px]  flex flex-col justify-between`}
          >
            <h2
              className={`${manrope.className} text-[14px] font-bold text-[#00616C] uppercase `}
            >
              Specialized Program
            </h2>
            <h1
              className={`${manrope.className} text-[24px] font-bold md:w-[490px]`}
            >
              Web 3.0 (Blockchain) and Metaverse Specialization
            </h1>
            <p
              className={`${manrope.className} font-medium text-[20px] text-[#4A5B5C] md:w-[680px]`}
            >
              This Web 3.0 and Metaverse specialization focuses on developing
              full-stack Web 3.0 and Metaverse experiences for the next
              generation of the internet by specializing in building worlds that
              merge the best of cutting-edge decentralized distributed
              blockchains with 3D metaverse client experiences.
            </p>

            <Link href={"#"} className="mx-auto md:m-0 mt-2">
              <div className={`flex gap-0.5 items-center `}>
                <h2
                  className={`${manrope.className} font-bold text-[18px] text-[#00616C] `}
                >
                  Learn More
                </h2>
                <MdKeyboardArrowRight
                  className={`text-[#00616C] text-[20px]`}
                />
              </div>
            </Link>
          </div>
          {/* div 1 end */}

          {/* div 2  */}
          <div
            className={`md:w-[659px] flex md:flex-row flex-col justify-between gap-6 md:gap-0 md:mt-20 mt-10`}
          >
            {/* cart 1 */}
            <div
              className={`md:w-[290px] md:h-[222px] relative  rounded-md overflow-hidden `}
            >
              {/* Background Number */}
              <div
                className={`absolute -top-4 md:left-45 left-16 h-[204px] w-[93px] z-0 opacity-5`}
              >
                <h2
                  className={`${manrope.className} font-extrabold text-[180px] leading-none`}
                >
                  4
                </h2>
              </div>

              {/* Content */}
              <div
                className={`relative z-10 md:w-[290px] md:h-[222px] flex flex-col justify-center mx-auto`}
              >
                <h2
                  className={`${manrope.className} font-extrabold text-[16px]`}
                >
                  Quarter IV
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
            {/* cart 1 end */}

            {/* cart 2 */}
            <div
              className={`md:w-[290px] md:h-[222px] relative  rounded-md overflow-hidden `}
            >
              {/* Background Number */}
              <div
                className={`absolute -top-4 md:left-45 left-16 h-[204px] w-[93px] z-0 opacity-5`}
              >
                <h2
                  className={`${manrope.className} font-extrabold text-[180px] leading-none`}
                >
                  5
                </h2>
              </div>

              {/* Content */}
              <div
                className={`relative z-10 md:w-[290px] md:h-[222px] flex flex-col justify-center mx-auto`}
              >
                <h2
                  className={`${manrope.className} font-extrabold text-[16px]`}
                >
                  Quarter V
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
            {/* cart 2 end */}
          </div>
          {/* div 2 end */}
        </div>
        {/* left end  */}

        {/* right  */}
        <div className={`md:w-[761px] md:h-[699px] md:flex md:flex-col md:justify-between  `}>
          {/* image 1 */}
          <div
            className={`md:w-[378px] h-[114px] flex md:flex-row flex-col justify-between items-center mt-10 md:m-0 `}
          >
            <div>
              <Image
                src={"/assests/img1.png"}
                width={110}
                height={80}
                alt="web3.0"
                className={`w-[110px] h-[80px] rounded-md`}
              />
            </div>

            <div className={`md:w-[245px] md:h-[85px] text-center md:text-start`}>
              <h2
                className={`${manrope.className} text-[14px] font-medium text-[#00616C]`}
              >
                Specialized Program
              </h2>
              <h1 className={`${manrope.className} font-bold text-[18px]`}>
                Web 3.0 (Blockchain) and Metaverse Specialization
              </h1>
            </div>
          </div>
          {/* image 1 end */}

          {/* line  */}
          <div className={`md:w-[378px]  h-[2px] bg-[#DEE1E6] mt-16 md:m-0 md:mb-4 `}>
           
          </div>
       
          {/* line end */}

          {/* image 2 */}
          <div
            className={`md:w-[378px] h-[114px] flex md:flex-row flex-col justify-between items-center mt-10 md:m-0 `}
          >
            <div>
              <Image
                src={"/assests/img1.png"}
                width={110}
                height={80}
                alt="web3.0"
                className={`w-[110px] h-[80px] rounded-md`}
              />
            </div>

            <div className={`md:w-[245px] md:h-[85px] text-center md:text-start`}>
              <h2
                className={`${manrope.className} text-[14px] font-medium text-[#00616C]`}
              >
                Specialized Program
              </h2>
              <h1 className={`${manrope.className} font-bold text-[18px]`}>
                Web 3.0 (Blockchain) and Metaverse Specialization
              </h1>
            </div>
          </div>
          {/* image 2 end */}

          {/* line2  */}
          <div className={`md:w-[378px]  h-[2px] bg-[#DEE1E6] mt-16 md:m-0 md:mb-4`}>
           
           </div>
          {/* line2 end */}
          
          {/* image 3 */}
          <div
            className={`md:w-[378px] h-[114px] flex md:flex-row flex-col justify-between items-center mt-10 md:m-0 `}
          >
            <div>
              <Image
                src={"/assests/img1.png"}
                width={110}
                height={80}
                alt="web3.0"
                className={`w-[110px] h-[80px] rounded-md`}
              />
            </div>

            <div className={`md:w-[245px] md:h-[85px] text-center md:text-start`}>
              <h2
                className={`${manrope.className} text-[14px] font-medium text-[#00616C]`}
              >
                Specialized Program
              </h2>
              <h1 className={`${manrope.className} font-bold text-[18px]`}>
                Web 3.0 (Blockchain) and Metaverse Specialization
              </h1>
            </div>
          </div>
          {/* image 3 end */}

          {/* line3  */}
          <div className={`md:w-[378px]  h-[2px] bg-[#DEE1E6] mt-16 md:m-0 md:mb-4`}>
           
          </div>
          {/* line3 end */}
          {/* image 4 */}
          <div
            className={`md:w-[378px] h-[114px] flex md:flex-row flex-col justify-between items-center mt-10 md:m-0 `}
          >
            <div>
              <Image
                src={"/assests/img1.png"}
                width={110}
                height={80}
                alt="web3.0"
                className={`w-[110px] h-[80px] rounded-md`}
              />
            </div>

            <div className={`md:w-[245px] md:h-[85px] text-center md:text-start`}>
              <h2
                className={`${manrope.className} text-[14px] font-medium text-[#00616C]`}
              >
                Specialized Program
              </h2>
              <h1 className={`${manrope.className} font-bold text-[18px]`}>
                Web 3.0 (Blockchain) and Metaverse Specialization
              </h1>
            </div>
          </div>
          {/* image 4 end */}

          {/* line4  */}
          <div className={`md:w-[378px]  h-[2px] bg-[#DEE1E6] mt-16 md:m-0 md:mb-4`}>
           
           </div>
          {/* line4 end */}


          {/* image 5 */}
          <div
            className={`md:w-[378px] h-[114px] flex md:flex-row flex-col justify-between items-center mt-10 md:m-0 `}
          >
            <div>
              <Image
                src={"/assests/img1.png"}
                width={110}
                height={80}
                alt="web3.0"
                className={`w-[110px] h-[80px] rounded-md`}
              />
            </div>

            <div className={`md:w-[245px] md:h-[85px] text-center md:text-start`}>
              <h2
                className={`${manrope.className} text-[14px] font-medium text-[#00616C]`}
              >
                Specialized Program
              </h2>
              <h1 className={`${manrope.className} font-bold text-[18px]`}>
                Web 3.0 (Blockchain) and Metaverse Specialization
              </h1>
            </div>
          </div>
          {/* image 5 end */}

          {/* line5  */}
          <div className={`md:w-[378px]  h-[2px] bg-[#DEE1E6] mt-16 md:m-0 md:mb-4`}>
           
           </div>
          {/* line5 end */}
        


        </div>
        {/* right end */}

      </div>

      {/* specialized program end */}



      {/* main div  */}
    </div>
  );
};

export default Specializedtrack;
