import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, X, Star, ArrowLeft, Lightbulb, Code, Play, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { executeCode, executeJavaScriptClientSide, type TestResult } from "@/services/codeExecution";

interface CodingChallengeProps {
  challenge: {
    id: number;
    title: string;
    description: string;
    difficulty: string;
    language: string;
    instructions: string[];
    starterCode: string;
    solution: string;
    hints: string[];
    testCases: Array<{
      input: string;
      expected: string;
      description: string;
    }>;
  };
  onComplete: (stars: number) => void;
  onBack: () => void;
}

export const CodingChallenge = ({ challenge, onComplete, onBack }: CodingChallengeProps) => {
  const [code, setCode] = useState(challenge.starterCode);
  const [showHints, setShowHints] = useState(false);
  const [currentHint, setCurrentHint] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [hasRun, setHasRun] = useState(false);
  const { toast } = useToast();

  const runCode = async () => {
    setIsRunning(true);
    setAttempts(prev => prev + 1);
    
    try {
      let result;
      
      // For JavaScript, try client-side execution first, then fallback to server
      if (challenge.language.toLowerCase() === 'javascript') {
        result = executeJavaScriptClientSide(code, challenge.testCases);
      } else {
        // Use server-side execution for other languages
        result = await executeCode(code, challenge.language, challenge.testCases);
      }
      
      setTestResults(result.results);
      setHasRun(true);
      
      if (result.summary.allPassed) {
        let stars = 3;
        if (attempts >= 5) stars = 1;
        else if (attempts >= 3) stars = 2;
        if (showHints) stars = Math.max(1, stars - 1);
        
        toast({
          title: "🎉 Challenge Completed!",
          description: `All tests passed! You earned ${stars} star${stars !== 1 ? 's' : ''}!`,
        });
        
        onComplete(stars);
      } else {
        toast({
          title: `${result.summary.passed}/${result.summary.total} tests passed`,
          description: "Some tests failed. Check the results and try again!",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Execution error:', error);
      toast({
        title: "Execution Error",
        description: error instanceof Error ? error.message : "Failed to run code",
        variant: "destructive",
      });
      setTestResults([]);
    } finally {
      setIsRunning(false);
    }
  };

  const showNextHint = () => {
    if (currentHint < challenge.hints.length - 1) {
      setCurrentHint(prev => prev + 1);
    }
    setShowHints(true);
  };

  const getStarsForAttempt = () => {
    let stars = 3;
    if (attempts >= 5) stars = 1;
    else if (attempts >= 3) stars = 2;
    if (showHints) stars = Math.max(1, stars - 1);
    return stars;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{challenge.title}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline">{challenge.language}</Badge>
              <Badge variant="secondary">{challenge.difficulty}</Badge>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="flex items-center gap-1 mb-1">
            <span className="text-sm text-muted-foreground">Potential stars:</span>
            {[...Array(3)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < getStarsForAttempt()
                    ? 'text-yellow-500 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">Attempts: {attempts}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              Challenge
            </CardTitle>
            <CardDescription>{challenge.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="instructions" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="instructions">Instructions</TabsTrigger>
                <TabsTrigger value="tests">Test Cases</TabsTrigger>
                <TabsTrigger value="hints">Hints</TabsTrigger>
              </TabsList>
              
              <TabsContent value="instructions" className="space-y-3">
                <ul className="space-y-2">
                  {challenge.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-primary font-semibold min-w-[20px]">
                        {index + 1}.
                      </span>
                      <span className="text-sm">{instruction}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
              
              <TabsContent value="tests" className="space-y-3">
                {challenge.testCases.map((testCase, index) => {
                  const testResult = testResults.find((_, i) => i === index);
                  const statusIcon = hasRun ? (
                    testResult?.passed ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <X className="h-4 w-4 text-red-500" />
                    )
                  ) : null;

                  return (
                    <div key={index} className={`p-3 border rounded-lg space-y-2 ${
                      hasRun ? (testResult?.passed ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50') : ''
                    }`}>
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm">{testCase.description}</p>
                        {statusIcon}
                      </div>
                      <div className="text-sm space-y-1">
                        <div><strong>Input:</strong> <code className="bg-muted px-1 rounded">{testCase.input}</code></div>
                        <div><strong>Expected:</strong> <code className="bg-muted px-1 rounded">{testCase.expected}</code></div>
                        {testResult && (
                          <div><strong>Actual:</strong> <code className={`px-1 rounded ${
                            testResult.passed ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>{testResult.actual}</code></div>
                        )}
                        {testResult?.error && (
                          <div className="text-red-600 text-xs">
                            <strong>Error:</strong> {testResult.error}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </TabsContent>
              
              <TabsContent value="hints" className="space-y-3">
                {!showHints ? (
                  <div className="text-center py-6">
                    <Lightbulb className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                    <p className="text-muted-foreground mb-4">
                      Need help? Get a hint, but it will reduce your star rating.
                    </p>
                    <Button variant="outline" onClick={showNextHint}>
                      Get First Hint
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {challenge.hints.slice(0, currentHint + 1).map((hint, index) => (
                      <div key={index} className="p-3 bg-muted rounded-lg">
                        <p className="text-sm"><strong>Hint {index + 1}:</strong> {hint}</p>
                      </div>
                    ))}
                    {currentHint < challenge.hints.length - 1 && (
                      <Button variant="outline" size="sm" onClick={showNextHint}>
                        Get Next Hint
                      </Button>
                    )}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Code Editor</CardTitle>
            <CardDescription>
              Write your {challenge.language} code below
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Write your ${challenge.language} code here...`}
              className="min-h-[300px] font-mono text-sm"
            />
            
            <div className="flex gap-2">
              <Button 
                onClick={runCode} 
                className="flex-1" 
                disabled={isRunning}
              >
                {isRunning ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Play className="h-4 w-4 mr-2" />
                )}
                {isRunning ? 'Running...' : 'Run & Test'}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setCode(challenge.starterCode);
                  setTestResults([]);
                  setHasRun(false);
                }}
              >
                Reset
              </Button>
            </div>
            
            {hasRun && testResults.length > 0 && (
              <div className="mt-4 p-3 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">Test Results</h4>
                  <Badge variant={testResults.every(r => r.passed) ? "default" : "destructive"}>
                    {testResults.filter(r => r.passed).length}/{testResults.length} Passed
                  </Badge>
                </div>
                <Progress 
                  value={(testResults.filter(r => r.passed).length / testResults.length) * 100} 
                  className="h-2"
                />
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};