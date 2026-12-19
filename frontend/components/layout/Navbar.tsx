import Link from "next/link";
type NavbarProps = { title: string, homeText?: string, about?: string, loginText?: string };

export default function Navbar({ title, homeText = "Home", about = "About", loginText = "Login" }: NavbarProps) {
    const menuItems = [
  { name: homeText, href: "/" },
  { name: about, href: "/about" },
];
    return (
        <div className="pt-5 px-10 pb-10 sm:px-25 "  >

            <nav className="flex-col sm:flex-row  rounded-full flex items-center bg-indigo-950 px-6 py-4 text-white justify-between">
                <span className="font-bold">{title}</span>
                <div className="pt-5 px-3 sm:px-10 flex gap-5 pb-10 items-center">
                    
                    {menuItems.map((items) => (
                        <Link key={items.name} href={items.href} className="hover:text-indigo-300 motion-safe:hover:scale-105 motion-safe:transition motion-safe:duration-200">
                            {items.name}
                        </Link>))}
                   
                    <button type="button" disabled className="bg-indigo-100 text-indigo-600 font-bold rounded-lg py-2 px-4 hover:bg-indigo-200 hover:text-indigo-900 motion-safe:hover:scale-105 motion-safe:transition motion-safe:duration-200">
                        {loginText}
                    </button>
                </div>

            </nav>
        </div>
    );
}
