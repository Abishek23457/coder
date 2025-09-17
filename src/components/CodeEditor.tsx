import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Copy, Download, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
  placeholder?: string;
  minHeight?: string;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  language,
  placeholder = "Write your code here...",
  minHeight = "300px"
}) => {
  const [fontSize, setFontSize] = useState(14);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const textarea = e.currentTarget as HTMLTextAreaElement;
    
    // Handle tab indentation
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newValue = value.substring(0, start) + '  ' + value.substring(end);
      onChange(newValue);
      
      // Set cursor position after the inserted tab
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      }, 0);
    }
    
    // Handle auto-closing brackets and quotes
    if (e.key === '(' || e.key === '{' || e.key === '[' || e.key === '"' || e.key === "'") {
      const pairs: Record<string, string> = {
        '(': ')',
        '{': '}',
        '[': ']',
        '"': '"',
        "'": "'"
      };
      
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const selectedText = value.substring(start, end);
      const newValue = value.substring(0, start) + e.key + selectedText + pairs[e.key] + value.substring(end);
      
      e.preventDefault();
      onChange(newValue);
      
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 1;
      }, 0);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(value);
    toast({
      title: "Code copied!",
      description: "Your code has been copied to the clipboard.",
    });
  };

  const downloadCode = () => {
    const extensions: Record<string, string> = {
      javascript: 'js',
      html: 'html',
      css: 'css',
      python: 'py',
      java: 'java'
    };
    
    const extension = extensions[language.toLowerCase()] || 'txt';
    const blob = new Blob([value], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Code downloaded!",
      description: `Your ${language} code has been saved as code.${extension}`,
    });
  };

  const resetCode = () => {
    onChange('');
    toast({
      title: "Code reset",
      description: "Your code has been cleared.",
    });
  };

  const adjustFontSize = (delta: number) => {
    const newSize = Math.max(10, Math.min(24, fontSize + delta));
    setFontSize(newSize);
  };

  const getLanguageColor = (lang: string) => {
    const colors: Record<string, string> = {
      javascript: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
      html: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400',
      css: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
      python: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
      java: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
    };
    return colors[lang.toLowerCase()] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="border border-border rounded-lg overflow-hidden bg-card shadow-card">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-muted/30 border-b border-border">
        <div className="flex items-center gap-2">
          <Badge className={getLanguageColor(language)} variant="secondary">
            {language.charAt(0).toUpperCase() + language.slice(1)}
          </Badge>
          <span className="text-sm text-muted-foreground">Code Editor</span>
        </div>
        
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => adjustFontSize(-2)}
            disabled={fontSize <= 10}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => adjustFontSize(2)}
            disabled={fontSize >= 24}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={copyCode}>
            <Copy className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={downloadCode}>
            <Download className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={resetCode}>
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Editor Content */}
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`w-full p-4 bg-background text-foreground resize-none border-none outline-none font-code leading-relaxed transition-all duration-200 focus:bg-accent/5`}
          style={{ 
            minHeight,
            fontSize: `${fontSize}px`,
            tabSize: 2
          }}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
        />
        
        {/* Line numbers could be added here */}
        <div className="absolute bottom-2 right-2 text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded">
          {value.split('\n').length} lines
        </div>
      </div>
    </div>
  );
};