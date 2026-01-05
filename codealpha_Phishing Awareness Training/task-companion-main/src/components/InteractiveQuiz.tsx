import { useState } from "react";
import { CheckCircle, XCircle, ArrowRight, RotateCcw, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const questions = [
  {
    question: "You receive an email from 'security@amaz0n.com' asking you to verify your account. What should you do?",
    options: [
      "Click the link and enter your credentials",
      "Ignore the email and go directly to Amazon.com to check your account",
      "Reply asking for more information",
      "Forward it to your friends to warn them",
    ],
    correct: 1,
    explanation: "Always navigate directly to websites rather than clicking email links. The '0' instead of 'o' is a common phishing trick.",
  },
  {
    question: "Someone calls claiming to be from Microsoft, saying your computer has a virus. They ask for remote access. What do you do?",
    options: [
      "Give them access to fix the problem quickly",
      "Ask them for their employee ID and call Microsoft back",
      "Hang up immediately - Microsoft doesn't make unsolicited calls",
      "Let them run a quick scan since it's free",
    ],
    correct: 2,
    explanation: "Microsoft and other tech companies never make unsolicited calls about computer problems. This is a common vishing (voice phishing) scam.",
  },
  {
    question: "Which of these URLs is most likely legitimate?",
    options: [
      "https://paypal.com.account-verify.com/login",
      "https://www.paypa1.com/login",
      "https://www.paypal.com/us/signin",
      "http://paypal-security.net/verify",
    ],
    correct: 2,
    explanation: "Only the official PayPal domain (paypal.com) with HTTPS is legitimate. Others use subdomains, misspellings, or different domains to deceive.",
  },
  {
    question: "Your CEO emails you urgently requesting a wire transfer to a new vendor. The email looks legitimate. What should you do?",
    options: [
      "Process the transfer immediately since it's urgent",
      "Reply to the email asking for more details",
      "Call the CEO using a known phone number to verify",
      "Forward it to accounting to handle",
    ],
    correct: 2,
    explanation: "Business Email Compromise (BEC) scams impersonate executives. Always verify unusual requests through a separate channel like a phone call.",
  },
  {
    question: "You find a USB drive in the parking lot labeled 'Confidential - Salary Info'. What should you do?",
    options: [
      "Plug it into your computer to find the owner",
      "Turn it in to IT or security without plugging it in",
      "Plug it into a personal device instead",
      "Leave it where you found it",
    ],
    correct: 1,
    explanation: "Unknown USB drives can contain malware that infects your computer when plugged in. This is a common 'baiting' attack. Always turn them in to IT.",
  },
];

const InteractiveQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const handleAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setIsComplete(false);
  };

  const progress = ((currentQuestion + (showResult ? 1 : 0)) / questions.length) * 100;

  if (isComplete) {
    const percentage = Math.round((score / questions.length) * 100);
    const isPassing = percentage >= 80;
    
    return (
      <Card className="glass-card max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className={cn(
            "w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6",
            isPassing ? "bg-gradient-success" : "bg-gradient-warning"
          )}>
            <Trophy className="w-12 h-12 text-primary-foreground" />
          </div>
          <h3 className="text-2xl font-bold mb-2">Quiz Complete!</h3>
          <p className="text-4xl font-bold text-primary mb-4">
            {score}/{questions.length}
          </p>
          <p className="text-muted-foreground mb-6">
            {isPassing 
              ? "Excellent work! You have a strong understanding of phishing awareness."
              : "Good effort! Review the training materials and try again to improve your score."
            }
          </p>
          <Button onClick={handleRestart} className="gap-2">
            <RotateCcw className="w-4 h-4" />
            Take Quiz Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  const question = questions[currentQuestion];

  return (
    <Card className="glass-card max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-muted-foreground">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className="text-sm font-medium text-primary">
            Score: {score}/{currentQuestion + (showResult ? 1 : 0)}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
        <CardTitle className="mt-6 text-xl leading-relaxed">
          {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {question.options.map((option, index) => {
          const isCorrect = index === question.correct;
          const isSelected = selectedAnswer === index;
          
          return (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={showResult}
              className={cn(
                "w-full p-4 rounded-xl text-left transition-all flex items-center gap-3 border",
                !showResult && "hover:bg-secondary hover:border-primary cursor-pointer",
                showResult && isCorrect && "bg-success/10 border-success",
                showResult && isSelected && !isCorrect && "bg-danger/10 border-danger",
                !showResult && "border-border bg-card"
              )}
            >
              <div className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-sm font-medium",
                showResult && isCorrect && "bg-success text-success-foreground",
                showResult && isSelected && !isCorrect && "bg-danger text-danger-foreground",
                !showResult && "bg-muted text-muted-foreground"
              )}>
                {showResult && isCorrect && <CheckCircle className="w-4 h-4" />}
                {showResult && isSelected && !isCorrect && <XCircle className="w-4 h-4" />}
                {!showResult && String.fromCharCode(65 + index)}
              </div>
              <span className="flex-1">{option}</span>
            </button>
          );
        })}
        
        {showResult && (
          <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20 animate-fade-in">
            <p className="text-sm text-foreground">
              <span className="font-semibold">Explanation: </span>
              {question.explanation}
            </p>
          </div>
        )}
        
        {showResult && (
          <Button 
            onClick={handleNext} 
            className="w-full mt-4 gap-2"
          >
            {currentQuestion < questions.length - 1 ? "Next Question" : "See Results"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default InteractiveQuiz;
