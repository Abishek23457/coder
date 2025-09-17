// Code execution service for The Code Learner
// Supports client-side execution for JavaScript and basic validation for other languages

export interface TestResult {
  passed: boolean;
  input: string;
  expected: string;
  actual: string;
  description: string;
  error?: string;
}

export interface ExecutionResult {
  success: boolean;
  results: TestResult[];
  summary: {
    passed: number;
    total: number;
    allPassed: boolean;
  };
  error?: string;
}

export interface TestCase {
  input: string;
  expected: string;
  description: string;
}

export async function executeCode(
  code: string,
  language: string,
  testCases: TestCase[]
): Promise<ExecutionResult> {
  // For now, we support client-side execution for JavaScript and basic validation for other languages
  const lang = language.toLowerCase();
  
  if (lang === 'javascript') {
    return executeJavaScriptClientSide(code, testCases);
  } else if (lang === 'html') {
    return executeHTMLClientSide(code, testCases);
  } else if (lang === 'css') {
    return executeCSSClientSide(code, testCases);
  } else if (lang === 'python') {
    return executePythonClientSide(code, testCases);
  } else if (lang === 'java') {
    return executeJavaClientSide(code, testCases);
  } else {
    // Generic validation for other languages
    return executeGenericValidation(code, testCases);
  }
}

// Client-side execution for JavaScript
export function executeJavaScriptClientSide(
  code: string,
  testCases: TestCase[]
): ExecutionResult {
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
        error: error instanceof Error ? error.message : 'Execution error'
      });
    }
  }
  
  const passedTests = results.filter(r => r.passed).length;
  const totalTests = results.length;
  
  return {
    success: true,
    results,
    summary: {
      passed: passedTests,
      total: totalTests,
      allPassed: passedTests === totalTests
    }
  };
}

// Client-side validation for HTML
export function executeHTMLClientSide(
  code: string,
  testCases: TestCase[]
): ExecutionResult {
  const results: TestResult[] = [];
  
  for (const testCase of testCases) {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(code, 'text/html');
      
      let actual = '';
      const input = testCase.input.toLowerCase();
      
      if (input.includes('title')) {
        actual = doc.title || '';
      } else if (input.includes('h1')) {
        const h1 = doc.querySelector('h1');
        actual = h1?.textContent || '';
      } else if (input.includes('elements')) {
        const elementType = input.split(' ')[1];
        const elements = doc.querySelectorAll(elementType);
        actual = elements.length.toString();
      } else {
        // Generic check for element existence
        const elements = doc.querySelectorAll(testCase.input);
        actual = elements.length > 0 ? 'found' : 'not found';
      }
      
      results.push({
        passed: actual.trim() === testCase.expected.trim(),
        input: testCase.input,
        expected: testCase.expected,
        actual: actual,
        description: testCase.description
      });
    } catch (error) {
      results.push({
        passed: false,
        input: testCase.input,
        expected: testCase.expected,
        actual: '',
        description: testCase.description,
        error: error instanceof Error ? error.message : 'HTML parsing error'
      });
    }
  }
  
  const passedTests = results.filter(r => r.passed).length;
  const totalTests = results.length;
  
  return {
    success: true,
    results,
    summary: {
      passed: passedTests,
      total: totalTests,
      allPassed: passedTests === totalTests
    }
  };
}

// Client-side validation for CSS
export function executeCSSClientSide(
  code: string,
  testCases: TestCase[]
): ExecutionResult {
  const results: TestResult[] = [];
  
  for (const testCase of testCases) {
    try {
      let actual = '';
      const input = testCase.input.toLowerCase();
      
      if (input.includes('selector')) {
        const selectorType = input.split(' ')[1];
        if (code.includes(selectorType)) {
          // Extract property value from CSS
          const regex = new RegExp(`${selectorType.replace('.', '\\.')}\\s*{[^}]*}`, 'i');
          const match = code.match(regex);
          if (match) {
            if (input.includes('color')) {
              const colorMatch = match[0].match(/color:\s*([^;]+)/i);
              actual = colorMatch ? colorMatch[1].trim() : '';
            } else if (input.includes('background')) {
              const bgMatch = match[0].match(/background(?:-color)?:\s*([^;]+)/i);
              actual = bgMatch ? bgMatch[1].trim() : '';
            }
          }
        }
      } else if (input.includes('property')) {
        const property = input.split(' ')[1];
        const regex = new RegExp(`${property}:\\s*([^;]+)`, 'i');
        const match = code.match(regex);
        actual = match ? match[1].trim() : '';
      }
      
      results.push({
        passed: actual.includes(testCase.expected) || actual === testCase.expected,
        input: testCase.input,
        expected: testCase.expected,
        actual: actual,
        description: testCase.description
      });
    } catch (error) {
      results.push({
        passed: false,
        input: testCase.input,
        expected: testCase.expected,
        actual: '',
        description: testCase.description,
        error: error instanceof Error ? error.message : 'CSS parsing error'
      });
    }
  }
  
  const passedTests = results.filter(r => r.passed).length;
  const totalTests = results.length;
  
  return {
    success: true,
    results,
    summary: {
      passed: passedTests,
      total: totalTests,
      allPassed: passedTests === totalTests
    }
  };
}

