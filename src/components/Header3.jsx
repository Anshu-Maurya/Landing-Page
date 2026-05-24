import { teams, WorkItems } from "../assest/assest";
import { MdAccountBox } from "react-icons/md";
import Card3 from "./card3";
import { MdEmail } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";
function Header3() {
  return (
    <div>
      <div className="flex items-center flex-col mb-20">
        <h1 className="text-4xl mb-6">Meet the team</h1>
        <p className="text-gray-500 max-w-[550px] text-center px-4">
          Behind every successful project is a passionate and skilled team — and
          ours is no exception.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  gap-6 mb-20 max-w-[800px] mx-auto justify-items-center   ">
        {teams.map((items, index) => (
          <Card3
            key={index}
            img={items.image}
            title={items.name}
            description={items.designation}
          />
        ))}
      </div>
      <div className="flex items-center justify-center mt-20 flex-col ">
        <h2 className="text-2xl">Reach out to us</h2>
        <p className="text-gray-500">
          Let’s talk! Whether it’s a quick question or a big project, we’re just
          a message away.
        </p>
      </div>

      <div className="flex flex-col md:flex-row  gap-10 items-center justify-center mt-10 px-4">
        <div className="space-y-6">
          <h1> Your Name</h1>
          <div className="relative">
            <input
              type="text"
              placeholder="Enter You Name"
              className="border px-8 rounded-sm py-2 w-full md:w-[300px]"
            />

            <span className="absolute  left-2 top-1/2 -translate-y-1/2">
              <MdAccountBox />
            </span>
          </div>

        </div>

        <div className="space-y-6 mt-3">
          <h1>You Email</h1>
          <div className="relative">
          <input
            type="email"
            name=""
            id=""
            placeholder="Enter Your Email"
            className="border px-8 rounded-sm py-2 w-full md:w-[300px]"
          />
          <span className="absolute top-1/2 left-2 -translate-y-1/2"><MdEmail /></span>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-10 flex-col items-center px-4 gap-4">
        <div className="">
          <h2>Your Message</h2>
        </div>

        <div>
          <textarea
            name=""
            id=""
            className="text-lg p-4 rounded-lg border border-gray-300 w-full md:w-[500px]"
            rows={4}
            placeholder="Enter your message here"
          ></textarea>
        </div>
      </div>
      <div className="flex justify-center mt-10">
        <button className="rounded-2xl bg-yellow-400 p-2 px-8 font-bold flex items-center gap-2"> Submit<FaArrowRight />
         
        </button>
      </div>
    </div>
  );
}
export default Header3;
