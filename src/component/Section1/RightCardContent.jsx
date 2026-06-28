
const RightCardContent = (props) => {
    // console.log(props.color);
    return (
        <div>
          
            <div className='absolute h-full rounded-4xl px-8 py-8 flex flex-col justify-between'>
                <div className='bg-yellow-100 h-10 w-10  mb-12 rounded-full flex justify-center items-center text-xl'>{props.id+1}</div>
                <div className="text-lg leading-normal  text-white mt-12"><p style={{fontWeight: 'bold'}}> Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam recusandae id, repudiandae quis eveniet commodi.
                </p></div>
            <div className="flex justify-between">
                <button style={{backgroundColor:props.color}} className=" px-2 py-1.5 rounded-2xl">
                {props.Tag}
                </button>
                <button style={{backgroundColor:props.color}} className=" px-2 py-1.5 rounded-2xl" >
                    <i className="ri-arrow-right-line"></i>
                </button>
            </div>
            </div>
        </div>
    )
}
export default RightCardContent;
