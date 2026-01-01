// import React from 'react'

// const card = (props,age) => {
//    console.log(props);
//     return (
       
//        <div className="card">
//         <img src={props.img} />
//         <h1>{props.user},{props.age}</h1>
//         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis, distinctio!</p>
//         <button>
//           View profile
//         </button>
//       </div>
   
//   )
// }

// export default card

import React from 'react'
import {Bookmark} from 'lucide-react'

const card = (props) => {
    // console.log(props.company)
  return (
     <div className="card">
        <div className="top">
          <img src={props.brandLogo} alt="logo" />
          <button>Save <Bookmark size={14}/></button>
        </div>
         <div className="center">
          <h3> {props.company} <span>{props.datePosted}</span></h3>
          <h2>{props.post}</h2>
          <div className='status'>
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
      </div>
      <div className="bottom">
          <div>
            <h3>${props.pay}</h3>
            <p>Mumbai, India</p>
          </div>
          <button>Apply now</button>
      </div>
      </div>
  )
}

export default card
