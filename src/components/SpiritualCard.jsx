const SpiritualCard = ({resData}) => {
    const {title, description, imageUrl} = resData
    
    return (
        <div className='bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden cursor-pointer group'>
            {/* Image Section */}
            <div className='relative overflow-hidden'>
                <img 
                    className='w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500' 
                    src={imageUrl}
                    alt={title}
                />
                {/* Gradient Overlay */}
                <div className='absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
            </div>
            
            {/* Content Section */}
            <div className='p-6'>
                {/* Title */}
                <h2 className='text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-orange-600 transition-colors duration-200'>
                    {title}
                </h2>
                
                {/* Description */}
                <p className='text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3'>
                    {description}
                </p>
                
                {/* Action Button */}
                <div className='flex justify-between items-center'>
                    <button className='bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg font-medium hover:from-orange-600 hover:to-red-600 transform hover:scale-105 transition-all duration-200 shadow-md'>
                        Listen Now
                    </button>
                    <div className='text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SpiritualCard