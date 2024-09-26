import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
import SplashScreen from './SplashScreen';

export default function Home() {
    // Only if we do not put a custom bar
    useDocumentTitle("Home");

    return (
        <div className='flex flex-col justify-center items-center min-h-screen max-h-screen bg-zinc-950'>
            <div className='font-bold text-white'>Testing</div>
            <Link to="/otherpage" className='font-bold text-blue-600'>OtherPage</Link>
        </div>
    )
}
