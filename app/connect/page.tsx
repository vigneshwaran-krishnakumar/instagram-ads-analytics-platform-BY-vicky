"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Instagram, 
  Loader2, 
  CheckCircle2, 
  ExternalLink, 
  Shield, 
  BarChart3, 
  Users,
  Sparkles,
  ArrowRight,
  Link2
} from "lucide-react";

const permissions = [
  {
    icon: BarChart3,
    title: "Ads Insights",
    description: "View performance metrics for your ad campaigns",
  },
  {
    icon: Users,
    title: "Audience Data",
    description: "Access demographic information about your audience",
  },
  {
    icon: Shield,
    title: "Business Profile",
    description: "Read your Instagram Business profile information",
  },
];

export default function ConnectPage() {
  const [step, setStep] = useState<"intro" | "connecting" | "success">("intro");
  const { connectInstagram, instagramAccount, user } = useAuth();
  const router = useRouter();

  const handleConnect = async () => {
    setStep("connecting");
    
    // Simulate OAuth popup flow
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Open simulated popup
    const popup = window.open(
      "about:blank",
      "instagram_oauth",
      "width=500,height=700,left=100,top=100"
    );
    
    if (popup) {
      popup.document.write(`
        <html>
          <head>
            <title>Connect to Instagram</title>
            <style>
              body { 
                font-family: system-ui, sans-serif; 
                background: linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                height: 100vh;
                margin: 0;
                color: white;
              }
              .container { 
                background: rgba(255,255,255,0.95); 
                padding: 40px; 
                border-radius: 16px; 
                text-align: center;
                color: #262626;
                max-width: 350px;
              }
              h2 { margin: 0 0 10px; font-weight: 600; }
              p { color: #737373; margin: 0 0 20px; font-size: 14px; }
              .spinner { 
                width: 40px; 
                height: 40px; 
                border: 3px solid #dbdbdb; 
                border-top: 3px solid #833ab4; 
                border-radius: 50%; 
                animation: spin 1s linear infinite;
                margin: 20px auto;
              }
              @keyframes spin { 
                0% { transform: rotate(0deg); } 
                100% { transform: rotate(360deg); } 
              }
            </style>
          </head>
          <body>
            <div class="container">
              <h2>Connecting to Instagram</h2>
              <p>Authorizing Sponsored Analytics...</p>
              <div class="spinner"></div>
              <p style="font-size: 12px;">This window will close automatically</p>
            </div>
          </body>
        </html>
      `);
      
      // Close popup after delay and complete connection
      setTimeout(() => {
        popup.close();
        connectInstagram().then(() => {
          setStep("success");
        });
      }, 2500);
    } else {
      // Popup blocked, do inline connection
      await connectInstagram();
      setStep("success");
    }
  };

  const handleContinue = () => {
    router.push("/");
  };

  const handleSkip = () => {
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary via-accent to-primary mb-4">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Sponsored Analytics</h1>
          {user && (
            <p className="text-sm text-muted-foreground mt-1">Welcome, {user.name}!</p>
          )}
        </div>

        {/* Intro Step */}
        {step === "intro" && (
          <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-2">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-xl">Connect Your Instagram Business Account</CardTitle>
              <CardDescription>
                Link your Instagram Business account to unlock powerful analytics
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Permissions List */}
              <div className="space-y-3">
                <p className="text-sm font-medium text-foreground">What we will access:</p>
                {permissions.map((perm) => (
                  <div key={perm.title} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <perm.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{perm.title}</p>
                      <p className="text-xs text-muted-foreground">{perm.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Security Note */}
              <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/10">
                <Shield className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-xs text-muted-foreground">
                  Your data is encrypted and secure. We never post to your account or share your information.
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Button
                  className="w-full h-12 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90 transition-opacity text-white"
                  onClick={handleConnect}
                >
                  <Instagram className="w-5 h-5 mr-2" />
                  Connect Instagram Business Account
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={handleSkip}
                >
                  Skip for now
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Connecting Step */}
        {step === "connecting" && (
          <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="py-12 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Connecting...</h2>
              <p className="text-muted-foreground">
                Please complete the authorization in the popup window
              </p>
            </CardContent>
          </Card>
        )}

        {/* Success Step */}
        {step === "success" && (
          <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="py-8 text-center space-y-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-green-500/10 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Successfully Connected!</h2>
                <p className="text-muted-foreground">
                  Your Instagram Business account is now linked
                </p>
              </div>

              {instagramAccount && (
                <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-muted/50">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] flex items-center justify-center">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-foreground">@{instagramAccount.username}</p>
                    <p className="text-sm text-muted-foreground">
                      {instagramAccount.followersCount.toLocaleString()} followers
                    </p>
                  </div>
                  <Link2 className="w-5 h-5 text-green-500 ml-auto" />
                </div>
              )}

              <Button
                className="w-full h-12 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
                onClick={handleContinue}
              >
                Go to Dashboard
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
