import { useEffect, useState } from 'react'
import mockData from '../utils/Data'
import SpiritualCard from './SpiritualCard'

const Body = () => {
  const [listOfItems, setListOfItems] = useState([])
  const [filterCard, setFilterCard] = useState([])

  useEffect(() => {
       fetchData();
  }, [])

  const fetchData = async () => {
         setListOfItems(mockData);
         setFilterCard(mockData);
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100'>
      <div className='max-w-7xl mx-auto px-4 py-8'>
        
        {/* Shrila Prabhupada Tribute Section */}
        <div className='bg-gradient-to-r from-orange-50 via-yellow-50 to-orange-50 py-12 px-6 mb-12 rounded-2xl shadow-inner'>
          <div className='max-w-4xl mx-auto'>
            <div className='flex flex-col md:flex-row items-center gap-8'>
              {/* Image Section */}
              <div className='flex-shrink-0'>
                <div className='relative'>
                  <img 
                    className='w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-2xl border-4 border-white'
                    src="https://iskconmiyapur.com/wp-content/uploads/2024/03/prabhupada-804x1024-1.jpg"
                    alt="Shrila Prabhupada"
                  />
                  {/* Decorative Ring */}
                  <div className='absolute -inset-2 rounded-full border-2 border-orange-200 animate-pulse'></div>
                </div>
              </div>
              
              {/* Content Section */}
              <div className='text-center md:text-left flex-1'>
                <h2 className='text-3xl md:text-4xl font-bold text-gray-800 mb-2'>
                  All Glories to Shrila Prabhupada
                </h2>
                <p className='text-lg text-gray-600 mb-4 leading-relaxed'>
                  Founder-Acharya of the International Society for Krishna Consciousness
                </p>
                <p className='text-gray-700 leading-relaxed max-w-2xl'>
                  His Divine Grace A.C. Bhaktivedanta Swami Prabhupada brought the timeless wisdom of Vedic literature to the Western world, establishing temples, schools, and communities dedicated to spiritual growth and Krishna consciousness.
                </p>
                
                {/* Decorative Quote */}
                <div className='mt-6 p-4 bg-white/70 rounded-lg border-l-4 border-orange-500'>
                  <p className='text-gray-700 italic'>
                    "The ultimate goal of life is to go back to Godhead"
                  </p>
                  <p className='text-sm text-gray-500 mt-1'>- Shrila Prabhupada</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Title */}
        <div className='text-center mb-12'>
          <h1 className='text-4xl md:text-5xl font-bold text-gray-800 mb-4'>
            Spiritual Wisdom Collection
          </h1>
          <p className='text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed'>
            Discover the profound teachings of ancient Vedic literature through these timeless spiritual texts
          </p>
        </div>

        {/* Cards Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {
            filterCard.map((card) => (
              <SpiritualCard key={card.id} resData={card}/>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Body