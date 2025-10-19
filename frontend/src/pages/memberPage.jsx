import React from 'react'
import Logo from '@/assets/Logo.png'
import MemberCards from '@/components/MemberCards'
import AddMember from '@/components/AddMember'


const MemberPage = () => {
  return (
    <div className='h-screen w-screen'>
      <div className='h-[20%] flex justify-between items-center pt-10 px-20'>
        <img src={Logo} className='h-full'/>
        <button className='flex items-center  justify-center main-color text-white rounded-lg h-10 w-30 p-3 cursor-pointer'>Back</button>
      </div>
      <div className='px-20 mt-10 gap-10 flex flex-wrap'>

      </div>
    </div>
  )
}

export default MemberPage
