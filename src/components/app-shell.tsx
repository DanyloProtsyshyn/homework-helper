import { BookOpen, Brain, FileText, GraduationCap, Home, Layers, Shield, User } from "lucide-react";
import Link from "next/link";
import { auth, signOut } from "@/lib/auth";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/homework", label: "Solver", icon: Brain },
  { href: "/essay", label: "Essay", icon: FileText },
  { href: "/quiz", label: "Quiz", icon: GraduationCap },
  { href: "/flashcards", label: "Flashcards", icon: Layers },
  { href: "/profile", label: "Profile", icon: User }
];

export async function AppShell({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const userInitial = session?.user.name?.[0] || session?.user.email?.[0] || "S";

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-paper/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-mint text-white">
              <BookOpen size={18} />
            </span>
            Homework Helper
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <button className="button-secondary" type="submit">
                Logout
              </button>
            </form>
            <div className="grid h-10 w-10 place-items-center rounded-md bg-coral font-bold text-white">
              {userInitial.toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-24 space-y-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-white dark:hover:bg-zinc-900">
                <item.icon size={18} />
                {item.label}
              </Link>
            ))}
            {session?.user.role === "ADMIN" ? (
              <Link href="/admin" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-white dark:hover:bg-zinc-900">
                <Shield size={18} />
                Admin
              </Link>
            ) : null}
          </nav>
        </aside>
        <main>{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-zinc-200 bg-white p-2 dark:border-zinc-800 dark:bg-zinc-950 lg:hidden">
        {navItems.slice(0, 5).map((item) => (
          <Link key={item.href} href={item.href} className="grid place-items-center gap-1 rounded-md p-2 text-xs">
            <item.icon size={18} />
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
