import img1 from '../assets/category-1.jpg.webp'
import img2 from '../assets/category-2.jpg.webp'
import img3 from '../assets/category-3.jpg.webp'
import img4 from '../assets/category-4.jpg.webp'
import img5 from '../assets/category-5.jpg.webp'
const Hero = () => {
  return (
    <section className='bg-[#ffffff] mt-3 min-h-screen '>
        <div className='grid grid-cols-4 grid-rows-12 gap-2 min-h-screen overflow-hidden'>
            <div className='row-span-12 col-span-2 relative'>
              <img src={img1} alt="01" className='h-full w-full object-cover'/>
              <div className='px-10 py-6 absolute inset-0 flex flex-col justify-center text-balance  gap-4'>
                <h1 className='text-5xl font-bold'>Women's fashion</h1>
                <p className='text-[#666666] '>Sitamet, consectetur adipiscing elit, 
                  sed do eiusmod tempor incididunt labore edolore magna aliquapendisse ultrices gravida.</p>
                  <a href="#" className='font-semibold underline underline-offset-3 decoration-[#eb3737]  decoration-2'>Shop Now</a>
              </div>
            </div>
            <div className='row-span-6 col-span-1 relative'>
            <img src={img2} alt="02"className='h-full w-full object-cover' />
              <div className='px-6 py-6 absolute inset-0 flex flex-col justify-center text-balance  gap-2'>
                <h1 className='text-3xl font-bold'>Men's fashion</h1>
                <p className='text-[#666666] '>384 items</p>
                  <a href="#" className='font-semibold underline underline-offset-3 decoration-[#eb3737]  decoration-2'>Shop Now</a>
              </div>
              </div>
            <div className='row-span-6 col-span-1 relative'>
              <img src={img3} alt="03" className='h-full w-full object-cover'/>
              <div className='px-6 py-6 absolute inset-0 flex flex-col justify-center text-balance  gap-2'>
                <h1 className='text-3xl font-bold'>Kid's fashion</h1>
                <p className='text-[#666666] '>273 items</p>
                  <a href="#" className='font-semibold underline underline-offset-3 decoration-[#eb3737]  decoration-2'>Shop Now</a>
              </div>
              </div>
            <div className='row-span-6 col-span-1 relative'>
              <img src={img4} alt="04" className='h-full w-full object-cover'/>
              <div className='px-6 py-6 absolute inset-0 flex flex-col justify-center text-balance  gap-2'>
                <h1 className='text-3xl font-bold'>Cosmetics</h1>
                <p className='text-[#666666] '>159 items</p>
                  <a href="#" className='font-semibold underline underline-offset-3 decoration-[#eb3737]  decoration-2'>Shop Now</a>
              </div>
              </div>
            <div className='row-span-6 col-span-1 relative'>
              <img src={img5} alt="05" className='h-full w-full object-cover'/>
              <div className='px-6 py-6 absolute inset-0 flex flex-col justify-center text-balance  gap-2'>
                <h1 className='text-3xl font-bold'>Accessories</h1>
                <p className='text-[#666666] '>763 items</p>
                  <a href="#" className='font-semibold underline underline-offset-3 decoration-[#eb3737] decoration-2'>Shop Now</a>
              </div>
              </div>
        </div>
    </section>
  )
}

export default Hero;