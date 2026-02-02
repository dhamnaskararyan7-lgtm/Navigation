import "./globals.css";
import Topbar from "./components/Topbar";
import Sidebar from "./components/Sidebar";
import Providers from "./providers";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-black dark:bg-slate-950 dark:text-white transition-colors">
        <Providers>
          <div className="flex min-h-screen overflow-hidden">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex flex-1 flex-col">
              {/* Topbar */}
              <Topbar />

              {/* Page Content */}
              <main
                className="
                  flex-1 overflow-y-auto
                  p-4 md:p-6
                "
              >
                {children}
              </main>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
