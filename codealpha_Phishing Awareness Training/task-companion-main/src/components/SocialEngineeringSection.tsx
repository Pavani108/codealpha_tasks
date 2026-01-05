import { User, Phone, Building, Gift, Clock, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const tactics = [
  {
    icon: User,
    title: "Pretexting",
    description: "Attackers create a fabricated scenario to gain your trust, often impersonating IT support, bank officials, or colleagues.",
    example: "\"Hi, I'm from IT. We detected a virus on your computer and need your password to fix it.\"",
  },
  {
    icon: Gift,
    title: "Baiting",
    description: "Offering something enticing to spark curiosity or greed, like free software, gift cards, or exclusive content.",
    example: "A USB drive labeled \"Salary Information 2024\" left in the parking lot.",
  },
  {
    icon: Clock,
    title: "Urgency & Fear",
    description: "Creating panic to bypass rational thinking by claiming accounts will be closed or legal action will be taken.",
    example: "\"Your account will be permanently deleted in 2 hours unless you verify now!\"",
  },
  {
    icon: Users,
    title: "Authority",
    description: "Impersonating executives, law enforcement, or trusted organizations to command compliance.",
    example: "An email appearing to be from your CEO asking for an urgent wire transfer.",
  },
  {
    icon: Phone,
    title: "Vishing",
    description: "Voice phishing through phone calls, often using spoofed caller IDs to appear legitimate.",
    example: "A call from \"Microsoft Support\" claiming your computer is sending error reports.",
  },
  {
    icon: Building,
    title: "Tailgating",
    description: "Physically following authorized personnel into restricted areas by exploiting politeness.",
    example: "Someone carrying boxes asks you to hold the door to a secure area.",
  },
];

const SocialEngineeringSection = () => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tactics.map((tactic, index) => {
        const Icon = tactic.icon;
        return (
          <Card 
            key={index} 
            className="glass-card group hover:shadow-xl transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-warning/10 text-warning group-hover:bg-warning group-hover:text-warning-foreground transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-lg">{tactic.title}</h3>
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                {tactic.description}
              </p>
              <div className="bg-muted rounded-lg p-3">
                <p className="text-xs italic text-muted-foreground">
                  "{tactic.example}"
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default SocialEngineeringSection;