// Basic validation for Python (syntax and structure checking)
export function executePythonClientSide(
  code: string,
  testCases: TestCase[]
): ExecutionResult {
  const results: TestResult[] = [];
  
  for (const testCase of testCases) {
    try {
      let actual = '';
      const input = testCase.input.toLowerCase();
      
      if (input.includes('def ') || input.includes('function')) {
        const functionName = input.split(' ')[1];
        actual = code.includes(`def ${functionName}`) ? 'function definition' : 'not found';
      } else if (input.includes('print')) {
        actual = code.includes('print(') ? 'output' : 'no output';
      } else if (input.includes('=')) {
        const varName = input.split('=')[0].trim();
        actual = code.includes(varName) ? 'string variable' : 'not found';
      } else {
        // Check for general code patterns
        actual = code.includes(testCase.input) ? 'found' : 'not found';
      }
      
      results.push({
        passed: actual === testCase.expected,
        input: testCase.input,
        expected: testCase.expected,
        actual: actual,
        description: testCase.description
      });
    } catch (error) {
      results.push({
        passed: false,
        input: testCase.input,
        expected: testCase.expected,
        actual: '',
        description: testCase.description,
        error: error instanceof Error ? error.message : 'Python validation error'
      });
    }
  }
  
  const passedTests = results.filter(r => r.passed).length;
  const totalTests = results.length;
  
  return {
    success: true,
    results,
    summary: {
      passed: passedTests,
      total: totalTests,
      allPassed: passedTests === totalTests
    }
  };
}

// Basic validation for Java (syntax and structure checking)
export function executeJavaClientSide(
  code: string,
  testCases: TestCase[]
): ExecutionResult {
  const results: TestResult[] = [];
  
  for (const testCase of testCases) {
    try {
      let actual = '';
      const input = testCase.input.toLowerCase();
      
      if (input.includes('public class')) {
        const className = input.split(' ')[2];
        actual = code.includes(`public class ${className}`) ? 'class declaration' : 'not found';
      } else if (input.includes('private')) {
        actual = code.includes('private') ? 'private field' : 'not found';
      } else if (input.includes('arraylist')) {
        actual = code.includes('ArrayList') ? 'ArrayList usage' : 'not found';
      } else {
        // Check for general code patterns
        actual = code.includes(testCase.input) ? 'method implementation' : 'not found';
      }
      
      results.push({
        passed: actual === testCase.expected,
        input: testCase.input,
        expected: testCase.expected,
        actual: actual,
        description: testCase.description
      });
    } catch (error) {
      results.push({
        passed: false,
        input: testCase.input,
        expected: testCase.expected,
        actual: '',
        description: testCase.description,
        error: error instanceof Error ? error.message : 'Java validation error'
      });
    }
  }
  
  const passedTests = results.filter(r => r.passed).length;
  const totalTests = results.length;
  
  return {
    success: true,
    results,
    summary: {
      passed: passedTests,
      total: totalTests,
      allPassed: passedTests === totalTests
    }
  };
}

// Generic validation for other languages
export function executeGenericValidation(
  code: string,
  testCases: TestCase[]
): ExecutionResult {
  const results: TestResult[] = [];
  
  for (const testCase of testCases) {
    try {
      // Basic pattern matching validation
      const actual = code.includes(testCase.input) ? 'found' : 'not found';
      
      results.push({
        passed: actual === testCase.expected,
        input: testCase.input,
        expected: testCase.expected,
        actual: actual,
        description: testCase.description
      });
    } catch (error) {
      results.push({
        passed: false,
        input: testCase.input,
        expected: testCase.expected,
        actual: '',
        description: testCase.description,
        error: error instanceof Error ? error.message : 'Validation error'
      });
    }
  }
  
  const passedTests = results.filter(r => r.passed).length;
  const totalTests = results.length;
  
  return {
    success: true,
    results,
    summary: {
      passed: passedTests,
      total: totalTests,
      allPassed: passedTests === totalTests
    }
  };
}