import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Wallet, CreditCard, Bitcoin } from 'lucide-react';

export default function DonatePage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <Heart className="h-16 w-16 text-red-500 mx-auto mb-6" />
        <h1 className="text-4xl font-bold mb-4">Support DeepStack</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          Your donations help us keep the platform running and provide free education 
          to developers worldwide.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Credit Card
            </CardTitle>
            <CardDescription className="text-slate-400">
              Quick and secure payment
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" asChild>
              <Link href="/donate/card">Donate with Card</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="h-5 w-5" />
              PayPal
            </CardTitle>
            <CardDescription className="text-slate-400">
              PayPal account or guest checkout
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="outline" asChild>
              <Link href="/donate/paypal">Donate with PayPal</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bitcoin className="h-5 w-5" />
              Crypto
            </CardTitle>
            <CardDescription className="text-slate-400">
              Bitcoin, Ethereum, USDC
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="outline" asChild>
              <Link href="/donate/crypto">Donate with Crypto</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12 text-center">
        <h2 className="text-2xl font-semibold mb-4">Where Your Donation Goes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto text-left">
          <div className="bg-slate-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Server Costs (45%)</h3>
            <p className="text-slate-400 text-sm">Cloud hosting, databases, and infrastructure to keep the platform running 24/7.</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Content Development (30%)</h3>
            <p className="text-slate-400 text-sm">Creating new challenges, curriculum updates, and educational resources.</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Scholarship Fund (15%)</h3>
            <p className="text-slate-400 text-sm">Free access for students and developers from underrepresented communities.</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Platform Improvements (10%)</h3>
            <p className="text-slate-400 text-sm">New features, better IDE, and enhanced learning tools.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
