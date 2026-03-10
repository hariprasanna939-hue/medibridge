import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { UserRole } from '@/types/hospital';
import { Activity, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function Login() {
  const [hospitalId, setHospitalId] = useState('');
  const [otp, setOtp] = useState('');
  // Hardcoded to admin as per request
  const selectedRole: UserRole = 'admin';
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<'id' | 'otp'>('id');

  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleRequestOTP = () => {
    if (hospitalId.length >= 4) {
      setStep('otp');
      toast({
        title: "OTP Sent",
        description: "A verification code has been sent. Use 123456 for demo.",
      });
    }
  };

  const handleLogin = async () => {
    setIsLoading(true);
    const success = await login(hospitalId, otp, selectedRole);
    setIsLoading(false);

    if (success) {
      toast({
        title: "Login Successful",
        description: "Welcome to SmartCare Health System",
      });
      navigate('/dashboard');
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid Hospital ID or OTP. Try OTP: 123456",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary p-12 flex-col justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
            <Activity className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary-foreground">SmartCare</h1>
            <p className="text-sm text-primary-foreground/70">Health System</p>
          </div>
        </div>

        <div>
          <h2 className="text-4xl font-bold text-primary-foreground mb-4">
            AI-Powered Emergency Readiness
          </h2>
          <p className="text-lg text-primary-foreground/80 leading-relaxed">
            Integrated with India's 108 ambulance service. Reduce admission delays,
            receive early alerts, and manage hospital readiness in real-time.
          </p>
        </div>

        <p className="text-sm text-primary-foreground/60">
          © 2026 SmartCare Health. All rights reserved.
        </p>
      </div>

      {/* Right panel - Login form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <Shield className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">SmartCare</h1>
              <p className="text-sm text-muted-foreground">Health System</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">Hospital Login</h2>
            <p className="text-muted-foreground">
              {step === 'id' ? 'Enter your Hospital ID to continue' : 'Enter the OTP sent to your registered number'}
            </p>
          </div>

          {step === 'id' ? (
            <div className="space-y-4">
              <div>
                <Label htmlFor="hospitalId">Hospital ID</Label>
                <Input
                  id="hospitalId"
                  placeholder="Enter Hospital ID (e.g., SCH001)"
                  value={hospitalId}
                  onChange={(e) => setHospitalId(e.target.value.toUpperCase())}
                  className="mt-2 h-12 text-lg"
                />
              </div>
              <Button
                className="w-full h-12 text-base touch-target"
                onClick={handleRequestOTP}
                disabled={hospitalId.length < 4}
              >
                Request OTP
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="otp">One-Time Password</Label>
                  <button
                    onClick={() => setStep('id')}
                    className="text-sm text-primary hover:underline"
                  >
                    Change ID
                  </button>
                </div>
                <Input
                  id="otp"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="mt-2 h-12 text-lg text-center tracking-widest"
                  maxLength={6}
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Demo OTP: <span className="font-mono font-semibold">123456</span>
                </p>
              </div>
              <Button
                className="w-full h-12 text-base touch-target"
                onClick={handleLogin}
                disabled={otp.length !== 6 || isLoading}
              >
                {isLoading ? 'Verifying...' : 'Login'}
              </Button>
            </div>
          )}

          <p className="text-center text-sm text-muted-foreground mt-8">
            Need help? Contact support at{' '}
            <a href="tel:108" className="text-primary font-medium">108</a>
          </p>
        </div>
      </div>
    </div>
  );
}
