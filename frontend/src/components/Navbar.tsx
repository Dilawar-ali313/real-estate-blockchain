import API from "@/lib/api";
import{ useEffect } from "react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Building2, Menu, X, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useWallet } from "@/components/context/WalletContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { walletAddress, connectWallet } = useWallet();
  const location = useLocation();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/register", label: "Register Property" },
    { href: "/verify", label: "Verify Ownership" },
    { href: "/dashboard", label: "Dashboard" },
  ];

  const truncate = (addr: string) =>
    `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  useEffect(() => {
  const handler = () => {
    connectWallet();
  };

  window.addEventListener("CONNECT_WALLET", handler);

  return () => {
    window.removeEventListener("CONNECT_WALLET", handler);
  };
}, [connectWallet]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="font-black text-lg">
              Monkschain <span className="text-accent">2026</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "px-4 py-2 text-sm font-medium",
                  location.pathname === link.href
                    ? "text-accent"
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Wallet */}
          <div className="hidden md:flex items-center gap-3">
            {walletAddress ? (
              <div className="flex items-center gap-2">
                <span className="wallet-address">
                  {truncate(walletAddress)}
                </span>
                <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
              </div>
            ) : (
              <Button variant="netflix" size="sm" onClick={connectWallet}>
                <Wallet className="w-4 h-4" />
                Connect Wallet
              </Button>
            )}
          </div>

          {/* Mobile */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;