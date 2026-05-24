import { assests } from "../assest/assest";
import Card from "./card";
function Header() {
  return (
    <div className="bg-amber-50 mt-15 py-6">
        <div className="flex items-center flex-col mt-20">
            <h1 className=" text-3xl md:text-4xl mb-5">
                How we can Help you ?
            </h1>
            <p className="text-gray-400 text-center max-w-[600px] px-4">Whether you're launching a new business or looking to elevate your existing brand.</p>
        </div>
      <div className=" grid grid-cols-1 md:grid-cols-2 gap-10  mt-16  mb-16 md:mt-25 md:mb-25 max-w-[1200px] mx-auto cursor-pointer justify-center px-4  ">
        <Card
          image={assests.profile2Img}
          description="Web Development"
          text="We create fast, responsive, and user-friendly websites tailored to your business needs."
        />
        <Card
          image={assests.profile3Img}
          description="Grapic Design"
          text="Eye-catching visuals that speak your brands language  Our graphic design servic"
        />
        <Card
          image={assests.profile4Img}
          description="Digital Marketing"
          text="Grow your online presence with our strategic digital marketing services."
        />
        <Card
          image={assests.profile5Img}
          description="Mobile App Development"
          text="Transform your ideas into functional, high-performance mobile apps."
        />
      </div>
    </div>
  );
}
export default Header;
