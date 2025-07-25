
import { cn } from "../../lib/utils";
import { ThemeToggle } from "../../components/ThemeToggle";
import { LoginForm } from "../../components/LoginForm";
//import Image from "next/image";

export default function LoginPage() {
  return (
        <div className={cn("min-h-screen bg-background text-foreground transition-colors")}>
          <div className="flex min-h-screen">
            {/* Left side with image and text */}
            <div className="relative hidden w-1/2 lg:block p-10 border-r overflow-hidden">
              {/*<Image
                src="/heropage.webp"
                alt="Hero background"
                fill
                className="object-cover"
                priority
              />*/}
            </div>

            {/* Right side with login form */}
            <div className="w-full lg:w-1/2 flex flex-col">
              <div className="flex justify-end p-4">
                <ThemeToggle />
              </div>
              <div className="container flex flex-col items-center justify-center flex-grow">
                <div className="mx-auto flex w-full flex-col justify-center space-y-7 sm:w-[385px]">
                  <div className="flex flex-col space-y-2 text-center">
                    <h1 className="text-4xl font-semibold tracking-tight text-foreground">Login</h1>
                    <p className="text-base text-muted-foreground">
                      Enter your email and password to login to your account
                    </p>
                  </div>
                  <LoginForm />
                </div>
              </div>
            </div>
          </div>
        </div>
  );
}