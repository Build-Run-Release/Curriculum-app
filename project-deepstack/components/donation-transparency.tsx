import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Server, Globe, GraduationCap } from 'lucide-react';

const expenseCategories = [
  {
    icon: Server,
    category: 'Server Costs',
    amount: '$2,450',
    percentage: 45,
    description: 'Cloud hosting, databases, and infrastructure'
  },
  {
    icon: Globe,
    category: 'CDN & Bandwidth',
    amount: '$1,200',
    percentage: 22,
    description: 'Content delivery and global distribution'
  },
  {
    icon: DollarSign,
    category: 'API Credits',
    amount: '$880',
    percentage: 16,
    description: 'Third-party services and integrations'
  },
  {
    icon: GraduationCap,
    category: 'Scholarships',
    amount: '$920',
    percentage: 17,
    description: 'Supporting learners in need'
  },
];

export function DonationTransparency() {
  const totalExpenses = '$5,450';

  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Donation Transparency
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Every dollar is accounted for. See exactly where your donations go.
          </p>
        </div>
        
        <div className="mt-12">
          <div className="text-center mb-8">
            <div className="text-4xl font-bold text-primary">{totalExpenses}</div>
            <div className="text-lg text-muted-foreground">Total Monthly Expenses</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expenseCategories.map((expense, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <expense.icon className="h-4 w-4 text-primary" />
                    </div>
                    <CardTitle className="text-sm">{expense.category}</CardTitle>
                  </div>
                  <div className="text-2xl font-bold">{expense.amount}</div>
                  <div className="text-sm text-muted-foreground">
                    {expense.percentage}% of total
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-xs text-muted-foreground">
                    {expense.description}
                  </p>
                  <div className="mt-3 w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${expense.percentage}%` }}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Financial reports updated monthly. 
              <a href="/financials" className="text-primary hover:underline ml-1">
                View detailed reports
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
