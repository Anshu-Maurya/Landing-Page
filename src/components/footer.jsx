import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
function Footer() {
  return (
    <div className="bg-amber-50 mt-20 py-6 ">
      <div className="grid grid-cols-1 md:grid-cols-2 max-w-[800px] mx-auto gap-6 mt-20 ">
        <div>
          <h2 className="text-2xl font-bold">Brightmatter.ai</h2>
          <div className="bg-amber-500 w-5 h-5 rounded-full"></div>
          <p className="text-gray-500 mt-3">
            Whether you're launching a new business or looking to elevate your
            existing brand.
          </p>
          <ul className="list-none flex gap-3 mt-4 flex-wrap text-gray-500">
            <li>Home</li>
            <li>Service</li>
            <li>Our Work</li>
            <li>Contact us</li>
          </ul>
        </div>

        <div>
          <div>
            <h2 className="text-2xl font-bold">Subscribe to our newsletter</h2>

            <p className="text-sm text-gray-500 mt-3">
              The latest news, articles, and resources, sent to your inbox
              weekly.
            </p>
            <div className=" mt-5 flex  flex-col sm:flex-row gap-3 px-4">
              <input
                type="text"
                placeholder=" Enter you message"
                className="border rounded-sm  px-4  py-2 w-full"
              />
              <div>
                <button className="bg-yellow-500 rounded-sm p-2 font-bold">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[800px] mx-auto px-4 mb-20">

      <hr className="mt-8" />
      <div className=" flex flex-wrap py-5  gap-6 sm:gap-10 md:gap-20 items-center  md:mt-8">
        <p className="text-gray-500 text-center md:text-left">
          Copyright 2025 © TheAbhishekCodes - All Right Reserved.
        </p>

        <div className="flex flex-row mdjustify-between items-center gap-6  ">
          <FaFacebookSquare size={30} className="text-yellow-500"/>
          <FaTwitter  size={30} className="text-yellow-500"/>
          <FaInstagramSquare size={30} className="text-yellow-500"/>
          <FaGoogle size={30} className="text-yellow-500"/>
        </div>
      </div>
      </div>
    </div>
  );
}

export default Footer;
