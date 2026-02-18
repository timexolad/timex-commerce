import { assets } from '../assets/frontend_assets/assets'
import Title from '../components/Title'
import NewsLetterBox from "../components/NewsLetterBox";


export default function About() {
    return (
        <div>
            <div className="text-2xl text-center pt-8 border-t">
                <Title text1={'ABOUT'} text2={'US'} />
            </div>
            <div className='my-10 flex flex-col md:flex-row gap-16'>
                <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
                <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
                    <p>Forever Clothing is where quality craftsmanship meets bold, expressive fashion.
                        We create apparel that elevates your look without compromising comfort.
                        Wear your style, own your moment.</p>
                    <p>Forever Clothing offers stylish, comfortable pieces made for real everyday life.
                        We focus on clean designs, great fabrics, and effortless fits.
                        Look good, feel good, live confident.
                    </p>
                    <b className='text-gray-800' >Our Mission</b>
                    <p>Our mission is to create timeless, high-quality clothing that empowers individuals to express their style with confidence. We focus on comfort, durability, and simplicity—elevating everyday wear for everyone.</p>
                </div>
            </div>import NewsLetterBox from "../components/NewsLetterBox";
            <div className='text-4xl py-4 '>
                <Title text1={'WHY'} text2={'CHOOSE US'} />
            </div>
            <div className='flex flex-col md:flex-row text-sm mb-20'>
                <div className='border px-10 md:px-16 py-20 flex-col gap-5'>
                    <b>Quality You Can Trust: We use durable, premium materials built to last.
                    </b>
                    <p className='text-gray-600'>Modern Designs: Timeless, stylish pieces that fit every occasion.
                    </p>
                </div>
                <div className='border px-10 md:px-16 py-20 flex-col gap-5'>
                    <b>Convinience
                    </b>
                    <p className='text-gray-600'>Shop anytime, anywhere—your style is just a click away.
                    </p>
                </div>
                <div className='border px-10 md:px-16 py-20 flex-col gap-5'>
                    <b>Exceptional Customer Service
                    </b>
                    <p className='text-gray-600'>Support When You Need It: Fast customer service that actually helps.
                    </p>
                </div>

            </div>
            <NewsLetterBox />
        </div>
    )
}