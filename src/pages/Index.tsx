import React, { useState, useEffect } from "react";
import { LanguageCard } from "@/components/LanguageCard";
import { LevelGrid } from "@/components/LevelGrid";
import { CodingChallenge } from "@/components/CodingChallenge";
import { languages, challenges } from "@/data/challenges";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trophy, Target, Zap } from "lucide-react";

const Index = () => {
  const [currentView, setCurrentView] = useState<'home' | 'levels' | 'challenge'>('home');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('');
  const [selectedChallenge, setSelectedChallenge] = useState<number>(0);
  const [userProgress, setUserProgress] = useState(languages);
  const [challengeProgress, setChallengeProgress] = useState<Record<string, Record<number, { isCompleted: boolean; stars: number }>>>({});

  // Load progress from localStorage on component mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('challengeProgress');
    if (savedProgress) {
      try {
        const parsed = JSON.parse(savedProgress);
        setChallengeProgress(parsed);
        console.log('Loaded progress:', parsed);
      } catch (error) {
        console.error('Error loading progress:', error);
      }
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('challengeProgress', JSON.stringify(challengeProgress));
  }, [challengeProgress]);

  const handleLanguageSelect = (languageId: string) => {
    setSelectedLanguage(languageId);
    setCurrentView('levels');
  };

  const handleLevelSelect = (levelId: number) => {
    setSelectedChallenge(levelId);
    setCurrentView('challenge');
  };

  const handleChallengeComplete = (stars: number) => {
    console.log('Challenge completed:', { selectedLanguage, selectedChallenge, stars });
    
    // Update challenge progress
    setChallengeProgress(prev => {
      const newProgress = {
        ...prev,
        [selectedLanguage]: {
          ...prev[selectedLanguage],
          [selectedChallenge]: {
            isCompleted: true,
            stars: Math.max(stars, prev[selectedLanguage]?.[selectedChallenge]?.stars || 0)
          }
        }
      };
      
      console.log('New challenge progress:', newProgress);
      
      // Update language progress based on challenge progress
      setUserProgress(userPrev => userPrev.map(lang => {
        if (lang.id === selectedLanguage) {
          const wasCompleted = prev[selectedLanguage]?.[selectedChallenge]?.isCompleted || false;
          const currentStars = prev[selectedLanguage]?.[selectedChallenge]?.stars || 0;
          const newStars = Math.max(stars, currentStars);
          const starDifference = newStars - currentStars;
          
          const updatedLang = {
            ...lang,
            completedLevels: lang.completedLevels + (wasCompleted ? 0 : 1),
            stars: lang.stars + starDifference
          };
          
          console.log('Updated language progress:', updatedLang);
          return updatedLang;
        }
        return lang;
      }));
      
      return newProgress;
    });

    setTimeout(() => {
      setCurrentView('levels');
    }, 2000);
  };

  const handleBack = () => {
    if (currentView === 'challenge') {
      setCurrentView('levels');
    } else if (currentView === 'levels') {
      setCurrentView('home');
    }
  };

  const getCurrentChallenge = () => {
    const languageChallenges = challenges[selectedLanguage as keyof typeof challenges];
    const challenge = languageChallenges?.find(challenge => challenge.id === selectedChallenge);
    
    if (challenge && challengeProgress[selectedLanguage]?.[selectedChallenge]) {
      return {
        ...challenge,
        isCompleted: challengeProgress[selectedLanguage][selectedChallenge].isCompleted,
        stars: challengeProgress[selectedLanguage][selectedChallenge].stars
      };
    }
    
    return challenge;
  };

  const getChallengesWithProgress = (languageId: string) => {
    const languageChallenges = challenges[languageId as keyof typeof challenges] || [];
    return languageChallenges.map(challenge => {
      const progress = challengeProgress[languageId]?.[challenge.id];
      return {
        ...challenge,
        isCompleted: progress?.isCompleted || false,
        stars: progress?.stars || 0
      };
    });
  };

  const getTotalStats = () => {
    const totalLevels = userProgress.reduce((sum: number, lang: any) => sum + lang.totalLevels, 0);
    const completedLevels = userProgress.reduce((sum: number, lang: any) => sum + lang.completedLevels, 0);
    const totalStars = userProgress.reduce((sum: number, lang: any) => sum + lang.stars, 0);
    return { totalLevels, completedLevels, totalStars };
  };

  if (currentView === 'challenge') {
    const challenge = getCurrentChallenge();
    if (!challenge) return <div>Challenge not found</div>;

    return (
      <div className="min-h-screen bg-background p-6">
        <CodingChallenge
          challenge={challenge}
          onComplete={handleChallengeComplete}
          onBack={handleBack}
        />
      </div>
    );
  }

  if (currentView === 'levels') {
    const languageChallenges = getChallengesWithProgress(selectedLanguage);
    const language = userProgress.find((lang: any) => lang.id === selectedLanguage);

    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6">
            <Button variant="outline" onClick={handleBack} className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Languages
            </Button>
          </div>
          <LevelGrid
            levels={languageChallenges}
            onLevelSelect={handleLevelSelect}
            languageName={language?.name || ''}
          />
        </div>
      </div>
    );
  }

  const stats = getTotalStats();

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="max-w-6xl mx-auto px-6 py-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-primary-foreground/10 p-4 rounded-full">
              <Target className="h-12 w-12" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Code Learner
          </h1>
          <p className="text-xl mb-6 opacity-90">
            Master programming languages through gamified challenges
          </p>

          <div className="flex justify-center gap-8 text-center">
            <div>
              <div className="text-2xl font-bold">{stats.completedLevels}</div>
              <div className="text-sm opacity-75">Levels Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{stats.totalStars}</div>
              <div className="text-sm opacity-75">Stars Earned</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{userProgress.filter((l: any) => l.isUnlocked).length}</div>
              <div className="text-sm opacity-75">Languages Unlocked</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="text-center p-6">
            <div className="bg-primary/10 p-3 rounded-full w-fit mx-auto mb-4">
              <Zap className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Interactive Challenges</h3>
            <p className="text-muted-foreground text-sm">
              Learn by doing with hands-on coding exercises
            </p>
          </div>
          <div className="text-center p-6">
            <div className="bg-primary/10 p-3 rounded-full w-fit mx-auto mb-4">
              <Trophy className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Earn Rewards</h3>
            <p className="text-muted-foreground text-sm">
              Collect stars and unlock new programming languages
            </p>
          </div>
          <div className="text-center p-6">
            <div className="bg-primary/10 p-3 rounded-full w-fit mx-auto mb-4">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Track Progress</h3>
            <p className="text-muted-foreground text-sm">
              Monitor your learning journey with detailed progress tracking
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-2">Choose Your Language</h2>
            <p className="text-muted-foreground">
              Start with HTML and CSS, then unlock advanced languages as you progress
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userProgress.map((language: any) => {
              const languageChallenges = challenges[language.id as keyof typeof challenges] || [];
              const progressByLevel = challengeProgress[language.id] || {};
              const completedLevels = Object.values(progressByLevel).filter((p: any) => p?.isCompleted).length;
              const totalStars = Object.values(progressByLevel).reduce((sum: number, p: any) => sum + (p?.stars || 0), 0);

              const languageWithComputedStats = {
                ...language,
                totalLevels: languageChallenges.length || language.totalLevels,
                completedLevels,
                stars: totalStars
              };

              return (
                <LanguageCard
                  key={language.id}
                  language={languageWithComputedStats}
                  onSelect={handleLanguageSelect}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
