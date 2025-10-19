import React from 'react'
import {motion} from 'framer-motion'

const Login = () => {
  return (
    <div className='w-screen h-screen bg-black/70 flex items-center justify-center'>
        <motion.div className='glass-card'>
            <div className='w-full flex items-center justify-around text-xl mt-5'>
                <motion.button initial={{ opacity: 0, x: -100, y: 0 }}
      animate={{ opacity: 1, x: 100, y: 100 }}
      transition={{ duration: 0.8 }}
      whileHover={{ scale: 1.2 }} className=' px-4 py-2 rounded-2xl cursor-pointer'>Login</motion.button>
                <button className=' px-4 py-2 rounded-2xl cursor-pointer'>SignUp</button>
            </div>
        </motion.div>
      
    </div>
  )
}

export default Login
