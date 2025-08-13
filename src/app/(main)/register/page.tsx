import Image from 'next/image';
import { type Metadata } from 'next'
import RegisterForm from '~/components/auth/registerForm';

export const metadata: Metadata = {
  title: 'Register ',
  description: 'Register for Gold Brand to access exclusive features and enjoy a personalized shopping experience.',
}

export default function Register () {

    return (

        
        <div className="flex flex-col md:flex-row sm:h-screen md:mb-11">
                    <div className="relative md:w-1/2 flex flex-col text-center justify-center items-start p-8 md:p-[70px] sm:h-full text-white h-[50vh]">
                        <Image
                            src="/img/lvImg.jpg"
                            alt="Background"
                            className="absolute inset-0 w-full h-full object-cover opacity-75"
                            loading="lazy"  // Lazy load
                            sizes="(max-width: 768px) 100vw, 35vw"   
                            width={100} height={100}
                        />
                         <div className="relative z-10">
                                <h2 className="text-xl md:text-left md:text-[40px] font-bold mb-[-10px] md:mb-[-4px] text-yellow-400" style={{ fontFamily: "'Dancing Script', cursive", zIndex: '100' }}>
                                    Sign Up
                                </h2>
                                <h1 className="text-[80px] text-white md:text-[110px] xxl:text-[190px] md:text-left font-bold">
                                    Create <span className='text-[40px] text-yellow-400 md:text-[40px]' style={{ fontFamily: "'Dancing Script', cursive", zIndex: '100' }}>an </span>
                                    <span className='md:pl-[90px]'> Account </span>
                                </h1>
                                <p className="mt-4 text-white text-xl">Create an account to get started on your journey.</p>
                            </div>
                    </div>

                   <RegisterForm />
                </div>

    );
};

