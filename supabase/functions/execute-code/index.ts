import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface ExecuteCodeRequest {
  code: string;
  language: string;
  testCases: Array<{
    input: string;
    expected: string;
    description: string;
  }>;
}

interface TestResult {
  passed: boolean;
  input: string;
  expected: string;
  actual: string;
  description: string;
  error?: string;
}

async function executeJavaScript(code: string, testCases: any[]): Promise<TestResult[]> {
  const results: TestResult[] = [];
  
  for (const testCase of testCases) {
    try {
      // Create a safe execution context
      const wrappedCode = `
        ${code}
        
        // Test execution
        try {
          const result = eval(\`${testCase.input}\`);
          return String(result);
        } catch (e) {
          return e.message;
        }
      `;
      
      // Use Function constructor for safer evaluation
      const func = new Function(wrappedCode);
      const actual = func();
      
      results.push({
        passed: String(actual).trim() === String(testCase.expected).trim(),
        input: testCase.input,
        expected: testCase.expected,
        actual: String(actual),
        description: testCase.description
      });
    } catch (error) {
      results.push({
        passed: false,
        input: testCase.input,
        expected: testCase.expected,
        actual: '',
        description: testCase.description,
        error: error.message
      });
    }
  }
  
  return results;
}

async function executeHTML(code: string, testCases: any[]): Promise<TestResult[]> {
  const results: TestResult[] = [];
  
  for (const testCase of testCases) {
    try {
      // Parse HTML and check for required elements/attributes
      const parser = new DOMParser();
      const doc = parser.parseFromString(code, 'text/html');
      
      let actual = '';
      let passed = false;
      
      // Simple HTML validation based on test case input
      if (testCase.input.includes('title')) {
        const title = doc.querySelector('title');
        actual = title ? title.textContent || '' : '';
        passed = actual.includes(testCase.expected);
      } else if (testCase.input.includes('h1')) {
        const h1 = doc.querySelector('h1');
        actual = h1 ? h1.textContent || '' : '';
        passed = actual.includes(testCase.expected);
      } else if (testCase.input.includes('elements')) {
        const elements = doc.querySelectorAll(testCase.input.split(' ')[1]);
        actual = String(elements.length);
        passed = actual === testCase.expected;
      } else {
        // Check if code contains expected text/tags
        actual = code.toLowerCase().includes(testCase.expected.toLowerCase()) ? 'true' : 'false';
        passed = actual === 'true';
      }
      
      results.push({
        passed,
        input: testCase.input,
        expected: testCase.expected,
        actual,
        description: testCase.description
      });
    } catch (error) {
      results.push({
        passed: false,
        input: testCase.input,
        expected: testCase.expected,
        actual: '',
        description: testCase.description,
        error: error.message
      });
    }
  }
  
  return results;
}

async function executeCSS(code: string, testCases: any[]): Promise<TestResult[]> {
  const results: TestResult[] = [];
  
  for (const testCase of testCases) {
    try {
      let passed = false;
      let actual = '';
      
      // Simple CSS validation
      if (testCase.input.includes('selector')) {
        const selectorName = testCase.expected;
        passed = code.includes(selectorName);
        actual = passed ? 'found' : 'not found';
      } else if (testCase.input.includes('property')) {
        const property = testCase.expected;
        passed = code.includes(property);
        actual = passed ? 'found' : 'not found';
      } else {
        // Check if code contains expected CSS
        passed = code.toLowerCase().includes(testCase.expected.toLowerCase());
        actual = passed ? 'found' : 'not found';
      }
      
      results.push({
        passed,
        input: testCase.input,
        expected: testCase.expected,
        actual,
        description: testCase.description
      });
    } catch (error) {
      results.push({
        passed: false,
        input: testCase.input,
        expected: testCase.expected,
        actual: '',
        description: testCase.description,
        error: error.message
      });
    }
  }
  
  return results;
}

async function executePython(code: string, testCases: any[]): Promise<TestResult[]> {
  // For now, return basic validation since running Python in Deno is complex
  const results: TestResult[] = [];
  
  for (const testCase of testCases) {
    const passed = code.toLowerCase().includes(testCase.expected.toLowerCase());
    results.push({
      passed,
      input: testCase.input,
      expected: testCase.expected,
      actual: passed ? 'code contains expected elements' : 'code missing expected elements',
      description: testCase.description
    });
  }
  
  return results;
}

async function executeJava(code: string, testCases: any[]): Promise<TestResult[]> {
  // For now, return basic validation since running Java in Deno is complex
  const results: TestResult[] = [];
  
  for (const testCase of testCases) {
    const passed = code.toLowerCase().includes(testCase.expected.toLowerCase());
    results.push({
      passed,
      input: testCase.input,
      expected: testCase.expected,
      actual: passed ? 'code contains expected elements' : 'code missing expected elements',
      description: testCase.description
    });
  }
  
  return results;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { code, language, testCases }: ExecuteCodeRequest = await req.json()
    
    let results: TestResult[] = [];
    
    switch (language.toLowerCase()) {
      case 'javascript':
        results = await executeJavaScript(code, testCases);
        break;
      case 'html':
        results = await executeHTML(code, testCases);
        break;
      case 'css':
        results = await executeCSS(code, testCases);
        break;
      case 'python':
        results = await executePython(code, testCases);
        break;
      case 'java':
        results = await executeJava(code, testCases);
        break;
      default:
        throw new Error(`Unsupported language: ${language}`);
    }
    
    const passedTests = results.filter(r => r.passed).length;
    const totalTests = results.length;
    
    return new Response(
      JSON.stringify({
        success: true,
        results,
        summary: {
          passed: passedTests,
          total: totalTests,
          allPassed: passedTests === totalTests
        }
      }),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message
      }),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        },
        status: 400 
      }
    )
  }
})