import { assests } from "../assest/assest";
import { MdWindow } from "react-icons/md";
import { FaFacebookSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { FaApple } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
import { FaGoogleDrive } from "react-icons/fa";

function Hero() {
  return (
    <div className=" mt-15 ">
      <div className="">
        <div className="w-full flex justify-center">
          <div className=" border-2 border-amber-300 rounded-2xl  py-1 px-6 w-fit">
            <h2 className="text-center">Trusted By Everyone</h2>
          </div>
        </div>
        <div className="mt-20 flex justify-center w-full">
          <h1 className=" text-4xl md:text-6xl text-center">
            We Helps Brand Grow with <br />
            <span className="text-amber-400">Performance </span>
            Marketing
          </h1>
        </div>
        <p className="text-gray-600 text-2xl max-w-[700px] px-4 text-center mx-auto mt-6">
          At our Agenic we deliver impact poweful solution that conbine
          creativity ,strategy ,technology
        </p>
        {/* button section */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10 cursor-pointer px-6 ">
          <div className="px-3 py-2 bg-yellow-500 text-center rounded-2xl inline-block ">
            Contact Me
          </div>
          <div className="px-3 py-2 bg-neutral-600 text-center rounded-2xl inline-block">
            Digital Market{" "}
          </div>
        </div>
      </div>

      <div className="mt-20 flex justify-center  items-center">
        <img src={assests.profile1Img} className="w-full max-w-[900px] h-auto px-4 " alt="" />
      </div>

      <div className="flex justify-center mt-20 ">
        <h2 className="text-2xl text-gray-600">Trusted By Leading Companies</h2>
      </div>
      
        <div className="flex flex-wrap  gap-6  px-4 mx-auto justify-center mt-10 cursor-pointer">
          <div className="border-2 border-yellow-400 rounded-full p-2 mt-3">
            <MdWindow size={50} className="text-yellow-400" />
          </div>
          <div className="border-2 border-yellow-400 rounded-full p-2 mt-3">
            <FaFacebookSquare size={50} className="text-yellow-400" />
          </div>
          <div className="border-2 border-yellow-400 rounded-full p-2 mt-3">
            <FaLinkedin size={50} className="text-yellow-400" />
          </div>
          <div className="border-2 border-yellow-400 rounded-full p-2 mt-3">
            <FaApple size={50} className="text-yellow-400" />
          </div>
          <div className="border-2 border-yellow-400 rounded-full p-2 mt-3">
            <FaInstagramSquare size={50} className="text-yellow-400" />
          </div>
          <div className="border-2 border-yellow-400 rounded-full p-2 mt-3">
            <FaGoogle size={50} className="text-yellow-400" />
          </div>
          <div className="border-2 border-yellow-400 rounded-full p-2 mt-3">
            <FaGoogleDrive size={50} className="text-yellow-400" />
          </div>
        </div>
      </div>
    
  );
}
export default Hero;
