import logo from '../assets/Krishna-Kripa-logo.jpg'

const Header = () => {
    return (
        <div className='bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 h-20 items-center flex justify-between px-8 py-4 sticky top-0 z-50 shadow-lg backdrop-blur-sm'>
            <div className='flex items-center'>
                <img className='h-16 w-16 rounded-full shadow-lg border-2 border-white/30' src={logo} alt='Krishna-kripa_logo' />
                <div className='ml-4'>
                    <h1 className='text-white font-bold text-xl'>Krishna Kripa</h1>
                    <p className='text-white/80 text-sm'>Spiritual Wisdom</p>
                </div>
            </div>

            <div className='text-lg'>
                <ul className='flex space-x-8'>
                    <li className='text-white font-semibold hover:text-yellow-200 border-b-2 border-transparent hover:border-yellow-200 transition-all duration-300 cursor-pointer pb-1 px-2'>
                        Home
                    </li>
                    <li className='text-white font-semibold hover:text-yellow-200 border-b-2 border-transparent hover:border-yellow-200 transition-all duration-300 cursor-pointer pb-1 px-2'>
                        About
                    </li>
                    <li className='text-white font-semibold hover:text-yellow-200 border-b-2 border-transparent hover:border-yellow-200 transition-all duration-300 cursor-pointer pb-1 px-2'>
                        Contact Us
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Header