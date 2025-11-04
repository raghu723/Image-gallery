import React from "react";

function Card(props) {
    return (
        <a href={props.elem.url} target='_blank'>
             <div className='h-40 w-40 overflow-hidden rounded-xl'>
             <img className= 'h-full w-full' src={props.elem.download_url} alt='' />         
            </div>
            <h4 className='font-bold  text-white text-lg'>{props.elem.author}</h4>

            </a>
      );
}

export default Card;