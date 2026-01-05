import { Mail, Users, ShieldCheck, HelpCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ModuleSection from "@/components/ModuleSection";
import PhishingExamples from "@/components/PhishingExamples";
import SocialEngineeringSection from "@/components/SocialEngineeringSection";
import BestPractices from "@/components/BestPractices";
import InteractiveQuiz from "@/components/InteractiveQuiz";

const Index = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div id="hero">
        <HeroSection onStartTraining={() => scrollToSection("examples")} />
      </div>

      <ModuleSection
        id="examples"
        title="Recognizing Phishing Attacks"
        subtitle="Learn to identify the telltale signs of phishing emails, fake websites, and malicious links through real-world examples."
        icon={<Mail className="w-6 h-6" />}
      >
        <PhishingExamples />
      </ModuleSection>

      <ModuleSection
        id="tactics"
        title="Social Engineering Tactics"
        subtitle="Understand the psychological manipulation techniques attackers use to trick people into revealing sensitive information."
        icon={<Users className="w-6 h-6" />}
        variant="highlighted"
      >
        <SocialEngineeringSection />
      </ModuleSection>

      <ModuleSection
        id="practices"
        title="Best Practices & Tips"
        subtitle="Follow these essential security practices to protect yourself and your organization from phishing attacks."
        icon={<ShieldCheck className="w-6 h-6" />}
      >
        <BestPractices />
      </ModuleSection>

      <ModuleSection
        id="quiz"
        title="Test Your Knowledge"
        subtitle="Take this interactive quiz to test what you've learned and identify areas for improvement."
        icon={<HelpCircle className="w-6 h-6" />}
        variant="highlighted"
      >
        <InteractiveQuiz />
      </ModuleSection>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ShieldCheck className="w-6 h-6 text-accent" />
            <span className="font-bold text-lg">PhishGuard Training</span>
          </div>
          <p className="text-background/60 text-sm max-w-md mx-auto">
            Stay vigilant. Stay secure. Remember: when in doubt, don't click!
          </p>
          <div className="mt-8 pt-8 border-t border-background/10 text-xs text-background/40">
            © 2024 Phishing Awareness Training. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
