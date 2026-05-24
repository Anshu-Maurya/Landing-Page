import { useState } from "react";
import { IoMdMenu } from "react-icons/io";
import { RxCross1 } from "react-icons/rx";
function NavBar(){
    const[open,setOpen] =useState(true)

    return(
       <nav className="h-20 shadow-md w-full bg-transparent sticky top-0  flex justify-around backdrop-blur-[20px] ">

        {/* logo */}
        <div className=" px-2 py-3 ml-6 ">
            <h3 className="text-3xl text-neutral-900">Brightmatter.io</h3>
            <div className="bg-yellow-500 rounded-full w-4 h-4">
            </div>
        </div>

        {/* Destop Menu */}
        <ul className="hidden md:flex gap-4  text-gray-400 items-center">
            <li><a href="#">Home</a></li>
            <li><a href="#">Service</a></li>
            <li><a href="#">Cork</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
        {/* Destop Button */}

        <div className="  hidden md:flex   items-center   mr-6 cursor-pointer">
            <h4 className="text-black bg-yellow-300 rounded-2xl px-3 py-1 ">Contact Me</h4>

        </div>

        {/* Mobile Toggle button */}
        <button
        className="md:hidden"
        onClick={()=>setOpen(!open)}>
            {
                open ?<RxCross1 size={30} />:   <IoMdMenu size={30}/>        }

        </button>

        {/* Mobile Menu */}
        {open &&(
            <div className="md:hidden absolute top-full w-full left-0 py-4 bg-white shadow-lg flex flex-col items-center">
                <ul className="list-none flex flex-col gap-6 text-gray-500">
                   <li><a href="#">Home</a></li>
                   <li><a href="#">Service</a></li>
                   <li><a href="#">Cork</a></li>
                   <li><a href="#">Contact</a></li>
                </ul>

                <div className="cursor-pointer mt-2">
                     <h4 className="text-black bg-yellow-300 rounded-2xl px-3 py-1 ">Contact Me</h4>
                </div>

              
            </div>

        )





        }

       

       </nav>

    );
}
export default NavBar