import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Trophy, Star, Lock } from "lucide-react";

interface LanguageCardProps {
  language: {
    id: string;
    name: string;
    description: string;
    icon: string;
    color: string;
    totalLevels: number;
    completedLevels: number;
    stars: number;
    isUnlocked: boolean;
  };
  onSelect: (languageId: string) => void;
}

export const LanguageCard = ({ language, onSelect }: LanguageCardProps) => {
  const total = language.totalLevels || 0;
  const completed = language.completedLevels || 0;
  const progressPercentage = total > 0 ? (completed / total) * 100 : 0;

  return (
    <Card className={`hover:shadow-lg transition-all duration-300 hover-scale ${!language.isUnlocked ? 'opacity-50' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`text-4xl p-2 rounded-lg bg-gradient-to-br ${language.color}`}>
              {language.icon}
            </div>
            <div>
              <CardTitle className="flex items-center gap-2">
                {language.name}
                {!language.isUnlocked && <Lock className="h-4 w-4 text-muted-foreground" />}
              </CardTitle>
              <CardDescription className="text-sm">
                {language.description}
              </CardDescription>
            </div>
          </div>
          {language.isUnlocked && (
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-500 fill-current" />
              <span className="font-semibold text-sm">{language.stars}</span>
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">
              {language.completedLevels}/{language.totalLevels} levels
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <Badge variant="outline" className="text-xs">
              {language.totalLevels} Levels
            </Badge>
            {language.completedLevels > 0 && (
              <Badge variant="secondary" className="text-xs flex items-center gap-1">
                <Trophy className="h-3 w-3" />
                {Math.round(progressPercentage)}% Complete
              </Badge>
            )}
          </div>
          
          <Button 
            onClick={() => onSelect(language.id)}
            disabled={!language.isUnlocked}
            size="sm"
            className="hover-scale"
          >
            {language.completedLevels === 0 ? 'Start' : 'Continue'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};