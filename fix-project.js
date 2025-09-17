#!/usr/bin/env node

/**
 * Code Learner - Project Fix Script
 * This script automatically fixes common issues and ensures the project is executable
 */

const fs = require('fs');
const path = require('path');

console.log('🔧 Code Learner - Auto Fix Script\n');

// Fix functions
const fixes = [
  {
    name: 'Ensure package.json has correct scripts',
    fix: () => {
      try {
        const pkgPath = 'package.json';
        if (!fs.existsSync(pkgPath)) return false;
        
        const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
        
        // Ensure required scripts exist
        const requiredScripts = {
          "dev": "vite",
          "build": "vite build",
          "preview": "vite preview",
          "start": "npm run dev",
          "validate": "node validate-setup.js",
          "help": "node help.js",
          "test": "echo \"Code Learner - No tests configured yet. Run 'npm run dev' to start the application.\""
        };
        
        let updated = false;
        for (const [script, command] of Object.entries(requiredScripts)) {
          if (!pkg.scripts[script]) {
            pkg.scripts[script] = command;
            updated = true;
          }
        }
        
        if (updated) {
          fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
          return true;
        }
        return false;
      } catch (error) {
        console.error('Error fixing package.json:', error.message);
        return false;
      }
    }
  },
  {
    name: 'Create missing .env file',
    fix: () => {
      const envPath = '.env';
      if (!fs.existsSync(envPath)) {
        const envContent = `# Code Learner Environment
VITE_APP_NAME="Code Learner"
VITE_APP_VERSION="1.0.0"
`;
        fs.writeFileSync(envPath, envContent);
        return true;
      }
      return false;
    }
  },
  {
    name: 'Ensure index.html has correct title',
    fix: () => {
      const htmlPath = 'index.html';
      if (fs.existsSync(htmlPath)) {
        let content = fs.readFileSync(htmlPath, 'utf8');
        if (!content.includes('Code Learner')) {
          content = content.replace(/<title>.*<\/title>/, '<title>Code Learner</title>');
          fs.writeFileSync(htmlPath, content);
          return true;
        }
      }
      return false;
    }
  },
  {
    name: 'Fix App.tsx imports',
    fix: () => {
      const appPath = 'src/App.tsx';
      if (fs.existsSync(appPath)) {
        let content = fs.readFileSync(appPath, 'utf8');
        
        // Check if it has problematic require statements
        if (content.includes('require(') || content.includes('next-themes')) {
          const fixedContent = `import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
`;
          fs.writeFileSync(appPath, fixedContent);
          return true;
        }
      }
      return false;
    }
  },
  {
    name: 'Fix sonner component',
    fix: () => {
      const sonnerPath = 'src/components/ui/sonner.tsx';
      if (fs.existsSync(sonnerPath)) {
        let content = fs.readFileSync(sonnerPath, 'utf8');
        
        if (content.includes('next-themes') || !content.includes('import React')) {
          const fixedContent = `import React from "react";
import { Toaster as Sonner, toast } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  )
}

export { Toaster, toast }
`;
          fs.writeFileSync(sonnerPath, fixedContent);
          return true;
        }
      }
      return false;
    }
  },
  {
    name: 'Add React imports to all components',
    fix: () => {
      const filesToFix = [
        'src/main.tsx',
        'src/App.tsx',
        'src/pages/Index.tsx',
        'src/pages/NotFound.tsx',
        'src/components/LanguageCard.tsx',
        'src/components/LevelGrid.tsx',
        'src/components/CodingChallenge.tsx',
        'src/components/ui/toaster.tsx'
      ];
      
      let fixed = false;
      
      filesToFix.forEach(filePath => {
        if (fs.existsSync(filePath)) {
          let content = fs.readFileSync(filePath, 'utf8');
          
          // Check if React import is missing
          if (!content.includes('import React') && (content.includes('useState') || content.includes('useEffect') || content.includes('<'))) {
            // Add React import at the beginning
            if (content.includes('import { useState }')) {
              content = content.replace('import { useState }', 'import React, { useState }');
              fixed = true;
            } else if (content.includes('import { useEffect }')) {
              content = content.replace('import { useEffect }', 'import React, { useEffect }');
              fixed = true;
            } else if (content.includes('import { createRoot }')) {
              content = content.replace('import { createRoot }', 'import React from "react";\nimport { createRoot }');
              fixed = true;
            } else if (content.includes('import {') && !content.includes('import React')) {
              content = 'import React from "react";\n' + content;
              fixed = true;
            }
            
            if (fixed) {
              fs.writeFileSync(filePath, content);
            }
          }
        }
      });
      
      return fixed;
    }
  },
  {
    name: 'Create missing NotFound page',
    fix: () => {
      const notFoundPath = 'src/pages/NotFound.tsx';
      if (!fs.existsSync(notFoundPath)) {
        const notFoundContent = `import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 text-foreground">404</h1>
        <p className="text-xl text-muted-foreground mb-4">Oops! Page not found</p>
        <a href="/" className="text-primary hover:text-primary/80 underline">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
`;
        
        // Ensure pages directory exists
        const pagesDir = 'src/pages';
        if (!fs.existsSync(pagesDir)) {
          fs.mkdirSync(pagesDir, { recursive: true });
        }
        
        fs.writeFileSync(notFoundPath, notFoundContent);
        return true;
      }
      return false;
    }
  }
];

// Run fixes
let fixesApplied = 0;
fixes.forEach((fix, index) => {
  try {
    const result = fix.fix();
    const status = result ? '🔧' : '✅';
    console.log(`${status} ${fix.name}`);
    if (result) {
      fixesApplied++;
    }
  } catch (error) {
    console.log(`❌ ${fix.name} - Error: ${error.message}`);
  }
});

console.log('\n' + '='.repeat(50));

if (fixesApplied > 0) {
  console.log(`🎉 Applied ${fixesApplied} fixes! The project should now work better.`);
} else {
  console.log('✅ No fixes needed - project looks good!');
}

console.log('\n🚀 Next steps:');
console.log('  1. Run: npm install');
console.log('  2. Run: npm run validate');
console.log('  3. Run: npm run dev');

console.log('\n💡 If you still have issues:');
console.log('  - Check TROUBLESHOOTING.md');
console.log('  - Run: npm run help');
console.log('  - Use Command Prompt instead of PowerShell (Windows)');