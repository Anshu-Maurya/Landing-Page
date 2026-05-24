import { assests } from "../assest/assest";
function Card2(props){
    return(
        <div className="border border-amber-300 h-90 w-60 rounded-2xl hover:shadow-2xl hover:scale-105 transition duration-300">
            <img src={props.img}  className=" max-h-40 w-full  object-cover rounded-2xl"alt="" />
            <div className="p-4 mt-8">
                <h1>{props.title}</h1>
                <p className="flex items-center text-gray-500  mt-3">{props.item}</p>
            </div>

        </div>
    );
}

export default Card2;