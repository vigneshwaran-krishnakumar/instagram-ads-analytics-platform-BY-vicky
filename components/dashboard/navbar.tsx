"use client";

import { Search, Bell, Instagram, CheckCircle2, AlertCircle, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";

export function Navbar() {
  const { user, instagramAccount, logout, isAuthenticated } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 backdrop-blur-md px-6">
      {/* Search */}
      <div className="relative w-full max-w-md hidden sm:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search campaigns, ads, metrics..."
          className="w-full pl-10 bg-secondary border-border focus:ring-primary"
        />
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 ml-auto">
        {/* Instagram Connection Status */}
        <Badge
          variant="outline"
          className={
            instagramAccount?.isConnected
              ? "hidden sm:flex gap-1.5 bg-green-500/10 text-green-500 border-green-500/30 cursor-pointer hover:bg-green-500/20"
              : "hidden sm:flex gap-1.5 bg-muted text-muted-foreground cursor-pointer hover:bg-muted/80"
          }
          onClick={() => !instagramAccount?.isConnected && router.push("/connect")}
        >
          {instagramAccount?.isConnected ? (
            <>
              <CheckCircle2 className="h-3 w-3" />
              Instagram Connected
            </>
          ) : (
            <>
              <AlertCircle className="h-3 w-3" />
              Connect Instagram
            </>
          )}
        </Badge>

        <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
        </Button>

        {/* User Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-3 px-2">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-foreground">
                  {user?.name || "Guest User"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {instagramAccount?.isConnected 
                    ? `@${instagramAccount.username}` 
                    : "Not connected"}
                </p>
              </div>
              <Avatar className="h-9 w-9 ring-2 ring-primary/20">
                {user?.avatar ? (
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                ) : (
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=guest" alt="Guest" />
                )}
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {user?.name?.charAt(0).toUpperCase() || "G"}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            
            {instagramAccount?.isConnected ? (
              <DropdownMenuItem className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] flex items-center justify-center">
                  <Instagram className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">@{instagramAccount.username}</p>
                  <p className="text-xs text-muted-foreground">
                    {instagramAccount.followersCount.toLocaleString()} followers
                  </p>
                </div>
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem onClick={() => router.push("/connect")}>
                <Instagram className="w-4 h-4 mr-2" />
                Connect Instagram
              </DropdownMenuItem>
            )}
            
            <DropdownMenuSeparator />
            
            {isAuthenticated ? (
              <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
                <LogOut className="w-4 h-4 mr-2" />
                Sign out
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem onClick={() => router.push("/login")}>
                Sign in
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
