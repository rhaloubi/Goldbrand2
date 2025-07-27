
import "~/styles/admin.css";
import { SessionProvider } from "../../context/SessionContext";
import { ThemeProvider } from "../../components/theme-provider";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
            <ThemeProvider defaultTheme="dark">
              <div >{children}</div>
              </ThemeProvider>
    </SessionProvider>
  );
} 