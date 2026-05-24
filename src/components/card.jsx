
function Card(props) {
  return (
    <div className="border border-yellow-400  hover:scale-105 hover:shadow-2xl hover:border-amber-500  flex items-center justify-center rounded-2xl transition-all  p-4">
      <img
        src={props.image}
        alt=""
        className="border border-yellow-300 rounded-full p-2 m-2 flex items-center h-30 w-30 "
      />
      <div>
        <h2 className="text-2xl">{props.description}</h2>
        <p className=" text-gray-500">
          {props.text}
        </p>
      </div>
    </div>
  );
}
export default Card;
