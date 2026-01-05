import { AlertCircle, CheckCircle, XCircle, Mail, Globe, Link2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const examples = [
  {
    type: "email",
    title: "Fake Bank Alert",
    icon: Mail,
    preview: {
      from: "security@bank0famerica.com",
      subject: "Urgent: Your account has been compromised!",
      body: "Dear Valued Customer, We detected suspicious activity on your account. Click here immediately to verify your identity or your account will be suspended within 24 hours.",
    },
    redFlags: [
      "Misspelled domain (0 instead of O)",
      "Creates urgency with threats",
      "Generic greeting instead of your name",
      "Asks to click suspicious link",
    ],
  },
  {
    type: "website",
    title: "Fake Login Page",
    icon: Globe,
    preview: {
      url: "https://paypa1-secure.com/login",
      description: "A website that looks exactly like PayPal but with a slightly different URL",
    },
    redFlags: [
      "URL uses '1' instead of 'l'",
      "No padlock or wrong certificate",
      "Asks for more info than usual",
      "Poor grammar in footer text",
    ],
  },
  {
    type: "link",
    title: "Malicious Link",
    icon: Link2,
    preview: {
      display: "https://microsoft.com/security-update",
      actual: "https://microsoft.security-update.malicious-site.com",
      description: "Hover text shows a completely different destination",
    },
    redFlags: [
      "Display text differs from actual URL",
      "Uses subdomains to appear legitimate",
      "Unsolicited security update request",
      "Link embedded in unexpected email",
    ],
  },
];

const PhishingExamples = () => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {examples.map((example, index) => {
        const Icon = example.icon;
        return (
          <Card 
            key={index} 
            className="glass-card overflow-hidden animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardHeader className="bg-danger/5 border-b border-danger/10">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Icon className="w-5 h-5 text-danger" />
                  {example.title}
                </CardTitle>
                <Badge variant="destructive" className="text-xs">
                  EXAMPLE
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              {example.type === "email" && (
                <div className="bg-muted rounded-lg p-4 mb-4 text-sm font-mono">
                  <div className="text-muted-foreground">
                    <span className="font-semibold">From:</span> {example.preview.from}
                  </div>
                  <div className="text-foreground font-semibold mt-1">
                    {example.preview.subject}
                  </div>
                  <div className="text-muted-foreground mt-2 text-xs">
                    {example.preview.body}
                  </div>
                </div>
              )}
              
              {example.type === "website" && (
                <div className="bg-muted rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2 bg-background rounded px-3 py-2 text-sm font-mono">
                    <XCircle className="w-4 h-4 text-danger" />
                    <span className="text-danger">{example.preview.url}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {example.preview.description}
                  </p>
                </div>
              )}
              
              {example.type === "link" && (
                <div className="bg-muted rounded-lg p-4 mb-4 text-sm">
                  <div className="mb-2">
                    <span className="text-xs text-muted-foreground">Displays as:</span>
                    <div className="text-primary underline">{example.preview.display}</div>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">Actually goes to:</span>
                    <div className="text-danger font-mono text-xs break-all">{example.preview.actual}</div>
                  </div>
                </div>
              )}
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-danger">
                  <AlertCircle className="w-4 h-4" />
                  Red Flags:
                </div>
                <ul className="space-y-1">
                  {example.redFlags.map((flag, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <XCircle className="w-4 h-4 text-danger shrink-0 mt-0.5" />
                      {flag}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default PhishingExamples;
