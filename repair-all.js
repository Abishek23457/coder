#!/usr/bin/env node

/**
 * Code Learner - Complete Repair Script
 * This script fixes all common issues and ensures the project is fully functional
 */

const fs = require('fs');
const path = require('path');

console.log('🔧 Code Learner - Complete Repair Script\n');

// Comprehensive repair functions
const repairs = [
  {
    name: 'Fix package.json formatting',
    repair: () => {
      try {
        const pkgPath = 'package.json';
        if (!fs.existsSync(pkgPath)) return false;
        
        let content = fs.readFileSync(pkgPath, 'utf8');
        
        // Fix any formatting issues
        const pkg = JSON.parse(content);
        
        // Ensure all required dependencies are present
        const requiredDeps = {
          "react": "^18.3.1",
          "react-dom": "^18.3.1",
          "react-router-dom": "^6.30.1",
          "@tanstack/react-query": "^5.83.0",
          "clsx": "^2.1.1",
          "tailwind-merge": "^2.6.0",
          "lucide-react": "^0.462.0",
          "sonner": "^1.7.4"
        };
        
        let updated = false;
        for (const [dep, version] of Object.entries(requiredDeps)) {
          if (!pkg.dependencies[dep]) {
            pkg.dependencies[dep] = version;
            updated = true;
          }
        }
        
        // Ensure required dev dependencies
        const requiredDevDeps = {
          "@types/react": "^18.3.23",
          "@types/react-dom": "^18.3.7",
          "@types/node": "^22.16.5",
          "typescript": "^5.8.3",
          "vite": "^5.4.19",
          "@vitejs/plugin-react-swc": "^3.11.0"
        };
        
        for (const [dep, version] of Object.entries(requiredDevDeps)) {
          if (!pkg.devDependencies[dep]) {
            pkg.devDependencies[dep] = version;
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
    name: 'Add React imports to all components',
    repair: () => {
      const filesToFix = [
        'src/main.tsx',
        'src/App.tsx',
        'src/pages/Index.tsx',
        'src/pages/NotFound.tsx',
        'src/components/LanguageCard.tsx',
        'src/components/LevelGrid.tsx',
        'src/components/CodingChallenge.tsx',
        'src/components/CodeEditor.tsx',
        'src/components/ui/toaster.tsx',
        'src/components/ui/sonner.tsx'
      ];
      
      let fixed = false;
      
      filesToFix.forEach(filePath => {
        if (fs.existsSync(filePath)) {
          let content = fs.readFileSync(filePath, 'utf8');
          let originalContent = content;
          
          // Check if React import is missing and file contains JSX or React hooks
          if (!content.includes('import React') && 
              (content.includes('<') || content.includes('useState') || content.includes('useEffect'))) {
            
            // Different patterns for different files
            if (content.includes('import { useState }')) {
              content = content.replace('import { useState }', 'import React, { useState }');
            } else if (content.includes('import { useEffect }')) {
              content = content.replace('import { useEffect }', 'import React, { useEffect }');
            } else if (content.includes('import { createRoot }')) {
              content = content.replace('import { createRoot }', 'import React from "react";\nimport { createRoot }');
            } else if (content.includes('import {') || content.includes('import ')) {
              // Add React import at the top
              const lines = content.split('\n');
              const firstImportIndex = lines.findIndex(line => line.trim().startsWith('import'));
              if (firstImportIndex !== -1) {
                lines.splice(firstImportIndex, 0, 'import React from "react";');
                content = lines.join('\n');
              }
            }
            
            if (content !== originalContent) {
              fs.writeFileSync(filePath, content);
              fixed = true;
            }
          }
        }
      });
      
      return fixed;
    }
  },
  {
    name: 'Fix TypeScript configuration',
    repair: () => {
      const tsconfigAppPath = 'tsconfig.app.json';
      if (fs.existsSync(tsconfigAppPath)) {
        try {
          const tsconfig = JSON.parse(fs.readFileSync(tsconfigAppPath, 'utf8'));
          
          let updated = false;
          
          // Ensure proper compiler options
          if (!tsconfig.compilerOptions.types) {
            tsconfig.compilerOptions.types = ["vite/client", "node"];
            updated = true;
          }
          
          if (!tsconfig.compilerOptions.allowJs) {
            tsconfig.compilerOptions.allowJs = true;
            updated = true;
          }
          
          if (!tsconfig.compilerOptions.resolveJsonModule) {
            tsconfig.compilerOptions.resolveJsonModule = true;
            updated = true;
          }
          
          if (updated) {
            fs.writeFileSync(tsconfigAppPath, JSON.stringify(tsconfig, null, 2));
            return true;
          }
        } catch (error) {
          console.error('Error fixing tsconfig.app.json:', error.message);
        }
      }
      return false;
    }
  },
  {
    name: 'Ensure vite-env.d.ts exists',
    repair: () => {
      const viteEnvPath = 'src/vite-env.d.ts';
      if (!fs.existsSync(viteEnvPath)) {
        const viteEnvContent = `/// <reference types="vite/client" />

declare module '*.tsx' {
  import React from 'react';
  const component: React.ComponentType<any>;
  export default component;
}

declare module '*.ts' {
  const content: any;
  export default content;
}
`;
        fs.writeFileSync(viteEnvPath, viteEnvContent);
        return true;
      }
      return false;
    }
  },
  {
    name: 'Fix App.tsx structure',
    repair: () => {
      const appPath = 'src/App.tsx';
      if (fs.existsSync(appPath)) {
        let content = fs.readFileSync(appPath, 'utf8');
        
        // Check if it has the correct structure
        if (!content.includes('QueryClient') || content.includes('require(')) {
          const fixedContent = `import React from "react";
import { Toaster } from "@/components/ui/toaster";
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
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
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
  }
];

// Run all repairs
let repairsApplied = 0;
repairs.forEach((repair, index) => {
  try {
    const result = repair.repair();
    const status = result ? '🔧' : '✅';
    console.log(`${status} ${repair.name}`);
    if (result) {
      repairsApplied++;
    }
  } catch (error) {
    console.log(`❌ ${repair.name} - Error: ${error.message}`);
  }
});

console.log('\n' + '='.repeat(50));

if (repairsApplied > 0) {
  console.log(`🎉 Applied ${repairsApplied} repairs! The project should now work better.`);
} else {
  console.log('✅ No repairs needed - project looks good!');
}

console.log('\n🚀 Next steps:');
console.log('  1. Run: npm install');
console.log('  2. Run: npm run dev');
console.log('  3. If issues persist, run: npm run test-build');

console.log('\n💡 For ongoing issues:');
console.log('  - Check TROUBLESHOOTING.md');
console.log('  - Use Command Prompt instead of PowerShell (Windows)');
console.log('  - Run: npm run clean && npm run setup');