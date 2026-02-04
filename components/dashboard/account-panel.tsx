"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRefreshAllData } from "@/hooks/use-instagram-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Instagram,
  RefreshCw,
  Link2,
  Link2Off,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  LogOut,
  Settings,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export function AccountPanel() {
  const { user, instagramAccount, disconnectInstagram, logout, refreshInstagramData, isLoading } = useAuth();
  const refreshAllData = useRefreshAllData();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await Promise.all([
      refreshInstagramData(),
      refreshAllData(),
    ]);
    setIsRefreshing(false);
  };

  if (!user) {
    return null;
  }

  return (
    <Card className="border-border/50 bg-card/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Settings className="w-5 h-5 text-muted-foreground" />
          Account Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* User Info */}
        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
          {user.avatar ? (
            <img
              src={user.avatar || "/placeholder.svg"}
              alt={user.name}
              className="w-10 h-10 rounded-full"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-sm font-medium text-primary">
                {user.name.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="font-medium text-foreground truncate">{user.name}</p>
            <p className="text-sm text-muted-foreground truncate">{user.email}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0 text-muted-foreground hover:text-destructive"
            onClick={logout}
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>

        {/* Instagram Connection Status */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Instagram Connection</span>
            <Badge
              variant={instagramAccount?.isConnected ? "default" : "secondary"}
              className={instagramAccount?.isConnected 
                ? "bg-green-500/20 text-green-500 hover:bg-green-500/30" 
                : ""
              }
            >
              {instagramAccount?.isConnected ? (
                <>
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Connected
                </>
              ) : (
                <>
                  <AlertCircle className="w-3 h-3 mr-1" />
                  Not Connected
                </>
              )}
            </Badge>
          </div>

          {instagramAccount?.isConnected ? (
            <div className="space-y-3">
              {/* Instagram Account Info */}
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-[#833ab4]/10 via-[#fd1d1d]/10 to-[#fcb045]/10 border border-primary/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">
                    @{instagramAccount.username}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="w-3 h-3" />
                    {instagramAccount.followersCount.toLocaleString()} followers
                  </div>
                </div>
                <Link2 className="w-4 h-4 text-green-500 flex-shrink-0" />
              </div>

              {/* Last Sync */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Last synced
                </span>
                <span className="text-foreground">
                  {instagramAccount.lastSyncTime
                    ? formatDistanceToNow(instagramAccount.lastSyncTime, { addSuffix: true })
                    : "Never"}
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-transparent"
                  onClick={handleRefresh}
                  disabled={isRefreshing || isLoading}
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                  Refresh Data
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={disconnectInstagram}
                >
                  <Link2Off className="w-4 h-4 mr-2" />
                  Disconnect
                </Button>
              </div>
            </div>
          ) : (
            <Button
              className="w-full bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90 text-white"
              onClick={() => window.location.href = "/connect"}
            >
              <Instagram className="w-4 h-4 mr-2" />
              Connect Instagram Account
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
