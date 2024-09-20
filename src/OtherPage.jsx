import React from 'react'
import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function OtherPage() {
    // Only if we do not put a custom bar
    useDocumentTitle("OtherPage");
    
    
    return (
        <div className='flex flex-col justify-center items-center min-h-screen max-h-screen bg-zinc-950'>
            <div className='font-bold text-white'>OtherPage</div>
            <Link to="/main_window" className='font-bold text-blue-600'>Home</Link>
        </div>
    )
}
