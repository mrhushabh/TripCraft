import { NavLink } from 'react-router-dom';
import { Map, LayoutDashboard, Compass, PieChart, Settings, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function Sidebar() {
    const links = [
        { to: '/', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/trips', label: 'My Trips', icon: Map },
        { to: '/discovery', label: 'Discovery', icon: Compass },
        { to: '/analytics', label: 'Analytics', icon: PieChart },
    ];

    return (
        <aside className="w-64 border-r bg-card min-h-screen flex flex-col p-4">
            <div className="flex items-center gap-2 px-2 mb-8">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <Map className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">TripCraft</span>
            </div>

            <nav className="flex-1 space-y-2">
                {links.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )
                        }
                    >
                        <link.icon className="w-4 h-4" />
                        {link.label}
                    </NavLink>
                ))}
            </nav>

            <div className="pt-4 border-t">
                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        cn(
                            "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors mb-2",
                            isActive
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )
                    }
                >
                    <Settings className="w-4 h-4" />
                    Settings
                </NavLink>
                <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:text-red-600 hover:bg-red-50">
                    <LogOut className="w-4 h-4" />
                    Logout
                </Button>
            </div>
        </aside>
    );
}
