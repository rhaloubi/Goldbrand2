import Image from 'next/image';
import LoginForm from '~/components/auth/loginForm';
import { type Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Login | Gold Brand',
  description: 'Sign in to your Gold Brand account to access your profile, orders, and wishlist.',
}

const Login = () => {

    return (

        
        <div className="flex flex-col md:flex-row sm:h-screen md:mb-11">
                    <div className="relative md:w-1/2 flex flex-col text-center justify-center items-start p-8 md:p-[70px] sm:h-full text-white h-[50vh]">
                        <Image
                            src="/img/gucciImg.jpg"
                            alt="Background"
                            className="absolute inset-0 w-full h-full object-cover opacity-75"
                            loading="lazy"  // Lazy load
                            sizes="(max-width: 768px) 100vw, 35vw"   
                            width={100} height={100}
                        />
                        <div className="relative z-10">
                            <h2 className="text-xl text-left md:text-[35px] font-bold mb-[-10px] md:mb-[-4px] text-yellow-400" style={{ fontFamily: "'Dancing Script', cursive", zIndex: '100' }}>
                                Log in
                            </h2>
                            <h1 className="text-[80px] text-white md:text-[120px]  font-bold">
                                WELCOME BACK
                            </h1>
                            <p className="mt-4 text-white text-xl">Sign back in to your account.</p>
                        </div>
                    </div>

                   <LoginForm />

                </div>

    );
};

export default Login;
