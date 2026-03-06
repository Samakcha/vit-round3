import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import { Navbar } from '@/components/navbar';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SidebarProvider>
            <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
                <AppSidebar />
                <div className="flex flex-1 flex-col">
                    <Navbar />
                    <main className="flex-1 p-6 lg:p-10">
                        {children}
                    </main>
                </div>
            </div>
        </SidebarProvider>
    );
}
