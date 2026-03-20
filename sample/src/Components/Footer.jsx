import img from '../assets/shova_logo.png'
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCcVisa,faCcMastercard,faGooglePay,faFacebook,faInstagram,faYoutube,faPinterest } from "@fortawesome/free-brands-svg-icons";


const Footer = () => {
  return (
    <div className='border-t border-gray-200'>
    <div className='bg-[#ffff] flex flex-row justify-between min-h-64 px-24 py-10'>
        <div className='mt-6 flex flex-col items-start'>
          <div className='flex flex-row items-center justify-between'>
          <Link to="/"><img src={img} alt="shova" className='h-8 w-20'/></Link>
          </div>
            <p className='mt-2 text-[#555151]'>Lorem ipsum dolor sit amet,
             consectetur adipiscing <br />elit, sed do eiusmod tempor incididunt cilisis.</p>
             <div className='flex flex-row  mt-3 gap-5'>
             <FontAwesomeIcon icon={faCcVisa} className='text-4xl text-blue-600'/>
             <FontAwesomeIcon icon={faCcMastercard} className='text-4xl text-red-600'/>
             <FontAwesomeIcon icon={faGooglePay} className='text-4xl text-blue-600'/>
             </div>
        </div>
        <div >
            <h1 className='mt-4 text-2xl font-bold'>Quick Links</h1>
            <ul className=' text-gray-600 space-y-2 mt-3 '>
                <li><a href="#">About</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">FAQ</a></li>
            </ul>
        </div>
         
        <div>
            <h1 className='mt-4 text-2xl font-bold'>Account</h1>
            <ul className=' text-gray-600 space-y-2 mt-3 '>
                <li><a href="#">My Account</a></li>
                <li><a href="#">Order Tracking</a></li>
                <li><a href="#">Checkout</a></li>
                <li><a href="#">WishList</a></li>
            </ul>
        </div>
        <div>
            <h1 className='mt-4 text-2xl font-bold'>NewsLetter</h1>
            <div className="relative mt-3 w-full max-w-md">
                <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-full px-4 py-3 pr-32 outline-none"/>
                    <button className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-red-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-700 transition">
                         SUBSCRIBE
                    </button>
            </div>
            <div className='flex flex-row gap-4 mt-3'>
            <FontAwesomeIcon icon={faFacebook} className='text-2xl'/>
            <FontAwesomeIcon icon={faInstagram} className='text-2xl'/>
            <FontAwesomeIcon icon={faYoutube} className='text-2xl'/>
            <FontAwesomeIcon icon={faPinterest} className='text-2xl'/>
            </div>
        </div>
    </div>
    <div className=' mb-5 pt-6 text-center'>
        <p className='text-md text-gray-500 '>
            Copyright © {new Date().getFullYear()} Shova Store. All rights reserved. </p>
    </div>
    </div>
  )
}

export default Footer
