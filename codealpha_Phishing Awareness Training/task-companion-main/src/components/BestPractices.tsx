import { CheckCircle, Shield, Eye, Lock, RefreshCw, MessageSquareWarning } from "lucide-react";

const practices = [
  {
    icon: Eye,
    title: "Verify the Sender",
    tips: [
      "Check email addresses carefully for misspellings",
      "Hover over links before clicking to see the actual URL",
      "Call the organization directly using official contact info",
    ],
  },
  {
    icon: Shield,
    title: "Think Before You Click",
    tips: [
      "Never click links in unexpected emails",
      "Don't download attachments from unknown senders",
      "When in doubt, navigate to websites directly",
    ],
  },
  {
    icon: Lock,
    title: "Protect Your Credentials",
    tips: [
      "Never share passwords via email or phone",
      "Use unique passwords for each account",
      "Enable multi-factor authentication (MFA)",
    ],
  },
  {
    icon: RefreshCw,
    title: "Stay Updated",
    tips: [
      "Keep your software and antivirus up to date",
      "Learn about the latest phishing techniques",
      "Participate in regular security training",
    ],
  },
  {
    icon: MessageSquareWarning,
    title: "Report Suspicious Activity",
    tips: [
      "Report phishing attempts to your IT team",
      "Forward suspicious emails to security",
      "Document and share new threats with colleagues",
    ],
  },
];

const BestPractices = () => {
  return (
    <div className="space-y-6">
      {practices.map((practice, index) => {
        const Icon = practice.icon;
        return (
          <div 
            key={index}
            className="flex gap-6 p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-all animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="shrink-0">
              <div className="w-14 h-14 rounded-xl bg-gradient-success flex items-center justify-center shadow-lg">
                <Icon className="w-7 h-7 text-success-foreground" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-3">{practice.title}</h3>
              <ul className="space-y-2">
                {practice.tips.map((tip, i) => (
                  <li key={i} className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BestPractices;
