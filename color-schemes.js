#!/usr/bin/env node

/**
 * Color Scheme Generator for Code Learner
 * Creates different background color options
 */

const fs = require('fs');

console.log('🎨 Color Scheme Options for Code Learner\n');

const colorSchemes = {
  // Option 1: Ocean Blue Theme
  ocean: {
    name: 'Ocean Blue',
    description: 'Calming ocean blues with teal accents',
    colors: {
      background: '210 100% 97%',        // Very light blue
      primary: '200 100% 50%',           // Ocean blue
      primaryGlow: '190 100% 60%',       // Bright cyan
      gradientHero: 'linear-gradient(135deg, hsl(200 100% 50%), hsl(180 100% 50%))',
      gradientCard: 'linear-gradient(145deg, hsl(210 100% 98%), hsl(200 50% 95%))'
    }
  },

  // Option 2: Forest Green Theme
  forest: {
    name: 'Forest Green',
    description: 'Natural greens with earthy tones',
    colors: {
      background: '120 60% 97%',         // Very light green
      primary: '140 70% 45%',            // Forest green
      primaryGlow: '120 80% 55%',        // Bright green
      gradientHero: 'linear-gradient(135deg, hsl(140 70% 45%), hsl(100 60% 50%))',
      gradientCard: 'linear-gradient(145deg, hsl(120 60% 98%), hsl(140 40% 95%))'
    }
  },

  // Option 3: Sunset Orange Theme
  sunset: {
    name: 'Sunset Orange',
    description: 'Warm oranges and reds like a sunset',
    colors: {
      background: '30 100% 97%',         // Very light orange
      primary: '25 100% 55%',            // Sunset orange
      primaryGlow: '15 100% 65%',        // Bright orange-red
      gradientHero: 'linear-gradient(135deg, hsl(25 100% 55%), hsl(350 100% 60%))',
      gradientCard: 'linear-gradient(145deg, hsl(30 100% 98%), hsl(25 60% 95%))'
    }
  },

  // Option 4: Deep Space Theme
  space: {
    name: 'Deep Space',
    description: 'Dark cosmic theme with purple accents',
    colors: {
      background: '240 15% 8%',          // Very dark blue
      primary: '270 100% 70%',           // Bright purple
      primaryGlow: '280 100% 80%',       // Bright magenta
      gradientHero: 'linear-gradient(135deg, hsl(270 100% 70%), hsl(300 100% 60%))',
      gradientCard: 'linear-gradient(145deg, hsl(240 15% 10%), hsl(250 20% 12%))'
    }
  },

  // Option 5: Mint Fresh Theme
  mint: {
    name: 'Mint Fresh',
    description: 'Fresh mint greens with cool blues',
    colors: {
      background: '160 60% 97%',         // Very light mint
      primary: '170 70% 45%',            // Mint green
      primaryGlow: '180 80% 55%',        // Bright mint
      gradientHero: 'linear-gradient(135deg, hsl(170 70% 45%), hsl(200 70% 50%))',
      gradientCard: 'linear-gradient(145deg, hsl(160 60% 98%), hsl(170 40% 95%))'
    }
  },

  // Option 6: Coral Reef Theme
  coral: {
    name: 'Coral Reef',
    description: 'Vibrant coral pinks with ocean blues',
    colors: {
      background: '350 60% 97%',         // Very light pink
      primary: '340 80% 55%',            // Coral pink
      primaryGlow: '320 90% 65%',        // Bright pink
      gradientHero: 'linear-gradient(135deg, hsl(340 80% 55%), hsl(200 80% 60%))',
      gradientCard: 'linear-gradient(145deg, hsl(350 60% 98%), hsl(340 40% 95%))'
    }
  }
};

// Generate CSS for each theme
Object.entries(colorSchemes).forEach(([key, scheme]) => {
  console.log(`${scheme.name}: ${scheme.description}`);
  
  const css = `/* ${scheme.name} Theme - ${scheme.description} */
@layer base {
  :root {
    /* Base colors */
    --background: ${scheme.colors.background};
    --foreground: 224 71.4% 4.1%;

    /* Primary brand colors */
    --primary: ${scheme.colors.primary};
    --primary-foreground: 210 20% 98%;
    --primary-glow: ${scheme.colors.primaryGlow};

    /* Gradients */
    --gradient-hero: ${scheme.colors.gradientHero};
    --gradient-card: ${scheme.colors.gradientCard};
    
    /* Keep other colors the same */
    --card: 0 0% 100%;
    --card-foreground: 224 71.4% 4.1%;
    --secondary: 220 14.3% 95.9%;
    --secondary-foreground: 220.9 39.3% 11%;
    --muted: 220 14.3% 95.9%;
    --muted-foreground: 220 8.9% 46.1%;
    --accent: 220 14.3% 95.9%;
    --accent-foreground: 220.9 39.3% 11%;
    --success: 142.1 76.2% 36.3%;
    --success-foreground: 355.7 100% 97.3%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 220 13% 91%;
    --input: 220 13% 91%;
    --ring: ${scheme.colors.primary};
    --radius: 0.75rem;
  }
}`;

  // Save each theme as a separate file
  fs.writeFileSync(`src/themes/theme-${key}.css`, css);
});

console.log('\n📁 Theme files created in src/themes/');
console.log('\n🎯 To apply a theme:');
console.log('1. Choose your favorite from the options above');
console.log('2. Run: npm run theme <theme-name>');
console.log('3. Example: npm run theme ocean');

console.log('\n🎨 Available themes:');
Object.entries(colorSchemes).forEach(([key, scheme]) => {
  console.log(`   ${key}: ${scheme.name} - ${scheme.description}`);
});

console.log('\n✨ Theme generation complete!');