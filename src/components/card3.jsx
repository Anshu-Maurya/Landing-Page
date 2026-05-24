
function Card3({img,title,description}){
    return(
        <div>

            <div className="border border-yellow-300 h-25 max-w-50 rounded-2xl flex items-center gap-5 px-4">
            <img src={img}alt="" className="rounded-full h-10 w-10 " />
            <div className=" ">
                <h2 className="">{title}</h2>
                <p className="text-gray-500">{description}</p>
            </div>
            
            
            
            
            
            </div>

        </div>

    );
}
export default Card3;