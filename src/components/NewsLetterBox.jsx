export default function NewsLetterBox() {
    const onSubmitHandler=(event)=>{
event.preventDefault();
    }
    return (
        <div className="text-center " >
            <p className="text-2xl font-medium text-gray-800">Subscribe now and get 20% off on your first oder</p>
            <p className="text-gray-400 mt-3 ">Exclusive previews, early access, and curated style inspiration — straight to your inbox</p>
            <form onSubmit={onSubmitHandler} className="w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3 " >
                <input className="w-full sm:flex-1 outline-none " type="email" placeholder="Enter your email" required />
                <button className="cursor-pointer bg-black text-white text-xs px-10 py-4 rounded" type="submit">SUBSCRIBE</button>
            </form>
        </div>
    )
}