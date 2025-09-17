import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Lock, Star, Play } from "lucide-react";

interface Level {
  id: number;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  stars: number;
  isCompleted: boolean;
  isUnlocked: boolean;
  description: string;
}

interface LevelGridProps {
  levels: Level[];
  onLevelSelect: (levelId: number) => void;
  languageName: string;
}

export const LevelGrid = ({ levels, onLevelSelect, languageName }: LevelGridProps) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'difficulty-easy';
      case 'Medium': return 'difficulty-medium';
      case 'Hard': return 'difficulty-hard';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <div className="inline-block p-1 bg-gradient-primary rounded-full">
          <div className="bg-background px-6 py-2 rounded-full">
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              {languageName} Challenges
            </h1>
          </div>
        </div>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Master {languageName} through hands-on coding challenges. Complete levels to unlock advanced topics and earn achievements!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {levels.map((level, index) => (
          <Card 
            key={level.id} 
            className={`group transition-all duration-500 hover-scale cursor-pointer shadow-card hover:shadow-elegant animate-fade-in ${
              level.isCompleted ? 'ring-2 ring-success/30 bg-gradient-to-br from-success/5 to-transparent' : 'hover:bg-accent/30'
            }`}
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => onLevelSelect(level.id)}
          >
            <CardContent className="p-6 select-none">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <span className="text-3xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">
                      {index + 1}
                    </span>
                    {level.isCompleted && (
                      <div className="absolute -top-1 -right-1">
                        <CheckCircle className="h-5 w-5 text-success animate-pulse-glow" />
                      </div>
                    )}
                  </div>
                </div>
                
                {level.isCompleted && level.stars > 0 && (
                  <div className="flex items-center gap-1 success-bounce">
                    {[...Array(3)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 transition-all duration-200 ${
                          i < level.stars
                            ? 'text-amber-500 fill-current animate-pulse-glow'
                            : 'text-muted/30'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                  {level.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                  {level.description}
                </p>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-border/50">
                <Badge 
                  variant="secondary" 
                  className={`${getDifficultyColor(level.difficulty)} font-medium transition-all duration-200 hover:scale-105`}
                >
                  {level.difficulty}
                </Badge>
                
                <Button
                  size="sm"
                  variant={level.isCompleted ? "success" : "default"}
                  onClick={(e) => {
                    e.stopPropagation();
                    onLevelSelect(level.id);
                  }}
                  className="group-hover:scale-105 transition-all duration-200"
                >
                  {level.isCompleted ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Replay
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-1" />
                      Start
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};