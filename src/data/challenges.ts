// TypeScript interfaces for type safety
export interface Language {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  totalLevels: number;
  completedLevels: number;
  stars: number;
  isUnlocked: boolean;
}

export interface TestCase {
  input: string;
  expected: string;
  description: string;
}

export interface Challenge {
  id: number;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  stars: number;
  isCompleted: boolean;
  isUnlocked: boolean;
  description: string;
  language: string;
  instructions: string[];
  starterCode: string;
  solution: string;
  hints: string[];
  testCases: TestCase[];
}

export interface ChallengeCollection {
  [languageId: string]: Challenge[];
}

export const languages: Language[] = [
  {
    id: 'html',
    name: 'HTML',
    description: 'Master the structure of web pages with HTML5 elements and semantic markup',
    icon: '🏗️',
    color: 'from-orange-400 to-red-500',
    totalLevels: 14,
    completedLevels: 0,
    stars: 0,
    isUnlocked: true
  },
  {
    id: 'css',
    name: 'CSS',
    description: 'Design beautiful and responsive layouts with modern CSS techniques',
    icon: '🏗️',
    color: 'from-blue-400 to-purple-500',
    totalLevels: 3,
    completedLevels: 0,
    stars: 0,
    isUnlocked: true
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    description: 'Build interactive web applications with modern JavaScript and ES6+',
    icon: '🏗️',
    color: 'from-yellow-400 to-orange-500',
    totalLevels: 3,
    completedLevels: 0,
    stars: 0,
    isUnlocked: true
  },
  {
    id: 'python',
    name: 'Python',
    description: 'Learn programming fundamentals with Python\'s clean and readable syntax',
    icon: '🏗️',
    color: 'from-green-400 to-blue-500',
    totalLevels: 2,
    completedLevels: 0,
    stars: 0,
    isUnlocked: true
  },
  {
    id: 'java',
    name: 'Java',
    description: 'Build robust applications with object-oriented programming in Java',
    icon: '🏗️',
    color: 'from-red-400 to-pink-500',
    totalLevels: 2,
    completedLevels: 0,
    stars: 0,
    isUnlocked: true
  },
  {
    id: 'react',
    name: 'React',
    description: 'Create dynamic user interfaces with React components and hooks',
    icon: '🏗️',
    color: 'from-cyan-400 to-blue-500',
    totalLevels: 2,
    completedLevels: 0,
    stars: 0,
    isUnlocked: true
  }
];

export const challenges: ChallengeCollection = {
  html: [
    {
      id: 1,
      title: 'HTML Document Structure',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Create a well-structured HTML5 document with proper DOCTYPE, head, and body sections',
      language: 'HTML',
      instructions: [
        'Start with the HTML5 DOCTYPE declaration',
        'Create the basic HTML document structure with html, head, and body tags',
        'Add a title "My First Webpage" in the head section',
        'Include a main heading "Welcome to HTML!" in the body',
        'Add a paragraph describing what you\'re learning'
      ],
      starterCode: '<!-- Create your HTML5 document structure here -->\n',
      solution: '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>My First Webpage</title>\n</head>\n<body>\n    <h1>Welcome to HTML!</h1>\n    <p>I am learning HTML to create amazing web pages.</p>\n</body>\n</html>',
      hints: [
        'HTML5 DOCTYPE is simply: <!DOCTYPE html>',
        'Don\'t forget the lang attribute on the html element',
        'Include proper meta tags for charset and viewport',
        'Remember to close all opening tags'
      ],
      testCases: [
        {
          input: 'title',
          expected: 'My First Webpage',
          description: 'Document should have the correct title'
        },
        {
          input: 'h1',
          expected: 'Welcome to HTML!',
          description: 'Should contain the main heading'
        }
      ]
    },
    {
      id: 2,
      title: 'HTML Lists and Navigation',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Master HTML lists to create navigation menus and content organization',
      language: 'HTML',
      instructions: [
        'Create an unordered list for navigation with Home, About, Services, Contact',
        'Create an ordered list of your top 3 favorite programming languages',
        'Add a nested unordered list under one of the ordered list items',
        'Use semantic HTML where appropriate'
      ],
      starterCode: '<!-- Create your navigation and lists here -->\n<nav>\n    <!-- Navigation list goes here -->\n</nav>\n\n<section>\n    <h2>My Favorite Programming Languages</h2>\n    <!-- Ordered list goes here -->\n</section>',
      solution: '<nav>\n    <ul>\n        <li>Home</li>\n        <li>About</li>\n        <li>Services</li>\n        <li>Contact</li>\n    </ul>\n</nav>\n\n<section>\n    <h2>My Favorite Programming Languages</h2>\n    <ol>\n        <li>JavaScript\n            <ul>\n                <li>Frontend Development</li>\n                <li>Backend with Node.js</li>\n            </ul>\n        </li>\n        <li>Python</li>\n        <li>Java</li>\n    </ol>\n</section>',
      hints: [
        'Use <nav> for navigation menus',
        'Unordered lists use <ul> and <li> tags',
        'Ordered lists use <ol> and <li> tags',
        'You can nest lists inside list items'
      ],
      testCases: [
        {
          input: 'elements nav',
          expected: '1',
          description: 'Should contain one nav element'
        },
        {
          input: 'elements ul',
          expected: '2',
          description: 'Should contain unordered lists'
        }
      ]
    },
    {
      id: 3,
      title: 'HTML Forms and Input',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Build interactive forms with various input types and proper labeling',
      language: 'HTML',
      instructions: [
        'Create a contact form with proper form structure',
        'Include text inputs for name and email with labels',
        'Add a textarea for message',
        'Include a select dropdown for subject category',
        'Add a submit button'
      ],
      starterCode: '<!-- Create your contact form here -->\n<form>\n    <!-- Form elements go here -->\n</form>',
      solution: '<form action="#" method="post">\n    <div>\n        <label for="name">Name:</label>\n        <input type="text" id="name" name="name" required>\n    </div>\n    \n    <div>\n        <label for="email">Email:</label>\n        <input type="email" id="email" name="email" required>\n    </div>\n    \n    <div>\n        <label for="subject">Subject:</label>\n        <select id="subject" name="subject">\n            <option value="general">General Inquiry</option>\n            <option value="support">Support</option>\n            <option value="feedback">Feedback</option>\n        </select>\n    </div>\n    \n    <div>\n        <label for="message">Message:</label>\n        <textarea id="message" name="message" rows="5" required></textarea>\n    </div>\n    \n    <button type="submit">Send Message</button>\n</form>',
      hints: [
        'Each input should have a corresponding label with matching for/id attributes',
        'Use appropriate input types (text, email, etc.)',
        'The select element contains option elements',
        'Don\'t forget the name attributes for form processing'
      ],
      testCases: [
        {
          input: 'elements form',
          expected: '1',
          description: 'Should contain one form element'
        },
        {
          input: 'elements input',
          expected: '2',
          description: 'Should contain input elements'
        }
      ]
    },
    {
      id: 4,
      title: 'Semantic HTML5 Elements',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Use semantic HTML5 elements to create meaningful document structure',
      language: 'HTML',
      instructions: [
        'Create a webpage layout using semantic HTML5 elements',
        'Use <header> for the page header with site title and navigation',
        'Use <main> for the primary content area',
        'Use <article> for a blog post or news article',
        'Use <aside> for sidebar content',
        'Use <footer> for page footer information'
      ],
      starterCode: '<!-- Create a semantic HTML5 layout -->\n<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Semantic HTML5 Layout</title>\n</head>\n<body>\n    <!-- Add semantic elements here -->\n</body>\n</html>',
      solution: '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Semantic HTML5 Layout</title>\n</head>\n<body>\n    <header>\n        <h1>My Website</h1>\n        <nav>\n            <ul>\n                <li><a href="#home">Home</a></li>\n                <li><a href="#about">About</a></li>\n                <li><a href="#contact">Contact</a></li>\n            </ul>\n        </nav>\n    </header>\n    \n    <main>\n        <article>\n            <h2>Welcome to My Blog</h2>\n            <p>This is the main content of my webpage using semantic HTML5 elements.</p>\n            <p>Semantic elements help screen readers and search engines understand the structure.</p>\n        </article>\n        \n        <aside>\n            <h3>Related Links</h3>\n            <ul>\n                <li><a href="#link1">HTML5 Guide</a></li>\n                <li><a href="#link2">Web Accessibility</a></li>\n            </ul>\n        </aside>\n    </main>\n    \n    <footer>\n        <p>&copy; 2024 My Website. All rights reserved.</p>\n    </footer>\n</body>\n</html>',
      hints: [
        'Use <header> for introductory content and navigation',
        'Use <main> to wrap the primary content of the page',
        'Use <article> for standalone content like blog posts',
        'Use <aside> for content related to the main content',
        'Use <footer> for footer information'
      ],
      testCases: [
        {
          input: 'elements header',
          expected: '1',
          description: 'Should contain one header element'
        },
        {
          input: 'elements main',
          expected: '1',
          description: 'Should contain one main element'
        },
        {
          input: 'elements article',
          expected: '1',
          description: 'Should contain one article element'
        }
      ]
    },
    {
      id: 5,
      title: 'ARIA Attributes and Accessibility',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Implement ARIA attributes to improve web accessibility for screen readers',
      language: 'HTML',
      instructions: [
        'Create a navigation menu with proper ARIA labels',
        'Add a button that controls a collapsible section with aria-expanded',
        'Include a form with aria-describedby for help text',
        'Add aria-label to provide accessible names where needed',
        'Use role attributes where semantic HTML is not sufficient'
      ],
      starterCode: '<!-- Create accessible HTML with ARIA attributes -->\n<div>\n    <!-- Navigation with ARIA -->\n    <nav>\n        <ul>\n            <li><a href="#home">Home</a></li>\n            <li><a href="#about">About</a></li>\n            <li><a href="#services">Services</a></li>\n        </ul>\n    </nav>\n    \n    <!-- Collapsible section -->\n    <button>Toggle Details</button>\n    <div id="details">\n        <p>This section can be expanded or collapsed.</p>\n    </div>\n    \n    <!-- Form with help text -->\n    <form>\n        <label for="email">Email:</label>\n        <input type="email" id="email" name="email">\n        <div id="email-help">Please enter a valid email address</div>\n        \n        <button type="submit">Submit</button>\n    </form>\n</div>',
      solution: '<div>\n    <nav aria-label="Main navigation">\n        <ul role="menubar">\n            <li role="none"><a href="#home" role="menuitem">Home</a></li>\n            <li role="none"><a href="#about" role="menuitem">About</a></li>\n            <li role="none"><a href="#services" role="menuitem">Services</a></li>\n        </ul>\n    </nav>\n    \n    <button aria-expanded="false" aria-controls="details" aria-label="Toggle details section">Toggle Details</button>\n    <div id="details" aria-hidden="true">\n        <p>This section can be expanded or collapsed.</p>\n    </div>\n    \n    <form>\n        <label for="email">Email:</label>\n        <input type="email" id="email" name="email" aria-describedby="email-help" required>\n        <div id="email-help" role="note">Please enter a valid email address</div>\n        \n        <button type="submit" aria-label="Submit form">Submit</button>\n    </form>\n</div>',
      hints: [
        'Use aria-label to provide accessible names for elements',
        'Use aria-expanded to indicate if collapsible content is open',
        'Use aria-describedby to associate help text with form fields',
        'Use role attributes to clarify the purpose of elements',
        'Use aria-hidden to hide decorative content from screen readers'
      ],
      testCases: [
        {
          input: 'aria-label',
          expected: 'present',
          description: 'Should contain aria-label attributes'
        },
        {
          input: 'aria-expanded',
          expected: 'present',
          description: 'Should contain aria-expanded attribute'
        },
        {
          input: 'aria-describedby',
          expected: 'present',
          description: 'Should contain aria-describedby attribute'
        }
      ]
    },
    {
      id: 6,
      title: 'Advanced Form Validation',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Create forms with advanced HTML5 validation and custom input types',
      language: 'HTML',
      instructions: [
        'Create a registration form with various input types',
        'Use HTML5 validation attributes (required, pattern, min, max)',
        'Include custom validation messages',
        'Add input types: email, tel, url, date, number, range',
        'Use fieldset and legend for form organization'
      ],
      starterCode: '<!-- Create an advanced form with validation -->\n<form>\n    <fieldset>\n        <legend>Personal Information</legend>\n        <!-- Add form fields here -->\n    </fieldset>\n    \n    <fieldset>\n        <legend>Contact Information</legend>\n        <!-- Add contact fields here -->\n    </fieldset>\n    \n    <button type="submit">Register</button>\n</form>',
      solution: '<form novalidate>\n    <fieldset>\n        <legend>Personal Information</legend>\n        \n        <div>\n            <label for="fullname">Full Name:</label>\n            <input type="text" id="fullname" name="fullname" required \n                   pattern="[A-Za-z\\s]{2,50}" \n                   title="Please enter your full name (2-50 characters, letters only)">\n        </div>\n        \n        <div>\n            <label for="birthdate">Birth Date:</label>\n            <input type="date" id="birthdate" name="birthdate" required \n                   min="1900-01-01" max="2010-12-31">\n        </div>\n        \n        <div>\n            <label for="age">Age:</label>\n            <input type="number" id="age" name="age" required \n                   min="13" max="120" step="1">\n        </div>\n        \n        <div>\n            <label for="experience">Programming Experience (years):</label>\n            <input type="range" id="experience" name="experience" \n                   min="0" max="20" value="0" step="1">\n            <output for="experience">0</output>\n        </div>\n    </fieldset>\n    \n    <fieldset>\n        <legend>Contact Information</legend>\n        \n        <div>\n            <label for="email">Email:</label>\n            <input type="email" id="email" name="email" required \n                   placeholder="user@example.com">\n        </div>\n        \n        <div>\n            <label for="phone">Phone:</label>\n            <input type="tel" id="phone" name="phone" \n                   pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" \n                   placeholder="123-456-7890" \n                   title="Please enter phone in format: 123-456-7890">\n        </div>\n        \n        <div>\n            <label for="website">Website:</label>\n            <input type="url" id="website" name="website" \n                   placeholder="https://example.com">\n        </div>\n    </fieldset>\n    \n    <button type="submit">Register</button>\n</form>',
      hints: [
        'Use fieldset and legend to group related form fields',
        'Use pattern attribute for custom validation with regex',
        'Use min/max attributes for date and number inputs',
        'Use title attribute to provide custom validation messages',
        'Use placeholder to show example input formats'
      ],
      testCases: [
        {
          input: 'elements fieldset',
          expected: '2',
          description: 'Should contain two fieldset elements'
        },
        {
          input: 'type="email"',
          expected: 'present',
          description: 'Should contain email input type'
        },
        {
          input: 'required',
          expected: 'present',
          description: 'Should contain required attributes'
        }
      ]
    },
    {
      id: 7,
      title: 'Responsive Images and Media',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Implement responsive images using picture element and srcset attributes',
      language: 'HTML',
      instructions: [
        'Create a responsive image using the picture element',
        'Use srcset and sizes attributes for different screen sizes',
        'Include fallback img element',
        'Add responsive video with multiple sources',
        'Use proper alt text for accessibility'
      ],
      starterCode: '<!-- Create responsive media elements -->\n<div>\n    <!-- Responsive image goes here -->\n    \n    <!-- Responsive video goes here -->\n</div>',
      solution: '<div>\n    <picture>\n        <source media="(min-width: 1200px)" srcset="large-image.jpg">\n        <source media="(min-width: 768px)" srcset="medium-image.jpg">\n        <source media="(min-width: 480px)" srcset="small-image.jpg">\n        <img src="default-image.jpg" alt="A beautiful landscape showing mountains and lakes" \n             srcset="small-image.jpg 480w, medium-image.jpg 768w, large-image.jpg 1200w" \n             sizes="(min-width: 1200px) 1200px, (min-width: 768px) 768px, 480px">\n    </picture>\n    \n    <video controls width="100%" height="auto">\n        <source src="video.mp4" type="video/mp4">\n        <source src="video.webm" type="video/webm">\n        <source src="video.ogg" type="video/ogg">\n        <p>Your browser does not support the video element. \n           <a href="video.mp4">Download the video</a> instead.</p>\n    </video>\n</div>',
      hints: [
        'Use picture element for art direction responsive images',
        'Use srcset to provide different image resolutions',
        'Use sizes attribute to tell browser which image to download',
        'Always include a fallback img element in picture',
        'Provide multiple video formats for browser compatibility'
      ],
      testCases: [
        {
          input: 'elements picture',
          expected: '1',
          description: 'Should contain one picture element'
        },
        {
          input: 'srcset',
          expected: 'present',
          description: 'Should contain srcset attribute'
        },
        {
          input: 'elements video',
          expected: '1',
          description: 'Should contain one video element'
        }
      ]
    },
    {
      id: 8,
      title: 'SEO and Meta Tags',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Optimize HTML for search engines using proper meta tags and structured data',
      language: 'HTML',
      instructions: [
        'Add comprehensive meta tags for SEO',
        'Include Open Graph meta tags for social media',
        'Add Twitter Card meta tags',
        'Use proper heading hierarchy (h1-h6)',
        'Include structured data using JSON-LD'
      ],
      starterCode: '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>My Blog Post</title>\n    <!-- Add SEO meta tags here -->\n</head>\n<body>\n    <!-- Add content with proper heading hierarchy -->\n</body>\n</html>',
      solution: '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Learn Web Development - Complete Guide | My Blog</title>\n    \n    <!-- SEO Meta Tags -->\n    <meta name="description" content="A comprehensive guide to learning web development with HTML, CSS, and JavaScript. Perfect for beginners.">\n    <meta name="keywords" content="web development, HTML, CSS, JavaScript, programming, tutorial">\n    <meta name="author" content="John Doe">\n    <meta name="robots" content="index, follow">\n    \n    <!-- Open Graph Meta Tags -->\n    <meta property="og:title" content="Learn Web Development - Complete Guide">\n    <meta property="og:description" content="A comprehensive guide to learning web development with HTML, CSS, and JavaScript.">\n    <meta property="og:image" content="https://example.com/blog-image.jpg">\n    <meta property="og:url" content="https://example.com/web-development-guide">\n    <meta property="og:type" content="article">\n    <meta property="og:site_name" content="My Blog">\n    \n    <!-- Twitter Card Meta Tags -->\n    <meta name="twitter:card" content="summary_large_image">\n    <meta name="twitter:title" content="Learn Web Development - Complete Guide">\n    <meta name="twitter:description" content="A comprehensive guide to learning web development.">\n    <meta name="twitter:image" content="https://example.com/blog-image.jpg">\n    \n    <!-- Structured Data -->\n    <script type="application/ld+json">\n    {\n      "@context": "https://schema.org",\n      "@type": "BlogPosting",\n      "headline": "Learn Web Development - Complete Guide",\n      "description": "A comprehensive guide to learning web development with HTML, CSS, and JavaScript.",\n      "author": {\n        "@type": "Person",\n        "name": "John Doe"\n      },\n      "datePublished": "2024-01-15",\n      "image": "https://example.com/blog-image.jpg"\n    }\n    </script>\n</head>\n<body>\n    <article>\n        <h1>Learn Web Development - Complete Guide</h1>\n        \n        <section>\n            <h2>Getting Started with HTML</h2>\n            <p>HTML is the foundation of web development...</p>\n            \n            <h3>Basic HTML Structure</h3>\n            <p>Every HTML document starts with...</p>\n            \n            <h3>Semantic Elements</h3>\n            <p>Semantic HTML elements provide meaning...</p>\n        </section>\n        \n        <section>\n            <h2>Styling with CSS</h2>\n            <p>CSS allows you to style your HTML...</p>\n            \n            <h3>Selectors and Properties</h3>\n            <p>CSS selectors target HTML elements...</p>\n        </section>\n        \n        <section>\n            <h2>Interactive JavaScript</h2>\n            <p>JavaScript adds interactivity to your pages...</p>\n        </section>\n    </article>\n</body>\n</html>',
      hints: [
        'Use descriptive title and meta description for SEO',
        'Include Open Graph tags for social media sharing',
        'Use proper heading hierarchy (h1 > h2 > h3)',
        'Add structured data using JSON-LD format',
        'Include relevant keywords in meta tags'
      ],
      testCases: [
        {
          input: 'meta name="description"',
          expected: 'present',
          description: 'Should contain meta description'
        },
        {
          input: 'property="og:title"',
          expected: 'present',
          description: 'Should contain Open Graph title'
        },
        {
          input: 'application/ld+json',
          expected: 'present',
          description: 'Should contain structured data'
        }
      ]
    },
    {
      id: 9,
      title: 'Web Components Basics',
      difficulty: 'Hard' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Create custom HTML elements using Web Components',
      language: 'HTML',
      instructions: [
        'Create a custom element using customElements.define()',
        'Use shadow DOM for encapsulation',
        'Add attributes and properties to the custom element',
        'Implement lifecycle callbacks',
        'Use slots for content projection'
      ],
      starterCode: '<!-- Custom element usage -->\n<my-card title="Welcome" subtitle="This is a custom element">\n    <p slot="content">This content goes in the slot.</p>\n</my-card>\n\n<script>\n// Define your custom element here\nclass MyCard extends HTMLElement {\n    constructor() {\n        super();\n        // Initialize component\n    }\n    \n    connectedCallback() {\n        // Component added to DOM\n    }\n}\n\n// Register the custom element\n</script>',
      solution: '<my-card title="Welcome" subtitle="This is a custom element">\n    <p slot="content">This content goes in the slot.</p>\n</my-card>\n\n<script>\nclass MyCard extends HTMLElement {\n    constructor() {\n        super();\n        \n        // Create shadow DOM\n        this.attachShadow({ mode: \'open\' });\n        \n        // Create template\n        this.shadowRoot.innerHTML = `\n            <style>\n                :host {\n                    display: block;\n                    border: 1px solid #ccc;\n                    border-radius: 8px;\n                    padding: 16px;\n                    margin: 16px 0;\n                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);\n                }\n                \n                .title {\n                    font-size: 1.5em;\n                    font-weight: bold;\n                    margin: 0 0 8px 0;\n                    color: #333;\n                }\n                \n                .subtitle {\n                    font-size: 1em;\n                    color: #666;\n                    margin: 0 0 16px 0;\n                }\n                \n                .content {\n                    line-height: 1.5;\n                }\n            </style>\n            \n            <div class="card">\n                <h2 class="title"></h2>\n                <p class="subtitle"></p>\n                <div class="content">\n                    <slot name="content"></slot>\n                </div>\n            </div>\n        `;\n    }\n    \n    connectedCallback() {\n        this.updateContent();\n    }\n    \n    static get observedAttributes() {\n        return [\'title\', \'subtitle\'];\n    }\n    \n    attributeChangedCallback(name, oldValue, newValue) {\n        if (oldValue !== newValue) {\n            this.updateContent();\n        }\n    }\n    \n    updateContent() {\n        const titleElement = this.shadowRoot.querySelector(\'.title\');\n        const subtitleElement = this.shadowRoot.querySelector(\'.subtitle\');\n        \n        if (titleElement) {\n            titleElement.textContent = this.getAttribute(\'title\') || \'\';\n        }\n        \n        if (subtitleElement) {\n            subtitleElement.textContent = this.getAttribute(\'subtitle\') || \'\';\n        }\n    }\n    \n    get title() {\n        return this.getAttribute(\'title\');\n    }\n    \n    set title(value) {\n        this.setAttribute(\'title\', value);\n    }\n    \n    get subtitle() {\n        return this.getAttribute(\'subtitle\');\n    }\n    \n    set subtitle(value) {\n        this.setAttribute(\'subtitle\', value);\n    }\n}\n\n// Register the custom element\ncustomElements.define(\'my-card\', MyCard);\n</script>',
      hints: [
        'Use customElements.define() to register custom elements',
        'Use attachShadow() to create encapsulated shadow DOM',
        'Implement observedAttributes and attributeChangedCallback for reactive attributes',
        'Use slots to allow content projection from outside',
        'Use :host selector to style the custom element itself'
      ],
      testCases: [
        {
          input: 'customElements.define',
          expected: 'present',
          description: 'Should register custom element'
        },
        {
          input: 'attachShadow',
          expected: 'present',
          description: 'Should create shadow DOM'
        },
        {
          input: 'slot name="content"',
          expected: 'present',
          description: 'Should use named slots'
        }
      ]
    },
    {
      id: 10,
      title: 'Progressive Enhancement',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Build accessible forms that work without JavaScript using progressive enhancement',
      language: 'HTML',
      instructions: [
        'Create a form that works without JavaScript',
        'Add progressive enhancement with JavaScript',
        'Use noscript tags for fallback content',
        'Implement client-side validation that enhances server-side validation',
        'Ensure graceful degradation for older browsers'
      ],
      starterCode: '<!-- Progressive enhancement form -->\n<form action="/submit" method="post">\n    <!-- Add form fields here -->\n    \n    <noscript>\n        <!-- Fallback content for no JavaScript -->\n    </noscript>\n</form>\n\n<script>\n// Progressive enhancement JavaScript\n</script>',
      solution: '<form action="/submit" method="post" id="contact-form">\n    <div class="form-group">\n        <label for="name">Name (required):</label>\n        <input type="text" id="name" name="name" required>\n        <span class="error-message" id="name-error"></span>\n    </div>\n    \n    <div class="form-group">\n        <label for="email">Email (required):</label>\n        <input type="email" id="email" name="email" required>\n        <span class="error-message" id="email-error"></span>\n    </div>\n    \n    <div class="form-group">\n        <label for="message">Message (required):</label>\n        <textarea id="message" name="message" required rows="4"></textarea>\n        <span class="error-message" id="message-error"></span>\n    </div>\n    \n    <button type="submit" id="submit-btn">Send Message</button>\n    \n    <noscript>\n        <p><strong>Note:</strong> This form works without JavaScript, but you won\'t see real-time validation messages.</p>\n    </noscript>\n    \n    <div id="form-status" class="hidden"></div>\n</form>\n\n<style>\n.form-group {\n    margin-bottom: 1rem;\n}\n\n.error-message {\n    display: block;\n    color: #d32f2f;\n    font-size: 0.875rem;\n    margin-top: 0.25rem;\n}\n\n.error-message:empty {\n    display: none;\n}\n\n.hidden {\n    display: none;\n}\n\n.success {\n    color: #2e7d32;\n    padding: 1rem;\n    background-color: #e8f5e8;\n    border: 1px solid #4caf50;\n    border-radius: 4px;\n}\n\n.error {\n    color: #d32f2f;\n    padding: 1rem;\n    background-color: #ffeaea;\n    border: 1px solid #f44336;\n    border-radius: 4px;\n}\n</style>\n\n<script>\n// Progressive enhancement - only runs if JavaScript is available\n(function() {\n    const form = document.getElementById(\'contact-form\');\n    const submitBtn = document.getElementById(\'submit-btn\');\n    const statusDiv = document.getElementById(\'form-status\');\n    \n    if (!form) return; // Graceful degradation\n    \n    // Real-time validation\n    const fields = {\n        name: document.getElementById(\'name\'),\n        email: document.getElementById(\'email\'),\n        message: document.getElementById(\'message\')\n    };\n    \n    // Add real-time validation\n    Object.keys(fields).forEach(fieldName => {\n        const field = fields[fieldName];\n        const errorElement = document.getElementById(fieldName + \'-error\');\n        \n        field.addEventListener(\'blur\', function() {\n            validateField(fieldName, field, errorElement);\n        });\n        \n        field.addEventListener(\'input\', function() {\n            if (errorElement.textContent) {\n                validateField(fieldName, field, errorElement);\n            }\n        });\n    });\n    \n    // Form submission with AJAX (progressive enhancement)\n    form.addEventListener(\'submit\', function(e) {\n        e.preventDefault();\n        \n        // Validate all fields\n        let isValid = true;\n        Object.keys(fields).forEach(fieldName => {\n            const field = fields[fieldName];\n            const errorElement = document.getElementById(fieldName + \'-error\');\n            if (!validateField(fieldName, field, errorElement)) {\n                isValid = false;\n            }\n        });\n        \n        if (!isValid) return;\n        \n        // Simulate AJAX submission\n        submitBtn.disabled = true;\n        submitBtn.textContent = \'Sending...\';\n        \n        // Simulate server response\n        setTimeout(() => {\n            statusDiv.className = \'success\';\n            statusDiv.textContent = \'Message sent successfully! (This is a demo)\';\n            statusDiv.classList.remove(\'hidden\');\n            form.reset();\n            submitBtn.disabled = false;\n            submitBtn.textContent = \'Send Message\';\n        }, 1500);\n    });\n    \n    function validateField(fieldName, field, errorElement) {\n        let isValid = true;\n        let errorMessage = \'\';\n        \n        if (!field.value.trim()) {\n            isValid = false;\n            errorMessage = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required.`;\n        } else if (fieldName === \'email\' && !isValidEmail(field.value)) {\n            isValid = false;\n            errorMessage = \'Please enter a valid email address.\';\n        } else if (fieldName === \'message\' && field.value.trim().length < 10) {\n            isValid = false;\n            errorMessage = \'Message must be at least 10 characters long.\';\n        }\n        \n        errorElement.textContent = errorMessage;\n        return isValid;\n    }\n    \n    function isValidEmail(email) {\n        const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n        return emailRegex.test(email);\n    }\n})();\n</script>',
      hints: [
        'Start with a working HTML form that submits to server',
        'Use noscript tags to provide fallback content',
        'Add JavaScript enhancement that prevents default form submission',
        'Ensure all functionality works without JavaScript first',
        'Use feature detection before adding enhancements'
      ],
      testCases: [
        {
          input: 'action="/submit"',
          expected: 'present',
          description: 'Should have server-side form action'
        },
        {
          input: 'elements noscript',
          expected: '1',
          description: 'Should contain noscript fallback'
        },
        {
          input: 'addEventListener',
          expected: 'present',
          description: 'Should add JavaScript enhancements'
        }
      ]
    },
    {
      id: 11,
      title: 'HTML Tables and Data',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Create accessible data tables with proper structure and styling',
      language: 'HTML',
      instructions: [
        'Create a data table with thead, tbody, and tfoot',
        'Use th elements with scope attributes for headers',
        'Add caption for table description',
        'Include sortable column indicators',
        'Make the table responsive with proper markup'
      ],
      starterCode: '<!-- Create an accessible data table -->\n<table>\n    <!-- Add table structure here -->\n</table>',
      solution: '<table>\n    <caption>Employee Sales Data for Q4 2024</caption>\n    <thead>\n        <tr>\n            <th scope="col" id="name">Employee Name</th>\n            <th scope="col" id="dept">Department</th>\n            <th scope="col" id="q1">Q1 Sales</th>\n            <th scope="col" id="q2">Q2 Sales</th>\n            <th scope="col" id="q3">Q3 Sales</th>\n            <th scope="col" id="q4">Q4 Sales</th>\n            <th scope="col" id="total">Total</th>\n        </tr>\n    </thead>\n    <tbody>\n        <tr>\n            <th scope="row" headers="name">John Smith</th>\n            <td headers="dept">Sales</td>\n            <td headers="q1">$15,000</td>\n            <td headers="q2">$18,000</td>\n            <td headers="q3">$22,000</td>\n            <td headers="q4">$25,000</td>\n            <td headers="total"><strong>$80,000</strong></td>\n        </tr>\n        <tr>\n            <th scope="row" headers="name">Jane Doe</th>\n            <td headers="dept">Marketing</td>\n            <td headers="q1">$12,000</td>\n            <td headers="q2">$16,000</td>\n            <td headers="q3">$19,000</td>\n            <td headers="q4">$21,000</td>\n            <td headers="total"><strong>$68,000</strong></td>\n        </tr>\n        <tr>\n            <th scope="row" headers="name">Bob Johnson</th>\n            <td headers="dept">Sales</td>\n            <td headers="q1">$20,000</td>\n            <td headers="q2">$23,000</td>\n            <td headers="q3">$26,000</td>\n            <td headers="q4">$28,000</td>\n            <td headers="total"><strong>$97,000</strong></td>\n        </tr>\n    </tbody>\n    <tfoot>\n        <tr>\n            <th scope="row" colspan="2">Total Sales</th>\n            <td><strong>$47,000</strong></td>\n            <td><strong>$57,000</strong></td>\n            <td><strong>$67,000</strong></td>\n            <td><strong>$74,000</strong></td>\n            <td><strong>$245,000</strong></td>\n        </tr>\n    </tfoot>\n</table>',
      hints: [
        'Use caption element to describe the table content',
        'Use thead, tbody, and tfoot to structure table sections',
        'Use scope="col" for column headers and scope="row" for row headers',
        'Use headers attribute to associate data cells with headers',
        'Use th elements for both column and row headers'
      ],
      testCases: [
        {
          input: 'elements caption',
          expected: '1',
          description: 'Should contain one caption element'
        },
        {
          input: 'scope="col"',
          expected: 'present',
          description: 'Should contain column scope attributes'
        },
        {
          input: 'elements tfoot',
          expected: '1',
          description: 'Should contain one tfoot element'
        }
      ]
    },
    {
      id: 12,
      title: 'Microdata and Schema.org',
      difficulty: 'Hard' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Add structured data using HTML5 microdata and Schema.org vocabulary',
      language: 'HTML',
      instructions: [
        'Create a product page with microdata markup',
        'Use itemscope and itemtype for Schema.org Product',
        'Add itemprop attributes for product properties',
        'Include nested microdata for reviews and ratings',
        'Add breadcrumb navigation with microdata'
      ],
      starterCode: '<!-- Product page with microdata -->\n<div>\n    <!-- Add product microdata here -->\n</div>',
      solution: '<div itemscope itemtype="https://schema.org/Product">\n    <nav itemscope itemtype="https://schema.org/BreadcrumbList">\n        <ol>\n            <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">\n                <a itemprop="item" href="/"><span itemprop="name">Home</span></a>\n                <meta itemprop="position" content="1" />\n            </li>\n            <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">\n                <a itemprop="item" href="/electronics"><span itemprop="name">Electronics</span></a>\n                <meta itemprop="position" content="2" />\n            </li>\n            <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">\n                <span itemprop="name">Smartphone</span>\n                <meta itemprop="position" content="3" />\n            </li>\n        </ol>\n    </nav>\n    \n    <h1 itemprop="name">Premium Smartphone X1</h1>\n    \n    <img itemprop="image" src="smartphone.jpg" alt="Premium Smartphone X1">\n    \n    <p itemprop="description">A cutting-edge smartphone with advanced features, high-quality camera, and long-lasting battery life. Perfect for professionals and tech enthusiasts.</p>\n    \n    <div itemprop="offers" itemscope itemtype="https://schema.org/Offer">\n        <span itemprop="price" content="699.99">$699.99</span>\n        <span itemprop="priceCurrency" content="USD"></span>\n        <link itemprop="availability" href="https://schema.org/InStock" />In Stock\n        <span itemprop="seller" itemscope itemtype="https://schema.org/Organization">\n            <span itemprop="name">TechStore Inc.</span>\n        </span>\n    </div>\n    \n    <div itemprop="brand" itemscope itemtype="https://schema.org/Brand">\n        <span itemprop="name">TechBrand</span>\n    </div>\n    \n    <div itemprop="aggregateRating" itemscope itemtype="https://schema.org/AggregateRating">\n        <span itemprop="ratingValue">4.5</span> out of \n        <span itemprop="bestRating">5</span> stars\n        (<span itemprop="ratingCount">127</span> reviews)\n    </div>\n    \n    <div>\n        <h3>Customer Reviews</h3>\n        \n        <div itemprop="review" itemscope itemtype="https://schema.org/Review">\n            <div itemprop="author" itemscope itemtype="https://schema.org/Person">\n                <span itemprop="name">John Smith</span>\n            </div>\n            <div itemprop="reviewRating" itemscope itemtype="https://schema.org/Rating">\n                <span itemprop="ratingValue">5</span> out of \n                <span itemprop="bestRating">5</span> stars\n            </div>\n            <p itemprop="reviewBody">Excellent phone with amazing camera quality. Battery lasts all day even with heavy usage.</p>\n            <time itemprop="datePublished" datetime="2024-01-15">January 15, 2024</time>\n        </div>\n        \n        <div itemprop="review" itemscope itemtype="https://schema.org/Review">\n            <div itemprop="author" itemscope itemtype="https://schema.org/Person">\n                <span itemprop="name">Sarah Johnson</span>\n            </div>\n            <div itemprop="reviewRating" itemscope itemtype="https://schema.org/Rating">\n                <span itemprop="ratingValue">4</span> out of \n                <span itemprop="bestRating">5</span> stars\n            </div>\n            <p itemprop="reviewBody">Great performance and build quality. Only minor issue is the price point, but worth it for the features.</p>\n            <time itemprop="datePublished" datetime="2024-01-10">January 10, 2024</time>\n        </div>\n    </div>\n</div>',
      hints: [
        'Use itemscope to define the scope of microdata',
        'Use itemtype to specify the Schema.org type',
        'Use itemprop to mark up individual properties',
        'Nest microdata items for complex structures like reviews',
        'Use meta elements for machine-readable data'
      ],
      testCases: [
        {
          input: 'itemscope',
          expected: 'present',
          description: 'Should contain itemscope attributes'
        },
        {
          input: 'schema.org/Product',
          expected: 'present',
          description: 'Should use Schema.org Product type'
        },
        {
          input: 'itemprop="review"',
          expected: 'present',
          description: 'Should contain review microdata'
        }
      ]
    },
    {
      id: 13,
      title: 'Advanced Form Controls',
      difficulty: 'Hard' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Implement complex form controls with custom validation and accessibility',
      language: 'HTML',
      instructions: [
        'Create a multi-step form with fieldsets',
        'Implement custom file upload with drag and drop',
        'Add form validation with custom error messages',
        'Use datalist for autocomplete functionality',
        'Include progress indicator for form completion'
      ],
      starterCode: '<!-- Multi-step form -->\n<form id="registration-form">\n    <!-- Add form steps here -->\n</form>\n\n<script>\n// Add form functionality\n</script>',
      solution: '<form id="registration-form" novalidate>\n    <div class="progress-bar">\n        <div class="progress" id="form-progress"></div>\n    </div>\n    \n    <div class="step-indicator">\n        <span class="step active" data-step="1">1</span>\n        <span class="step" data-step="2">2</span>\n        <span class="step" data-step="3">3</span>\n    </div>\n    \n    <!-- Step 1: Personal Information -->\n    <fieldset class="form-step active" data-step="1">\n        <legend>Step 1: Personal Information</legend>\n        \n        <div class="form-group">\n            <label for="firstName">First Name:</label>\n            <input type="text" id="firstName" name="firstName" required \n                   pattern="[A-Za-z]{2,30}" \n                   title="First name should be 2-30 characters, letters only">\n            <span class="error-message"></span>\n        </div>\n        \n        <div class="form-group">\n            <label for="lastName">Last Name:</label>\n            <input type="text" id="lastName" name="lastName" required \n                   pattern="[A-Za-z]{2,30}">\n            <span class="error-message"></span>\n        </div>\n        \n        <div class="form-group">\n            <label for="country">Country:</label>\n            <input type="text" id="country" name="country" list="countries" required>\n            <datalist id="countries">\n                <option value="United States">\n                <option value="Canada">\n                <option value="United Kingdom">\n                <option value="Australia">\n                <option value="Germany">\n                <option value="France">\n                <option value="Japan">\n            </datalist>\n            <span class="error-message"></span>\n        </div>\n        \n        <button type="button" class="next-btn">Next</button>\n    </fieldset>\n    \n    <!-- Step 2: Contact Information -->\n    <fieldset class="form-step" data-step="2">\n        <legend>Step 2: Contact Information</legend>\n        \n        <div class="form-group">\n            <label for="email">Email:</label>\n            <input type="email" id="email" name="email" required>\n            <span class="error-message"></span>\n        </div>\n        \n        <div class="form-group">\n            <label for="phone">Phone:</label>\n            <input type="tel" id="phone" name="phone" \n                   pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" \n                   placeholder="123-456-7890">\n            <span class="error-message"></span>\n        </div>\n        \n        <div class="form-group">\n            <label for="website">Website (optional):</label>\n            <input type="url" id="website" name="website">\n            <span class="error-message"></span>\n        </div>\n        \n        <button type="button" class="prev-btn">Previous</button>\n        <button type="button" class="next-btn">Next</button>\n    </fieldset>\n    \n    <!-- Step 3: File Upload -->\n    <fieldset class="form-step" data-step="3">\n        <legend>Step 3: Document Upload</legend>\n        \n        <div class="form-group">\n            <label for="resume">Resume (PDF only):</label>\n            <div class="file-upload-area" id="file-drop-area">\n                <input type="file" id="resume" name="resume" \n                       accept=".pdf\" required hidden>\n                <div class=\"upload-text\">\n                    <p>Drag and drop your PDF here or <button type="button" id="file-select-btn">choose file</button></p>\n                    <p class="file-info">Maximum file size: 5MB</p>\n                </div>\n                <div class="file-preview" id="file-preview"></div>\n            </div>\n            <span class="error-message"></span>\n        </div>\n        \n        <div class="form-group">\n            <label>\n                <input type="checkbox" id="terms" name="terms" required>\n                I agree to the <a href="/terms" target="_blank">Terms and Conditions</a>\n            </label>\n            <span class="error-message"></span>\n        </div>\n        \n        <button type="button" class="prev-btn">Previous</button>\n        <button type="submit">Submit Application</button>\n    </fieldset>\n</form>\n\n<style>\n.progress-bar {\n    width: 100%;\n    height: 8px;\n    background-color: #e0e0e0;\n    border-radius: 4px;\n    margin-bottom: 20px;\n}\n\n.progress {\n    height: 100%;\n    background-color: #4caf50;\n    border-radius: 4px;\n    transition: width 0.3s ease;\n    width: 33.33%;\n}\n\n.step-indicator {\n    display: flex;\n    justify-content: center;\n    margin-bottom: 30px;\n}\n\n.step {\n    width: 40px;\n    height: 40px;\n    border-radius: 50%;\n    background-color: #e0e0e0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    margin: 0 10px;\n    font-weight: bold;\n}\n\n.step.active {\n    background-color: #4caf50;\n    color: white;\n}\n\n.form-step {\n    display: none;\n    border: none;\n    padding: 0;\n}\n\n.form-step.active {\n    display: block;\n}\n\n.form-group {\n    margin-bottom: 20px;\n}\n\n.file-upload-area {\n    border: 2px dashed #ccc;\n    border-radius: 8px;\n    padding: 40px;\n    text-align: center;\n    transition: border-color 0.3s ease;\n}\n\n.file-upload-area.dragover {\n    border-color: #4caf50;\n    background-color: #f0f8f0;\n}\n\n.error-message {\n    display: block;\n    color: #d32f2f;\n    font-size: 0.875rem;\n    margin-top: 0.25rem;\n}\n\n.error-message:empty {\n    display: none;\n}\n</style>\n\n<script>\n(function() {\n    const form = document.getElementById(\'registration-form\');\n    const steps = document.querySelectorAll(\'.form-step\');\n    const stepIndicators = document.querySelectorAll(\'.step\');\n    const progress = document.getElementById(\'form-progress\');\n    let currentStep = 1;\n    \n    // File upload functionality\n    const fileInput = document.getElementById(\'resume\');\n    const fileDropArea = document.getElementById(\'file-drop-area\');\n    const fileSelectBtn = document.getElementById(\'file-select-btn\');\n    const filePreview = document.getElementById(\'file-preview\');\n    \n    // Navigation buttons\n    document.addEventListener(\'click\', function(e) {\n        if (e.target.classList.contains(\'next-btn\')) {\n            if (validateCurrentStep()) {\n                nextStep();\n            }\n        } else if (e.target.classList.contains(\'prev-btn\')) {\n            prevStep();\n        } else if (e.target.id === \'file-select-btn\') {\n            fileInput.click();\n        }\n    });\n    \n    // File upload events\n    fileSelectBtn.addEventListener(\'click\', () => fileInput.click());\n    \n    fileInput.addEventListener(\'change\', handleFileSelect);\n    \n    fileDropArea.addEventListener(\'dragover\', function(e) {\n        e.preventDefault();\n        fileDropArea.classList.add(\'dragover\');\n    });\n    \n    fileDropArea.addEventListener(\'dragleave\', function(e) {\n        e.preventDefault();\n        fileDropArea.classList.remove(\'dragover\');\n    });\n    \n    fileDropArea.addEventListener(\'drop\', function(e) {\n        e.preventDefault();\n        fileDropArea.classList.remove(\'dragover\');\n        const files = e.dataTransfer.files;\n        if (files.length > 0) {\n            fileInput.files = files;\n            handleFileSelect();\n        }\n    });\n    \n    function handleFileSelect() {\n        const file = fileInput.files[0];\n        if (file) {\n            if (file.type !== \'application/pdf\') {\n                showError(fileInput, \'Please select a PDF file.\');\n                return;\n            }\n            if (file.size > 5 * 1024 * 1024) {\n                showError(fileInput, \'File size must be less than 5MB.\');\n                return;\n            }\n            \n            filePreview.innerHTML = `\n                <div class="file-item">\n                    <span>📄 ${file.name}</span>\n                    <span>(${(file.size / 1024 / 1024).toFixed(2)} MB)</span>\n                </div>\n            `;\n            clearError(fileInput);\n        }\n    }\n    \n    function nextStep() {\n        if (currentStep < steps.length) {\n            currentStep++;\n            updateStep();\n        }\n    }\n    \n    function prevStep() {\n        if (currentStep > 1) {\n            currentStep--;\n            updateStep();\n        }\n    }\n    \n    function updateStep() {\n        steps.forEach((step, index) => {\n            step.classList.toggle(\'active\', index + 1 === currentStep);\n        });\n        \n        stepIndicators.forEach((indicator, index) => {\n            indicator.classList.toggle(\'active\', index + 1 <= currentStep);\n        });\n        \n        progress.style.width = `${(currentStep / steps.length) * 100}%`;\n    }\n    \n    function validateCurrentStep() {\n        const currentStepElement = document.querySelector(`[data-step="${currentStep}"]`);\n        const inputs = currentStepElement.querySelectorAll(\'input[required]\');\n        let isValid = true;\n        \n        inputs.forEach(input => {\n            if (!validateField(input)) {\n                isValid = false;\n            }\n        });\n        \n        return isValid;\n    }\n    \n    function validateField(field) {\n        const value = field.value.trim();\n        let isValid = true;\n        let errorMessage = \'\';\n        \n        if (field.hasAttribute(\'required\') && !value) {\n            isValid = false;\n            errorMessage = \'This field is required.\';\n        } else if (field.type === \'email\' && value && !isValidEmail(value)) {\n            isValid = false;\n            errorMessage = \'Please enter a valid email address.\';\n        } else if (field.pattern && value && !new RegExp(field.pattern).test(value)) {\n            isValid = false;\n            errorMessage = field.title || \'Please enter a valid value.\';\n        }\n        \n        if (isValid) {\n            clearError(field);\n        } else {\n            showError(field, errorMessage);\n        }\n        \n        return isValid;\n    }\n    \n    function showError(field, message) {\n        const errorElement = field.parentNode.querySelector(\'.error-message\');\n        if (errorElement) {\n            errorElement.textContent = message;\n        }\n    }\n    \n    function clearError(field) {\n        const errorElement = field.parentNode.querySelector(\'.error-message\');\n        if (errorElement) {\n            errorElement.textContent = \'\';\n        }\n    }\n    \n    function isValidEmail(email) {\n        const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n        return emailRegex.test(email);\n    }\n    \n    // Form submission\n    form.addEventListener(\'submit\', function(e) {\n        e.preventDefault();\n        if (validateCurrentStep()) {\n            alert(\'Form submitted successfully! (This is a demo)\');\n        }\n    });\n})();\n</script>',
      hints: [
        'Use fieldsets to group related form sections',
        'Implement step navigation with JavaScript',
        'Use datalist for autocomplete functionality',
        'Add drag and drop file upload with proper validation',
        'Include progress indicators for better user experience'
      ],
      testCases: [
        {
          input: 'elements fieldset',
          expected: '3',
          description: 'Should contain three fieldset elements'
        },
        {
          input: 'elements datalist',
          expected: '1',
          description: 'Should contain one datalist element'
        },
        {
          input: 'drag',
          expected: 'present',
          description: 'Should implement drag and drop functionality'
        }
      ]
    },
    {
      id: 14,
      title: 'HTML Email Template',
      difficulty: 'Hard' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Create a responsive HTML email template that works across email clients',
      language: 'HTML',
      instructions: [
        'Use table-based layout for email compatibility',
        'Add inline CSS for maximum compatibility',
        'Include responsive design with media queries',
        'Test across different email clients',
        'Use proper email-safe fonts and colors'
      ],
      starterCode: '<!-- HTML Email Template -->\n<!DOCTYPE html>\n<html>\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Email Template</title>\n    <!-- Add inline styles here -->\n</head>\n<body>\n    <!-- Create table-based layout -->\n</body>\n</html>',
      solution: '<!DOCTYPE html>\n<html>\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Newsletter Template</title>\n    <style>\n        /* Reset styles */\n        body, table, td, p, a, li, blockquote {\n            -webkit-text-size-adjust: 100%;\n            -ms-text-size-adjust: 100%;\n        }\n        table, td {\n            mso-table-lspace: 0pt;\n            mso-table-rspace: 0pt;\n        }\n        img {\n            -ms-interpolation-mode: bicubic;\n        }\n        \n        /* Main styles */\n        body {\n            margin: 0;\n            padding: 0;\n            width: 100% !important;\n            min-width: 100%;\n            background-color: #f4f4f4;\n        }\n        \n        .email-container {\n            max-width: 600px;\n            margin: 0 auto;\n            background-color: #ffffff;\n        }\n        \n        .header {\n            background-color: #2c3e50;\n            padding: 20px;\n            text-align: center;\n        }\n        \n        .header h1 {\n            color: #ffffff;\n            margin: 0;\n            font-family: Arial, sans-serif;\n        }\n        \n        .content {\n            padding: 30px 20px;\n        }\n        \n        .content p {\n            font-family: Arial, sans-serif;\n            font-size: 16px;\n            line-height: 1.6;\n            color: #333333;\n        }\n        \n        .button {\n            display: inline-block;\n            padding: 12px 24px;\n            background-color: #3498db;\n            color: #ffffff;\n            text-decoration: none;\n            border-radius: 4px;\n            font-family: Arial, sans-serif;\n        }\n        \n        .footer {\n            background-color: #ecf0f1;\n            padding: 20px;\n            text-align: center;\n            font-family: Arial, sans-serif;\n            font-size: 14px;\n            color: #7f8c8d;\n        }\n        \n        /* Responsive */\n        @media screen and (max-width: 600px) {\n            .email-container {\n                width: 100% !important;\n            }\n            .content {\n                padding: 20px 15px !important;\n            }\n        }\n    </style>\n</head>\n<body>\n    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">\n        <tr>\n            <td>\n                <div class="email-container">\n                    <!-- Header -->\n                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">\n                        <tr>\n                            <td class="header">\n                                <h1>Our Newsletter</h1>\n                            </td>\n                        </tr>\n                    </table>\n                    \n                    <!-- Content -->\n                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">\n                        <tr>\n                            <td class="content">\n                                <h2 style="font-family: Arial, sans-serif; color: #2c3e50;">Welcome to Our Newsletter!</h2>\n                                <p>Thank you for subscribing to our newsletter. We\'re excited to share the latest updates and news with you.</p>\n                                <p>This email template is designed to work across all major email clients including Gmail, Outlook, Apple Mail, and more.</p>\n                                <p style="text-align: center;">\n                                    <a href="#" class="button">Read More</a>\n                                </p>\n                            </td>\n                        </tr>\n                    </table>\n                    \n                    <!-- Footer -->\n                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">\n                        <tr>\n                            <td class="footer">\n                                <p>© 2024 Your Company Name. All rights reserved.</p>\n                                <p>You received this email because you subscribed to our newsletter.</p>\n                                <p><a href="#" style="color: #3498db;">Unsubscribe</a> | <a href="#" style="color: #3498db;">Update Preferences</a></p>\n                            </td>\n                        </tr>\n                    </table>\n                </div>\n            </td>\n        </tr>\n    </table>\n</body>\n</html>',
      hints: [
        'Use table-based layout for maximum email client compatibility',
        'Include CSS reset styles for consistent rendering',
        'Use inline styles as fallback for better support',
        'Test with role="presentation" for accessibility',
        'Include responsive media queries for mobile devices'
      ],
      testCases: [
        {
          input: 'elements table',
          expected: '4',
          description: 'Should contain table elements for layout'
        },
        {
          input: 'role="presentation"',
          expected: 'present',
          description: 'Should use presentation role for layout tables'
        },
        {
          input: '@media screen',
          expected: 'present',
          description: 'Should include responsive media queries'
        }
      ]
    },
    {
      id: 6,
      title: 'Python Input Basics',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Read user input from the console and process values',
      language: 'Python',
      instructions: [
        'Use input() to read a name and an age',
        'Convert age to an integer and add 1',
        'Print a greeting that includes the future age',
        'Handle invalid numeric input gracefully'
      ],
      starterCode: '# Read inputs from the user\nname = input("Enter your name: ")\nage_input = input("Enter your age: ")\n\n# Convert and compute\n# Your code here\n\n# Print greeting\n# Your code here',
      solution: 'name = input("Enter your name: ")\nage_input = input("Enter your age: ")\n\ntry:\n    age = int(age_input)\n    future_age = age + 1\n    print(f"Hello, {name}! Next year you will be {future_age}.")\nexcept ValueError:\n    print("Invalid age. Please enter a whole number.")',
      hints: [
        'input() returns a string',
        'Use int(value) to convert to integer',
        'Wrap conversions in try/except'
      ],
      testCases: [
        { input: 'input(', expected: 'present', description: 'Should read from console' },
        { input: 'int(', expected: 'conversion', description: 'Should convert age to int' }
      ]
    },
    {
      id: 7,
      title: 'Python Output Formatting',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Format strings using f-strings and format specifiers',
      language: 'Python',
      instructions: [
        'Create variables for product name and price',
        'Print the price with two decimal places using an f-string',
        'Print a table line with padded columns'
      ],
      starterCode: 'product = "Notebook"\nprice = 9.5\nquantity = 3\n\n# Print: Notebook - $9.50 (x3)\n# Your code here\n\n# Print table row: | Notebook   |    3 |   $9.50 |\n# Your code here',
      solution: 'product = "Notebook"\nprice = 9.5\nquantity = 3\n\nprint(f"{product} - ${price:.2f} (x{quantity})")\nprint(f"| {product:<10} | {quantity:>4} | ${price:>6.2f} |")',
      hints: [
        'Use f"{value:.2f}" for two decimals',
        'Use < and > for left/right padding with widths'
      ],
      testCases: [
        { input: ':.2f', expected: 'format', description: 'Should format to 2 decimals' },
        { input: '<10', expected: 'padding', description: 'Should left-pad product cell' }
      ]
    }
  ],
  css: [
    {
      id: 1,
      title: 'CSS Basics and Selectors',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Learn fundamental CSS syntax, selectors, and basic styling properties',
      language: 'CSS',
      instructions: [
        'Style h1 elements with blue color and center alignment',
        'Make all paragraphs have 16px font size and gray color',
        'Style elements with class "highlight" to have yellow background',
        'Style the element with id "main-title" to be 32px and bold'
      ],
      starterCode: '/* Write your CSS styles here */\n\n/* Target h1 elements */\n\n\n/* Target paragraphs */\n\n\n/* Target .highlight class */\n\n\n/* Target #main-title id */',
      solution: 'h1 {\n    color: blue;\n    text-align: center;\n}\n\np {\n    font-size: 16px;\n    color: gray;\n}\n\n.highlight {\n    background-color: yellow;\n}\n\n#main-title {\n    font-size: 32px;\n    font-weight: bold;\n}',
      hints: [
        'Element selectors are just the tag name (h1, p)',
        'Class selectors start with a dot (.highlight)',
        'ID selectors start with a hash (#main-title)',
        'Properties go inside curly braces with property: value;'
      ],
      testCases: [
        {
          input: 'selector h1',
          expected: 'blue',
          description: 'h1 should have blue color'
        },
        {
          input: 'selector .highlight',
          expected: 'yellow',
          description: '.highlight should have yellow background'
        }
      ]
    },
    {
      id: 2,
      title: 'CSS Box Model and Layout',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Master the CSS box model with margin, padding, border, and basic layout',
      language: 'CSS',
      instructions: [
        'Create a card class with 20px padding on all sides',
        'Add a 2px solid gray border to the card',
        'Set margin of 16px top and bottom, auto left and right',
        'Give the card a max-width of 400px and light gray background'
      ],
      starterCode: '/* Create a card component */\n.card {\n    /* Add your styles here */\n}',
      solution: '.card {\n    padding: 20px;\n    border: 2px solid gray;\n    margin: 16px auto;\n    max-width: 400px;\n    background-color: lightgray;\n}',
      hints: [
        'Padding creates space inside the element',
        'Margin creates space outside the element',
        'Border goes between padding and margin',
        'Use "auto" for left/right margin to center elements'
      ],
      testCases: [
        {
          input: 'property padding',
          expected: '20px',
          description: 'Card should have 20px padding'
        },
        {
          input: 'property border',
          expected: '2px solid gray',
          description: 'Card should have proper border'
        }
      ]
    },
    {
      id: 3,
      title: 'CSS Flexbox Layout',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Create flexible layouts using CSS Flexbox properties',
      language: 'CSS',
      instructions: [
        'Make .container a flex container',
        'Center items both horizontally and vertically',
        'Set gap of 20px between flex items',
        'Make flex items wrap to next line when needed'
      ],
      starterCode: '.container {\n    height: 100vh;\n    /* Add flexbox properties here */\n}\n\n.item {\n    /* Style flex items */\n    width: 200px;\n    height: 100px;\n    background-color: lightblue;\n}',
      solution: '.container {\n    height: 100vh;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    gap: 20px;\n    flex-wrap: wrap;\n}\n\n.item {\n    width: 200px;\n    height: 100px;\n    background-color: lightblue;\n}',
      hints: [
        'display: flex makes an element a flex container',
        'justify-content controls horizontal alignment',
        'align-items controls vertical alignment',
        'gap adds space between flex items'
      ],
      testCases: [
        {
          input: 'property display',
          expected: 'flex',
          description: 'Container should be a flex container'
        },
        {
          input: 'property justify-content',
          expected: 'center',
          description: 'Should center items horizontally'
        }
      ]
    },
    {
      id: 4,
      title: 'CSS Grid Layout',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Create complex layouts using CSS Grid properties',
      language: 'CSS',
      instructions: [
        'Create a grid container with 3 columns and 2 rows',
        'Use grid-template-areas to define layout regions',
        'Place items in specific grid areas',
        'Add gap between grid items',
        'Make the grid responsive'
      ],
      starterCode: '.grid-container {\n    /* Add grid properties here */\n}\n\n.header {\n    /* Place in header area */\n}\n\n.sidebar {\n    /* Place in sidebar area */\n}\n\n.main {\n    /* Place in main area */\n}\n\n.footer {\n    /* Place in footer area */\n}',
      solution: '.grid-container {\n    display: grid;\n    grid-template-columns: 200px 1fr 200px;\n    grid-template-rows: auto 1fr auto;\n    grid-template-areas:\n        "header header header"\n        "sidebar main aside"\n        "footer footer footer";\n    gap: 20px;\n    min-height: 100vh;\n}\n\n.header {\n    grid-area: header;\n    background-color: #3498db;\n    padding: 20px;\n    color: white;\n}\n\n.sidebar {\n    grid-area: sidebar;\n    background-color: #e74c3c;\n    padding: 20px;\n}\n\n.main {\n    grid-area: main;\n    background-color: #2ecc71;\n    padding: 20px;\n}\n\n.footer {\n    grid-area: footer;\n    background-color: #34495e;\n    padding: 20px;\n    color: white;\n}',
      hints: [
        'Use display: grid to create a grid container',
        'grid-template-areas defines named grid regions',
        'grid-area assigns elements to specific areas',
        'Use fr unit for flexible grid tracks',
        'gap adds space between all grid items'
      ],
      testCases: [
        {
          input: 'display: grid',
          expected: 'present',
          description: 'Should use CSS Grid'
        },
        {
          input: 'grid-template-areas',
          expected: 'present',
          description: 'Should define grid areas'
        }
      ]
    },
    {
      id: 5,
      title: 'CSS Animations and Transitions',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Create smooth animations and transitions with CSS',
      language: 'CSS',
      instructions: [
        'Create a button with hover transition effects',
        'Add a keyframe animation for a loading spinner',
        'Use transform properties for smooth animations',
        'Control animation timing and duration',
        'Add animation delays and iterations'
      ],
      starterCode: '.animated-button {\n    /* Add button styles and transitions */\n}\n\n.animated-button:hover {\n    /* Add hover effects */\n}\n\n.spinner {\n    /* Add spinner styles */\n}\n\n@keyframes spin {\n    /* Define spinning animation */\n}',
      solution: '.animated-button {\n    background-color: #3498db;\n    color: white;\n    padding: 12px 24px;\n    border: none;\n    border-radius: 6px;\n    cursor: pointer;\n    transition: all 0.3s ease;\n    transform: scale(1);\n}\n\n.animated-button:hover {\n    background-color: #2980b9;\n    transform: scale(1.05);\n    box-shadow: 0 4px 8px rgba(0,0,0,0.2);\n}\n\n.spinner {\n    width: 40px;\n    height: 40px;\n    border: 4px solid #f3f3f3;\n    border-top: 4px solid #3498db;\n    border-radius: 50%;\n    animation: spin 1s linear infinite;\n}\n\n@keyframes spin {\n    0% {\n        transform: rotate(0deg);\n    }\n    100% {\n        transform: rotate(360deg);\n    }\n}',
      hints: [
        'Use transition property for smooth hover effects',
        'transform: scale() changes element size',
        '@keyframes defines custom animations',
        'animation property applies keyframe animations',
        'Use linear timing for constant speed animations'
      ],
      testCases: [
        {
          input: 'transition:',
          expected: 'present',
          description: 'Should include transition effects'
        },
        {
          input: '@keyframes',
          expected: 'present',
          description: 'Should define keyframe animation'
        }
      ]
    },
    {
      id: 6,
      title: 'Responsive Design with Media Queries',
      difficulty: 'Hard' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Create responsive layouts that work on all device sizes',
      language: 'CSS',
      instructions: [
        'Create a responsive navigation menu',
        'Use media queries for different screen sizes',
        'Implement mobile-first design approach',
        'Add breakpoints for tablet and desktop',
        'Use flexible units and responsive images'
      ],
      starterCode: '.navbar {\n    /* Add navbar styles */\n}\n\n.nav-menu {\n    /* Add menu styles */\n}\n\n.hamburger {\n    /* Add hamburger menu styles */\n}\n\n/* Add media queries here */\n@media (min-width: 768px) {\n    /* Tablet styles */\n}\n\n@media (min-width: 1024px) {\n    /* Desktop styles */\n}',
      solution: '.navbar {\n    background-color: #333;\n    padding: 1rem;\n    position: relative;\n}\n\n.nav-menu {\n    display: none;\n    flex-direction: column;\n    position: absolute;\n    top: 100%;\n    left: 0;\n    width: 100%;\n    background-color: #333;\n}\n\n.nav-menu.active {\n    display: flex;\n}\n\n.nav-menu a {\n    color: white;\n    text-decoration: none;\n    padding: 1rem;\n    border-bottom: 1px solid #555;\n}\n\n.hamburger {\n    display: block;\n    background: none;\n    border: none;\n    color: white;\n    font-size: 1.5rem;\n    cursor: pointer;\n}\n\n/* Tablet styles */\n@media (min-width: 768px) {\n    .hamburger {\n        display: none;\n    }\n    \n    .nav-menu {\n        display: flex;\n        flex-direction: row;\n        position: static;\n        width: auto;\n    }\n    \n    .nav-menu a {\n        border-bottom: none;\n        border-right: 1px solid #555;\n    }\n}\n\n/* Desktop styles */\n@media (min-width: 1024px) {\n    .navbar {\n        padding: 1rem 2rem;\n    }\n    \n    .nav-menu a {\n        padding: 1rem 1.5rem;\n    }\n    \n    .nav-menu a:hover {\n        background-color: #555;\n    }\n}',
      hints: [
        'Start with mobile styles first (mobile-first approach)',
        'Use min-width media queries for larger screens',
        'display: none/flex can show/hide elements',
        'position: absolute for mobile dropdown menus',
        'Use relative units (rem, %) for scalability'
      ],
      testCases: [
        {
          input: '@media (min-width:',
          expected: 'present',
          description: 'Should include media queries'
        },
        {
          input: 'flex-direction:',
          expected: 'present',
          description: 'Should use flexbox for layout'
        }
      ]
    },
    {
      id: 6,
      title: 'Java Input Basics',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Read user input using Scanner and process values',
      language: 'Java',
      instructions: [
        'Create a Scanner to read name and age',
        'Convert age to int and add 1',
        'Print a greeting including the future age',
        'Handle non-numeric input safely'
      ],
      starterCode: 'import java.util.*;\n\npublic class UserInput {\n    public static void main(String[] args) {\n        // Your code here\n    }\n}',
      solution: 'import java.util.*;\n\npublic class UserInput {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print("Enter your name: ");\n        String name = sc.nextLine();\n        System.out.print("Enter your age: ");\n        String ageInput = sc.nextLine();\n        try {\n            int age = Integer.parseInt(ageInput);\n            int future = age + 1;\n            System.out.println("Hello, " + name + "! Next year you will be " + future + ".");\n        } catch (NumberFormatException e) {\n            System.out.println("Invalid age. Please enter a whole number.");\n        }\n        sc.close();\n    }\n}',
      hints: [
        'Use new Scanner(System.in)',
        'Parse integers with Integer.parseInt(String)'
      ],
      testCases: [
        { input: 'new Scanner', expected: 'present', description: 'Should create Scanner' },
        { input: 'parseInt', expected: 'conversion', description: 'Should convert age to int' }
      ]
    },
    {
      id: 7,
      title: 'Java Output Formatting',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Format console output using printf and String.format',
      language: 'Java',
      instructions: [
        'Print a price with two decimals using printf',
        'Print a table row with padded columns',
        'Use format specifiers for alignment'
      ],
      starterCode: 'public class Formatting {\n    public static void main(String[] args) {\n        String product = "Notebook";\n        double price = 9.5;\n        int qty = 3;\n        // Your code here\n    }\n}',
      solution: 'public class Formatting {\n    public static void main(String[] args) {\n        String product = "Notebook";\n        double price = 9.5;\n        int qty = 3;\n        System.out.printf("%s - $%.2f (x%d)\\n", product, price, qty);\n        System.out.printf("| %-10s | %4d | $%6.2f |\\n", product, qty, price);\n    }\n}',
      hints: [
        'Use System.out.printf for formatted output',
        '%-10s left-aligns a string in a 10-char field'
      ],
      testCases: [
        { input: 'printf', expected: 'present', description: 'Should use printf' },
        { input: '%6.2f', expected: 'format', description: 'Should format money value' }
      ]
    }
  ],
  javascript: [
    {
      id: 1,
      title: 'Variables and Data Types',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Learn JavaScript variables, data types, and basic operations',
      language: 'JavaScript',
      instructions: [
        'Create a variable "name" and assign your name as a string',
        'Create a variable "age" and assign a number',
        'Create a variable "isStudent" and assign a boolean',
        'Create a variable "hobbies" as an array with 3 items',
        'Log all variables to the console'
      ],
      starterCode: '// Declare your variables here\n\n// Log them to console\nconsole.log("Name:", name);\nconsole.log("Age:", age);\nconsole.log("Is Student:", isStudent);\nconsole.log("Hobbies:", hobbies);',
      solution: 'const name = "John Doe";\nconst age = 25;\nconst isStudent = true;\nconst hobbies = ["reading", "coding", "gaming"];\n\nconsole.log("Name:", name);\nconsole.log("Age:", age);\nconsole.log("Is Student:", isStudent);\nconsole.log("Hobbies:", hobbies);',
      hints: [
        'Use const for values that won\'t change, let for variables',
        'Strings are enclosed in quotes',
        'Arrays are created with square brackets []',
        'Booleans are true or false (no quotes)'
      ],
      testCases: [
        {
          input: 'const name',
          expected: 'string variable',
          description: 'Should declare name as a string'
        },
        {
          input: 'console.log',
          expected: 'output variables',
          description: 'Should log all variables'
        }
      ]
    },
    {
      id: 2,
      title: 'Functions and Arrow Functions',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Create reusable functions using different JavaScript function syntax',
      language: 'JavaScript',
      instructions: [
        'Create a function "greet" that takes a name parameter and returns a greeting',
        'Create an arrow function "add" that takes two numbers and returns their sum',
        'Create a function "getFullName" that takes first and last name and returns full name',
        'Test all functions by calling them and logging results'
      ],
      starterCode: '// Create your functions here\n\n// Test your functions\nconsole.log(greet("World"));\nconsole.log(add(5, 3));\nconsole.log(getFullName("John", "Doe"));',
      solution: 'function greet(name) {\n    return `Hello, ${name}!`;\n}\n\nconst add = (a, b) => a + b;\n\nfunction getFullName(firstName, lastName) {\n    return `${firstName} ${lastName}`;\n}\n\nconsole.log(greet("World"));\nconsole.log(add(5, 3));\nconsole.log(getFullName("John", "Doe"));',
      hints: [
        'Regular functions: function name(params) { return value; }',
        'Arrow functions: const name = (params) => value;',
        'Use template literals with backticks for string interpolation',
        'Parameters are passed inside the parentheses'
      ],
      testCases: [
        {
          input: 'greet("Test")',
          expected: 'Hello, Test!',
          description: 'Greet function should return proper greeting'
        },
        {
          input: 'add(2, 3)',
          expected: '5',
          description: 'Add function should return sum'
        }
      ]
    },
    {
      id: 3,
      title: 'Arrays and Array Methods',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Work with JavaScript arrays and learn essential array methods',
      language: 'JavaScript',
      instructions: [
        'Create an array of numbers from 1 to 5',
        'Use map() to create a new array with each number doubled',
        'Use filter() to get only even numbers from the original array',
        'Use reduce() to calculate the sum of all numbers',
        'Log all results'
      ],
      starterCode: '// Create your array\nconst numbers = [1, 2, 3, 4, 5];\n\n// Use array methods\nconst doubled = // your code here\nconst evenNumbers = // your code here\nconst sum = // your code here\n\n// Log results\nconsole.log("Original:", numbers);\nconsole.log("Doubled:", doubled);\nconsole.log("Even numbers:", evenNumbers);\nconsole.log("Sum:", sum);',
      solution: 'const numbers = [1, 2, 3, 4, 5];\n\nconst doubled = numbers.map(num => num * 2);\nconst evenNumbers = numbers.filter(num => num % 2 === 0);\nconst sum = numbers.reduce((acc, num) => acc + num, 0);\n\nconsole.log("Original:", numbers);\nconsole.log("Doubled:", doubled);\nconsole.log("Even numbers:", evenNumbers);\nconsole.log("Sum:", sum);',
      hints: [
        'map() transforms each element and returns a new array',
        'filter() keeps elements that pass a condition',
        'reduce() accumulates values into a single result',
        'Use modulo operator (%) to check for even numbers'
      ],
      testCases: [
        {
          input: 'numbers.map',
          expected: 'doubled array',
          description: 'Should use map to double numbers'
        },
        {
          input: 'numbers.filter',
          expected: 'even numbers',
          description: 'Should filter even numbers'
        }
      ]
    },
    {
      id: 4,
      title: 'DOM Manipulation and Events',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Learn to interact with HTML elements using JavaScript DOM methods',
      language: 'JavaScript',
      instructions: [
        'Select elements using querySelector and getElementById',
        'Change element content and styles dynamically',
        'Add event listeners for user interactions',
        'Create and append new elements to the DOM',
        'Handle form submissions and input validation'
      ],
      starterCode: '// Get references to DOM elements\nconst button = document.getElementById("myButton");\nconst output = document.querySelector(".output");\nconst input = document.querySelector("#textInput");\n\n// Add event listeners\n// Your code here\n\n// Function to update display\nfunction updateDisplay(text) {\n    // Your code here\n}',
      solution: '// Get references to DOM elements\nconst button = document.getElementById("myButton");\nconst output = document.querySelector(".output");\nconst input = document.querySelector("#textInput");\n\n// Add event listeners\nbutton.addEventListener("click", function() {\n    const inputValue = input.value;\n    if (inputValue.trim() !== "") {\n        updateDisplay(inputValue);\n        input.value = ""; // Clear input\n    } else {\n        alert("Please enter some text!");\n    }\n});\n\n// Handle Enter key press\ninput.addEventListener("keypress", function(event) {\n    if (event.key === "Enter") {\n        button.click();\n    }\n});\n\n// Function to update display\nfunction updateDisplay(text) {\n    const newElement = document.createElement("p");\n    newElement.textContent = `You entered: ${text}`;\n    newElement.style.color = "#2ecc71";\n    newElement.style.margin = "10px 0";\n    output.appendChild(newElement);\n}',
      hints: [
        'Use document.getElementById() to select elements by ID',
        'Use document.querySelector() for CSS selector-based selection',
        'addEventListener() attaches event handlers to elements',
        'createElement() creates new HTML elements',
        'appendChild() adds elements to the DOM'
      ],
      testCases: [
        {
          input: 'addEventListener',
          expected: 'present',
          description: 'Should add event listeners'
        },
        {
          input: 'createElement',
          expected: 'present',
          description: 'Should create new elements'
        }
      ]
    },
    {
      id: 5,
      title: 'Async JavaScript and Promises',
      difficulty: 'Hard' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Master asynchronous programming with Promises and async/await',
      language: 'JavaScript',
      instructions: [
        'Create a Promise that resolves after a delay',
        'Use async/await to handle asynchronous operations',
        'Implement error handling with try/catch',
        'Chain multiple asynchronous operations',
        'Simulate API calls with fetch-like functions'
      ],
      starterCode: '// Create a delay function that returns a Promise\nfunction delay(ms) {\n    // Your code here\n}\n\n// Create an async function to fetch user data\nasync function fetchUserData(userId) {\n    // Your code here\n}\n\n// Test the functions\nfetchUserData(1)\n    .then(data => console.log(data))\n    .catch(error => console.error(error));',
      solution: '// Create a delay function that returns a Promise\nfunction delay(ms) {\n    return new Promise(resolve => {\n        setTimeout(resolve, ms);\n    });\n}\n\n// Simulate API call\nfunction simulateApiCall(userId) {\n    return new Promise((resolve, reject) => {\n        setTimeout(() => {\n            if (userId > 0) {\n                resolve({\n                    id: userId,\n                    name: `User ${userId}`,\n                    email: `user${userId}@example.com`\n                });\n            } else {\n                reject(new Error("Invalid user ID"));\n            }\n        }, 1000);\n    });\n}\n\n// Create an async function to fetch user data\nasync function fetchUserData(userId) {\n    try {\n        console.log("Fetching user data...");\n        await delay(500); // Simulate loading delay\n        const userData = await simulateApiCall(userId);\n        console.log("User data received!");\n        return userData;\n    } catch (error) {\n        console.error("Error fetching user data:", error.message);\n        throw error;\n    }\n}\n\n// Test the functions\nfetchUserData(1)\n    .then(data => console.log("Success:", data))\n    .catch(error => console.error("Failed:", error.message));\n\n// Test with invalid ID\nfetchUserData(-1)\n    .then(data => console.log("Success:", data))\n    .catch(error => console.error("Failed:", error.message));',
      hints: [
        'new Promise() creates a Promise with resolve/reject callbacks',
        'async functions automatically return Promises',
        'await pauses execution until Promise resolves',
        'try/catch blocks handle errors in async functions',
        'setTimeout() simulates asynchronous operations'
      ],
      testCases: [
        {
          input: 'new Promise',
          expected: 'present',
          description: 'Should create Promises'
        },
        {
          input: 'async function',
          expected: 'present',
          description: 'Should use async/await syntax'
        }
      ]
    },
    {
      id: 6,
      title: 'ES6+ Modern JavaScript Features',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Explore modern JavaScript features like destructuring, spread operator, and modules',
      language: 'JavaScript',
      instructions: [
        'Use destructuring assignment for arrays and objects',
        'Implement the spread operator for arrays and objects',
        'Create and use template literals with expressions',
        'Use default parameters in functions',
        'Implement arrow functions with various syntaxes'
      ],
      starterCode: '// Sample data\nconst user = {\n    name: "John Doe",\n    age: 30,\n    email: "john@example.com",\n    address: {\n        city: "New York",\n        country: "USA"\n    }\n};\n\nconst numbers = [1, 2, 3, 4, 5];\n\n// Use destructuring and modern features\n// Your code here',
      solution: '// Sample data\nconst user = {\n    name: "John Doe",\n    age: 30,\n    email: "john@example.com",\n    address: {\n        city: "New York",\n        country: "USA"\n    }\n};\n\nconst numbers = [1, 2, 3, 4, 5];\n\n// Destructuring assignment\nconst { name, age, address: { city } } = user;\nconst [first, second, ...rest] = numbers;\n\nconsole.log(`Name: ${name}, Age: ${age}, City: ${city}`);\nconsole.log(`First: ${first}, Second: ${second}, Rest: ${rest}`);\n\n// Spread operator\nconst newNumbers = [...numbers, 6, 7, 8];\nconst userCopy = { ...user, age: 31, phone: "123-456-7890" };\n\nconsole.log("Extended numbers:", newNumbers);\nconsole.log("Updated user:", userCopy);\n\n// Arrow functions with default parameters\nconst greetUser = (name = "Guest", greeting = "Hello") => {\n    return `${greeting}, ${name}!`;\n};\n\n// Short arrow function\nconst multiply = (a, b = 1) => a * b;\n\n// Template literals with expressions\nconst userInfo = `\n    User Information:\n    - Name: ${name}\n    - Age: ${age}\n    - Location: ${city}\n    - Greeting: ${greetUser(name)}\n    - Numbers sum: ${numbers.reduce((sum, num) => sum + num, 0)}\n`;\n\nconsole.log(userInfo);\n\n// Array methods with arrow functions\nconst evenNumbers = numbers.filter(num => num % 2 === 0);\nconst squaredNumbers = numbers.map(num => num ** 2);\n\nconsole.log("Even numbers:", evenNumbers);\nconsole.log("Squared numbers:", squaredNumbers);',
      hints: [
        'Use curly braces {} for object destructuring',
        'Use square brackets [] for array destructuring',
        'Spread operator (...) expands arrays and objects',
        'Template literals use backticks and ${} for expressions',
        'Arrow functions can be shortened for single expressions'
      ],
      testCases: [
        {
          input: 'const { name',
          expected: 'present',
          description: 'Should use object destructuring'
        },
        {
          input: '...numbers',
          expected: 'present',
          description: 'Should use spread operator'
        }
      ]
    }
  ],
  python: [
    {
      id: 1,
      title: 'Python Basics and Variables',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Learn Python syntax, variables, and basic data types',
      language: 'Python',
      instructions: [
        'Create variables for your name (string), age (integer), and height (float)',
        'Create a list of your favorite colors',
        'Create a dictionary with personal information',
        'Print all variables with descriptive labels'
      ],
      starterCode: '# Create your variables here\n\n# Print them with labels\nprint("Name:", name)\nprint("Age:", age)\nprint("Height:", height)\nprint("Favorite colors:", colors)\nprint("Personal info:", person_info)',
      solution: 'name = "Alice"\nage = 25\nheight = 5.6\ncolors = ["blue", "green", "purple"]\nperson_info = {\n    "name": name,\n    "age": age,\n    "city": "New York"\n}\n\nprint("Name:", name)\nprint("Age:", age)\nprint("Height:", height)\nprint("Favorite colors:", colors)\nprint("Personal info:", person_info)',
      hints: [
        'Python variables don\'t need type declarations',
        'Lists use square brackets []',
        'Dictionaries use curly braces {} with key: value pairs',
        'Use print() function to display output'
      ],
      testCases: [
        {
          input: 'name = ',
          expected: 'string variable',
          description: 'Should create name variable'
        },
        {
          input: 'print',
          expected: 'output',
          description: 'Should print all variables'
        }
      ]
    },
    {
      id: 2,
      title: 'Control Flow and Loops',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Master Python control structures including if statements and loops',
      language: 'Python',
      instructions: [
        'Create a function that checks if a number is positive, negative, or zero',
        'Use a for loop to print numbers 1 through 10',
        'Use a while loop to find the factorial of 5',
        'Create a list comprehension to get squares of numbers 1-5'
      ],
      starterCode: '# Function to check number sign\ndef check_number(num):\n    # Your if-elif-else here\n    pass\n\n# For loop example\nprint("Numbers 1-10:")\n# Your for loop here\n\n# While loop for factorial\nn = 5\nfactorial = 1\n# Your while loop here\nprint(f\"Factorial of \{n\} is \{factorial\}\")\n\n# List comprehension\nsquares = # Your list comprehension here\nprint("Squares:", squares)',
      solution: 'def check_number(num):\n    if num > 0:\n        return "positive"\n    elif num < 0:\n        return "negative"\n    else:\n        return "zero"\n\nprint("Numbers 1-10:")\nfor i in range(1, 11):\n    print(i, end=" ")\nprint()  # New line\n\nn = 5\nfactorial = 1\ni = 1\nwhile i <= n:\n    factorial *= i\n    i += 1\nprint(f\"Factorial of \{n\} is \{factorial\}\")\n\nsquares = [x**2 for x in range(1, 6)]\nprint("Squares:", squares)\n\n# Test the function\nprint("Check -5:", check_number(-5))\nprint("Check 0:", check_number(0))\nprint("Check 8:", check_number(8))',
      hints: [
        'Use if, elif, else for conditional logic',
        'range(1, 11) creates numbers 1 through 10',
        'while loops continue until condition is false',
        'List comprehension: [expression for item in iterable]'
      ],
      testCases: [
        {
          input: 'def check_number',
          expected: 'function definition',
          description: 'Should define check_number function'
        },
        {
          input: 'for i in range',
          expected: 'loop',
          description: 'Should use for loop'
        }
      ]
    },
    {
      id: 3,
      title: 'Python Functions and Modules',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Create reusable functions and work with Python modules',
      language: 'Python',
      instructions: [
        'Create a function with default parameters',
        'Implement a function that returns multiple values',
        'Use *args and **kwargs in function definitions',
        'Create a simple calculator with multiple operations',
        'Import and use built-in Python modules'
      ],
      starterCode: '# Import necessary modules\nimport math\nimport random\n\n# Function with default parameters\ndef greet_user(name, greeting="Hello"):\n    # Your code here\n    pass\n\n# Function returning multiple values\ndef get_circle_properties(radius):\n    # Calculate area and circumference\n    # Your code here\n    pass\n\n# Function with *args and **kwargs\ndef flexible_function(*args, **kwargs):\n    # Your code here\n    pass\n\n# Simple calculator\ndef calculator(operation, a, b):\n    # Your code here\n    pass\n\n# Test your functions\nprint(greet_user("Alice"))\nprint(greet_user("Bob", "Hi"))\narea, circumference = get_circle_properties(5)\nprint(f\"Circle: Area=\{area\}, Circumference=\{circumference\}\")',
      solution: '# Import necessary modules\nimport math\nimport random\n\n# Function with default parameters\ndef greet_user(name, greeting="Hello"):\n    return f\"\{greeting\}, \{name\}! Welcome to Python programming.\"\n\n# Function returning multiple values\ndef get_circle_properties(radius):\n    area = math.pi * radius ** 2\n    circumference = 2 * math.pi * radius\n    return area, circumference\n\n# Function with *args and **kwargs\ndef flexible_function(*args, **kwargs):\n    print("Positional arguments:", args)\n    print("Keyword arguments:", kwargs)\n    \n    # Calculate sum of all numeric arguments\n    total = sum(arg for arg in args if isinstance(arg, (int, float)))\n    \n    # Get operation from kwargs\n    operation = kwargs.get("operation", "sum")\n    \n    if operation == "average" and args:\n        return total / len([arg for arg in args if isinstance(arg, (int, float))])\n    return total\n\n# Simple calculator\ndef calculator(operation, a, b):\n    operations = {\n        "add": a + b,\n        "subtract": a - b,\n        "multiply": a * b,\n        "divide": a / b if b != 0 else "Cannot divide by zero",\n        "power": a ** b,\n        "modulo": a % b if b != 0 else "Cannot modulo by zero"\n    }\n    \n    return operations.get(operation, "Invalid operation")\n\n# Test your functions\nprint(greet_user("Alice"))\nprint(greet_user("Bob", "Hi"))\n\narea, circumference = get_circle_properties(5)\nprint(f\"Circle: Area=\{area:.2f\}, Circumference=\{circumference:.2f\}\")\n\nprint("\\nFlexible function tests:")\nflexible_function(1, 2, 3, 4, operation="sum")\nprint("Sum result:", flexible_function(10, 20, 30))\nprint("Average result:", flexible_function(10, 20, 30, operation="average"))\n\nprint("\\nCalculator tests:")\nprint("10 + 5 =", calculator("add", 10, 5))\nprint("10 - 5 =", calculator("subtract", 10, 5))\nprint("10 * 5 =", calculator("multiply", 10, 5))\nprint("10 / 5 =", calculator("divide", 10, 5))\nprint("10 ^ 2 =", calculator("power", 10, 2))\n\n# Random number example\nprint(f\"\\nRandom number between 1-100: \{random.randint(1, 100)\}\")',
      hints: [
        'Default parameters go after required parameters',
        'Return multiple values with comma separation',
        '*args collects positional arguments into a tuple',
        '**kwargs collects keyword arguments into a dictionary',
        'Use isinstance() to check variable types'
      ],
      testCases: [
        {
          input: 'def greet_user',
          expected: 'function definition',
          description: 'Should define greet_user function'
        },
        {
          input: '*args',
          expected: 'present',
          description: 'Should use *args parameter'
        }
      ]
    },
    {
      id: 4,
      title: 'Object-Oriented Programming in Python',
      difficulty: 'Hard' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Learn Python classes, inheritance, and object-oriented programming concepts',
      language: 'Python',
      instructions: [
        'Create a base class with constructor and methods',
        'Implement inheritance with a child class',
        'Use method overriding and super()',
        'Add class variables and instance variables',
        'Implement special methods (__str__, __repr__)'
      ],
      starterCode: '# Base class\nclass Animal:\n    # Class variable\n    species_count = 0\n    \n    def __init__(self, name, species):\n        # Your code here\n        pass\n    \n    def make_sound(self):\n        # Your code here\n        pass\n    \n    def __str__(self):\n        # Your code here\n        pass\n\n# Child class\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        # Your code here\n        pass\n    \n    def make_sound(self):\n        # Override parent method\n        pass\n    \n    def fetch(self):\n        # Dog-specific method\n        pass\n\n# Test your classes\ndog = Dog("Buddy", "Golden Retriever")\nprint(dog)\ndog.make_sound()\ndog.fetch()',
      solution: '# Base class\nclass Animal:\n    # Class variable\n    species_count = 0\n    \n    def __init__(self, name, species):\n        self.name = name\n        self.species = species\n        Animal.species_count += 1\n    \n    def make_sound(self):\n        return f"\{self.name\} makes a generic animal sound"\n    \n    def get_info(self):\n        return f"Name: \{self.name\}, Species: \{self.species\}\"\n    \n    def __str__(self):\n        return f"\{self.name\} the \{self.species\}\"\n    \n    def __repr__(self):\n        return f"Animal(name=\'\{self.name\}\', species=\'\{self.species\}\')"',
      hints: [
        'Use super() to call parent class methods',
        'Class variables are shared by all instances',
        'Instance variables are unique to each object',
        '__str__ returns user-friendly string representation',
        '@classmethod decorator creates class methods'
      ],
      testCases: [
        {
          input: 'class Animal',
          expected: 'class definition',
          description: 'Should define Animal base class'
        },
        {
          input: 'super()',
          expected: 'present',
          description: 'Should use super() for inheritance'
        }
      ]
    },
    {
      id: 5,
      title: 'File Handling and Exception Management',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Learn to work with files and handle exceptions in Python',
      language: 'Python',
      instructions: [
        'Read and write text files safely',
        'Use try/except blocks for error handling',
        'Work with different file modes',
        'Handle specific exception types',
        'Use context managers (with statement)'
      ],
      starterCode: '# File operations with exception handling\ndef write_to_file(filename, content):\n    # Your code here\n    pass\n\ndef read_from_file(filename):\n    # Your code here\n    pass\n\ndef append_to_file(filename, content):\n    # Your code here\n    pass\n\ndef safe_divide(a, b):\n    # Handle division by zero\n    pass\n\n# Test your functions\nwrite_to_file("test.txt", "Hello, Python!")\ncontent = read_from_file("test.txt")\nprint("File content:", content)\n\nappend_to_file("test.txt", "\\nThis is a new line.")\nprint("Division result:", safe_divide(10, 2))\nprint("Division by zero:", safe_divide(10, 0))',
      solution: 'import os\n\n# File operations with exception handling\ndef write_to_file(filename, content):\n    try:\n        with open(filename, \'w\', encoding=\'utf-8\') as file:\n            file.write(content)\n        return f"Successfully wrote to \{filename\}\"\n    except IOError as e:\n        return f"Error writing to file: \{e\}\"\n    except Exception as e:\n        return f"Unexpected error: \{e\}\"\n\ndef read_from_file(filename):\n    try:\n        with open(filename, \'r\', encoding=\'utf-8\') as file:\n            return file.read()\n    except FileNotFoundError:\n        return f"File \{filename\} not found\"\n    except IOError as e:\n        return f"Error reading file: \{e\}\"\n    except Exception as e:\n        return f"Unexpected error: \{e\}\"\n\ndef append_to_file(filename, content):\n    try:\n        with open(filename, \'a\', encoding=\'utf-8\') as file:\n            file.write(content)\n        return f"Successfully appended to \{filename\}\"\n    except IOError as e:\n        return f"Error appending to file: \{e\}\"\n    except Exception as e:\n        return f"Unexpected error: \{e\}\"\n\ndef safe_divide(a, b):\n    try:\n        result = a / b\n        return result\n    except ZeroDivisionError:\n        return "Cannot divide by zero"\n    except TypeError:\n        return "Invalid input types for division"\n    except Exception as e:\n        return f"Unexpected error: \{e\}\"\n\ndef process_numbers_file(filename):\n    """Read numbers from file and calculate statistics"""\n    try:\n        with open(filename, \'r\') as file:\n            numbers = []\n            for line_num, line in enumerate(file, 1):\n                try:\n                    number = float(line.strip())\n                    numbers.append(number)\n                except ValueError:\n                    print(f"Warning: Invalid number on line \{line_num\}: \{line.strip()\}\")\n            \n            if numbers:\n                return {\n                    \'count\': len(numbers),\n                    \'sum\': sum(numbers),\n                    \'average\': sum(numbers) / len(numbers),\n                    \'min\': min(numbers),\n                    \'max\': max(numbers)\n                }\n            else:\n                return "No valid numbers found in file"\n                \n    except FileNotFoundError:\n        return f"File \{filename\} not found\"\n    except Exception as e:\n        return f"Error processing file: \{e\}\"\n\n# Test your functions\nprint("Testing file operations:")\nprint(write_to_file("test.txt", "Hello, Python!\\nThis is line 2."))\n\ncontent = read_from_file("test.txt")\nprint("File content:")\nprint(content)\n\nprint("\\nAppending to file:")\nprint(append_to_file("test.txt", "\\nThis is a new line."))\n\ncontent = read_from_file("test.txt")\nprint("Updated file content:")\nprint(content)\n\nprint("\\nTesting safe division:")\nprint("10 / 2 =", safe_divide(10, 2))\nprint("10 / 0 =", safe_divide(10, 0))\nprint("10 / \'a\' =", safe_divide(10, \'a\'))\n\n# Create a numbers file for testing\nprint("\\nCreating numbers file:")\nnumbers_content = "10\\n20\\n30\\ninvalid\\n40\\n50"\nprint(write_to_file("numbers.txt", numbers_content))\n\nprint("\\nProcessing numbers file:")\nstats = process_numbers_file("numbers.txt")\nprint(stats)\n\n# Clean up test files\ntry:\n    os.remove("test.txt")\n    os.remove("numbers.txt")\n    print("\\nTest files cleaned up")\nexcept:\n    print("\\nCould not clean up test files")',
      hints: [
        'Use \'with\' statement for automatic file closing',
        'Handle specific exceptions before general ones',
        'FileNotFoundError is for missing files',
        'IOError covers general file operation errors',
        'Always specify encoding when working with text files'
      ],
      testCases: [
        {
          input: 'with open',
          expected: 'present',
          description: 'Should use context manager for file operations'
        },
        {
          input: 'except',
          expected: 'present',
          description: 'Should handle exceptions'
        }
      ]
    }
  ],
  java: [
    {
      id: 1,
      title: 'Java Class and Methods',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Learn Java class structure, methods, and object-oriented basics',
      language: 'Java',
      instructions: [
        'Create a public class named "Person"',
        'Add private fields for name (String) and age (int)',
        'Create a constructor that takes name and age parameters',
        'Add getter methods for both fields',
        'Create a method that returns a greeting message'
      ],
      starterCode: '// Create your Person class here\npublic class Person {\n    // Private fields\n    \n    // Constructor\n    \n    // Getter methods\n    \n    // Greeting method\n    \n    // Main method for testing\n    public static void main(String[] args) {\n        Person person = new Person("John", 25);\n        System.out.println(person.getName());\n        System.out.println(person.getAge());\n        System.out.println(person.greet());\n    }\n}',
      solution: 'public class Person {\n    private String name;\n    private int age;\n    \n    public Person(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n    \n    public String getName() {\n        return name;\n    }\n    \n    public int getAge() {\n        return age;\n    }\n    \n    public String greet() {\n        return "Hello, my name is " + name + " and I am " + age + " years old.";\n    }\n    \n    public static void main(String[] args) {\n        Person person = new Person("John", 25);\n        System.out.println(person.getName());\n        System.out.println(person.getAge());\n        System.out.println(person.greet());\n    }\n}',
      hints: [
        'Private fields are accessed only within the class',
        'Constructor name must match class name',
        'Use "this" to refer to instance variables',
        'Getter methods typically start with "get"'
      ],
      testCases: [
        {
          input: 'public class Person',
          expected: 'class declaration',
          description: 'Should define Person class'
        },
        {
          input: 'private String name',
          expected: 'private field',
          description: 'Should have private fields'
        }
      ]
    },
    {
      id: 2,
      title: 'Java Arrays and Collections',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Work with Java arrays and ArrayList collections',
      language: 'Java',
      instructions: [
        'Create an array of integers with values 10, 20, 30, 40, 50',
        'Create an ArrayList of strings with programming languages',
        'Write a method to find the sum of array elements',
        'Write a method to print all elements in the ArrayList',
        'Demonstrate both methods in the main method'
      ],
      starterCode: 'import java.util.ArrayList;\nimport java.util.Arrays;\n\npublic class ArrayExample {\n    \n    // Method to calculate sum of array\n    public static int calculateSum(int[] numbers) {\n        // Your implementation here\n        return 0;\n    }\n    \n    // Method to print ArrayList\n    public static void printList(ArrayList<String> list) {\n        // Your implementation here\n    }\n    \n    public static void main(String[] args) {\n        // Create array\n        int[] numbers = {10, 20, 30, 40, 50};\n        \n        // Create ArrayList\n        ArrayList<String> languages = new ArrayList<>();\n        // Add languages to the list\n        \n        // Test methods\n        System.out.println("Sum: " + calculateSum(numbers));\n        printList(languages);\n    }\n}',
      solution: 'import java.util.ArrayList;\nimport java.util.Arrays;\n\npublic class ArrayExample {\n    \n    public static int calculateSum(int[] numbers) {\n        int sum = 0;\n        for (int num : numbers) {\n            sum += num;\n        }\n        return sum;\n    }\n    \n    public static void printList(ArrayList<String> list) {\n        System.out.println("Programming Languages:");\n        for (String language : list) {\n            System.out.println("- " + language);\n        }\n    }\n    \n    public static void main(String[] args) {\n        int[] numbers = {10, 20, 30, 40, 50};\n        \n        ArrayList<String> languages = new ArrayList<>();\n        languages.add("Java");\n        languages.add("Python");\n        languages.add("JavaScript");\n        languages.add("C++");\n        \n        System.out.println("Array: " + Arrays.toString(numbers));\n        System.out.println("Sum: " + calculateSum(numbers));\n        printList(languages);\n    }\n}',
      hints: [
        'Use enhanced for loop: for (type item : collection)',
        'ArrayList.add() method adds elements',
        'Arrays are fixed size, ArrayList is dynamic',
        'Import ArrayList from java.util package'
      ],
      testCases: [
        {
          input: 'calculateSum',
          expected: 'method implementation',
          description: 'Should implement calculateSum method'
        },
        {
          input: 'ArrayList<String>',
          expected: 'ArrayList usage',
          description: 'Should use ArrayList for languages'
        }
      ]
    },
    {
      id: 3,
      title: 'Java Inheritance and Polymorphism',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Learn object-oriented programming concepts with inheritance and polymorphism',
      language: 'Java',
      instructions: [
        'Create a base class Vehicle with common properties',
        'Create subclasses Car and Motorcycle that extend Vehicle',
        'Implement method overriding for different behaviors',
        'Use polymorphism to handle different vehicle types',
        'Add abstract methods and interfaces'
      ],
      starterCode: '// Base class\nabstract class Vehicle {\n    protected String brand;\n    protected int year;\n    \n    public Vehicle(String brand, int year) {\n        // Your constructor code here\n    }\n    \n    // Abstract method to be implemented by subclasses\n    public abstract void start();\n    \n    // Concrete method\n    public void displayInfo() {\n        // Your code here\n    }\n}\n\n// Interface for vehicles that can carry cargo\ninterface CargoCapable {\n    void loadCargo(double weight);\n    double getCargoCapacity();\n}\n\n// Car subclass\nclass Car extends Vehicle implements CargoCapable {\n    private int doors;\n    private double cargoCapacity;\n    \n    public Car(String brand, int year, int doors) {\n        // Your code here\n    }\n    \n    @Override\n    public void start() {\n        // Your code here\n    }\n    \n    // Implement CargoCapable interface\n    // Your code here\n}\n\n// Motorcycle subclass\nclass Motorcycle extends Vehicle {\n    private boolean hasSidecar;\n    \n    public Motorcycle(String brand, int year, boolean hasSidecar) {\n        // Your code here\n    }\n    \n    @Override\n    public void start() {\n        // Your code here\n    }\n}\n\npublic class VehicleDemo {\n    public static void main(String[] args) {\n        // Test your classes\n        Car car = new Car("Toyota", 2022, 4);\n        Motorcycle bike = new Motorcycle("Harley", 2021, false);\n        \n        car.start();\n        bike.start();\n        \n        car.displayInfo();\n        bike.displayInfo();\n    }\n}',
      solution: '// Base class\nabstract class Vehicle {\n    protected String brand;\n    protected int year;\n    \n    public Vehicle(String brand, int year) {\n        this.brand = brand;\n        this.year = year;\n    }\n    \n    // Abstract method to be implemented by subclasses\n    public abstract void start();\n    \n    // Concrete method\n    public void displayInfo() {\n        System.out.println("Vehicle: " + brand + " (" + year + ")");\n    }\n    \n    // Getters\n    public String getBrand() { return brand; }\n    public int getYear() { return year; }\n}\n\n// Interface for vehicles that can carry cargo\ninterface CargoCapable {\n    void loadCargo(double weight);\n    double getCargoCapacity();\n}\n\n// Car subclass\nclass Car extends Vehicle implements CargoCapable {\n    private int doors;\n    private double cargoCapacity;\n    private double currentCargo;\n    \n    public Car(String brand, int year, int doors) {\n        super(brand, year);\n        this.doors = doors;\n        this.cargoCapacity = 500.0; // kg\n        this.currentCargo = 0.0;\n    }\n    \n    @Override\n    public void start() {\n        System.out.println("Car engine started with a gentle hum.");\n    }\n    \n    @Override\n    public void displayInfo() {\n        super.displayInfo();\n        System.out.println("Type: Car with " + doors + " doors");\n        System.out.println("Cargo: " + currentCargo + "/" + cargoCapacity + " kg");\n    }\n    \n    // Implement CargoCapable interface\n    @Override\n    public void loadCargo(double weight) {\n        if (currentCargo + weight <= cargoCapacity) {\n            currentCargo += weight;\n            System.out.println("Loaded " + weight + " kg. Total cargo: " + currentCargo + " kg");\n        } else {\n            System.out.println("Cannot load " + weight + " kg. Exceeds capacity!");\n        }\n    }\n    \n    @Override\n    public double getCargoCapacity() {\n        return cargoCapacity;\n    }\n    \n    public int getDoors() { return doors; }\n}\n\n// Motorcycle subclass\nclass Motorcycle extends Vehicle {\n    private boolean hasSidecar;\n    \n    public Motorcycle(String brand, int year, boolean hasSidecar) {\n        super(brand, year);\n        this.hasSidecar = hasSidecar;\n    }\n    \n    @Override\n    public void start() {\n        System.out.println("Motorcycle engine roars to life!");\n    }\n    \n    @Override\n    public void displayInfo() {\n        super.displayInfo();\n        System.out.println("Type: Motorcycle" + (hasSidecar ? " with sidecar" : ""));\n    }\n    \n    public boolean hasSidecar() { return hasSidecar; }\n}\n\npublic class VehicleDemo {\n    public static void main(String[] args) {\n        // Test your classes\n        Car car = new Car("Toyota", 2022, 4);\n        Motorcycle bike = new Motorcycle("Harley", 2021, false);\n        \n        System.out.println("=== Starting Vehicles ===");\n        car.start();\n        bike.start();\n        \n        System.out.println("\\n=== Vehicle Information ===");\n        car.displayInfo();\n        System.out.println();\n        bike.displayInfo();\n        \n        System.out.println("\\n=== Testing Cargo Capability ===");\n        car.loadCargo(200);\n        car.loadCargo(150);\n        car.loadCargo(200); // This should exceed capacity\n        \n        System.out.println("\\n=== Polymorphism Demo ===");\n        Vehicle[] vehicles = {car, bike};\n        for (Vehicle v : vehicles) {\n            System.out.println("Starting " + v.getBrand() + ":");\n            v.start();\n        }\n    }\n}',
      hints: [
        'Use super() to call parent class constructor',
        'Abstract methods must be implemented in subclasses',
        '@Override annotation ensures proper method overriding',
        'Interfaces define contracts that classes must implement',
        'Polymorphism allows treating subclasses as parent type'
      ],
      testCases: [
        {
          input: 'abstract class Vehicle',
          expected: 'abstract class',
          description: 'Should define abstract Vehicle class'
        },
        {
          input: 'implements CargoCapable',
          expected: 'interface implementation',
          description: 'Should implement interface'
        }
      ]
    },
    {
      id: 4,
      title: 'Java Exception Handling',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Master exception handling with try-catch blocks and custom exceptions',
      language: 'Java',
      instructions: [
        'Create custom exception classes',
        'Use try-catch-finally blocks properly',
        'Handle multiple exception types',
        'Implement proper exception propagation',
        'Use try-with-resources for automatic resource management'
      ],
      starterCode: '// Custom exception classes\nclass InsufficientFundsException extends Exception {\n    // Your code here\n}\n\nclass InvalidAccountException extends Exception {\n    // Your code here\n}\n\n// Bank account class with exception handling\nclass BankAccount {\n    private String accountNumber;\n    private double balance;\n    \n    public BankAccount(String accountNumber, double initialBalance) {\n        // Your code here\n    }\n    \n    public void deposit(double amount) throws InvalidAccountException {\n        // Your code here\n    }\n    \n    public void withdraw(double amount) throws InsufficientFundsException, InvalidAccountException {\n        // Your code here\n    }\n    \n    public double getBalance() {\n        return balance;\n    }\n    \n    public String getAccountNumber() {\n        return accountNumber;\n    }\n}\n\n// File operations with try-with-resources\nclass FileProcessor {\n    public static void writeToFile(String filename, String content) {\n        // Use try-with-resources\n        // Your code here\n    }\n    \n    public static String readFromFile(String filename) throws IOException {\n        // Use try-with-resources\n        // Your code here\n        return null;\n    }\n}\n\npublic class ExceptionDemo {\n    public static void main(String[] args) {\n        BankAccount account = new BankAccount("12345", 1000.0);\n        \n        try {\n            account.deposit(500);\n            account.withdraw(200);\n            account.withdraw(2000); // Should throw exception\n        } catch (Exception e) {\n            // Handle exceptions\n        }\n    }\n}',
      solution: 'import java.io.*;\nimport java.nio.file.*;\n\n// Custom exception classes\nclass InsufficientFundsException extends Exception {\n    private double requestedAmount;\n    private double availableBalance;\n    \n    public InsufficientFundsException(double requestedAmount, double availableBalance) {\n        super("Insufficient funds: Requested $" + requestedAmount + ", Available $" + availableBalance);\n        this.requestedAmount = requestedAmount;\n        this.availableBalance = availableBalance;\n    }\n    \n    public double getRequestedAmount() { return requestedAmount; }\n    public double getAvailableBalance() { return availableBalance; }\n}\n\nclass InvalidAccountException extends Exception {\n    public InvalidAccountException(String message) {\n        super("Invalid account operation: " + message);\n    }\n}\n\n// Bank account class with exception handling\nclass BankAccount {\n    private String accountNumber;\n    private double balance;\n    private boolean isActive;\n    \n    public BankAccount(String accountNumber, double initialBalance) throws InvalidAccountException {\n        if (accountNumber == null || accountNumber.trim().isEmpty()) {\n            throw new InvalidAccountException("Account number cannot be empty");\n        }\n        if (initialBalance < 0) {\n            throw new InvalidAccountException("Initial balance cannot be negative");\n        }\n        \n        this.accountNumber = accountNumber;\n        this.balance = initialBalance;\n        this.isActive = true;\n    }\n    \n    public void deposit(double amount) throws InvalidAccountException {\n        if (!isActive) {\n            throw new InvalidAccountException("Account is closed");\n        }\n        if (amount <= 0) {\n            throw new InvalidAccountException("Deposit amount must be positive");\n        }\n        \n        balance += amount;\n        System.out.println("Deposited $" + amount + ". New balance: $" + balance);\n    }\n    \n    public void withdraw(double amount) throws InsufficientFundsException, InvalidAccountException {\n        if (!isActive) {\n            throw new InvalidAccountException("Account is closed");\n        }\n        if (amount <= 0) {\n            throw new InvalidAccountException("Withdrawal amount must be positive");\n        }\n        if (amount > balance) {\n            throw new InsufficientFundsException(amount, balance);\n        }\n        \n        balance -= amount;\n        System.out.println("Withdrew $" + amount + ". New balance: $" + balance);\n    }\n    \n    public void closeAccount() {\n        isActive = false;\n        System.out.println("Account " + accountNumber + " has been closed.");\n    }\n    \n    public double getBalance() { return balance; }\n    public String getAccountNumber() { return accountNumber; }\n    public boolean isActive() { return isActive; }\n}\n\n// File operations with try-with-resources\nclass FileProcessor {\n    public static void writeToFile(String filename, String content) throws IOException {\n        // Use try-with-resources for automatic resource management\n        try (BufferedWriter writer = Files.newBufferedWriter(Paths.get(filename))) {\n            writer.write(content);\n            System.out.println("Successfully wrote to file: " + filename);\n        } catch (IOException e) {\n            System.err.println("Error writing to file: " + e.getMessage());\n            throw e; // Re-throw to let caller handle\n        }\n    }\n    \n    public static String readFromFile(String filename) throws IOException {\n        try (BufferedReader reader = Files.newBufferedReader(Paths.get(filename))) {\n            StringBuilder content = new StringBuilder();\n            String line;\n            while ((line = reader.readLine()) != null) {\n                content.append(line).append("\\n");\n            }\n            System.out.println("Successfully read from file: " + filename);\n            return content.toString();\n        } catch (IOException e) {\n            System.err.println("Error reading from file: " + e.getMessage());\n            throw e;\n        }\n    }\n}\n\npublic class ExceptionDemo {\n    public static void main(String[] args) {\n        System.out.println("=== Bank Account Exception Demo ===");\n        \n        try {\n            // Test normal operations\n            BankAccount account = new BankAccount("12345", 1000.0);\n            System.out.println("Created account: " + account.getAccountNumber() + \n                             " with balance: $" + account.getBalance());\n            \n            account.deposit(500);\n            account.withdraw(200);\n            \n            // This should throw InsufficientFundsException\n            account.withdraw(2000);\n            \n        } catch (InsufficientFundsException e) {\n            System.err.println("Transaction failed: " + e.getMessage());\n            System.err.println("Requested: $" + e.getRequestedAmount() + \n                             ", Available: $" + e.getAvailableBalance());\n        } catch (InvalidAccountException e) {\n            System.err.println("Account error: " + e.getMessage());\n        }\n        \n        System.out.println("\\n=== Testing Invalid Operations ===");\n        \n        try {\n            // Test invalid account creation\n            BankAccount invalidAccount = new BankAccount("", -100);\n        } catch (InvalidAccountException e) {\n            System.err.println("Failed to create account: " + e.getMessage());\n        }\n        \n        try {\n            BankAccount account = new BankAccount("67890", 500.0);\n            account.closeAccount();\n            account.deposit(100); // Should fail - account closed\n        } catch (InvalidAccountException e) {\n            System.err.println("Operation failed: " + e.getMessage());\n        }\n        \n        System.out.println("\\n=== File Operations Demo ===");\n        \n        String filename = "test_file.txt";\n        String content = "Hello, Java Exception Handling!\\nThis is a test file.";\n        \n        try {\n            // Write to file\n            FileProcessor.writeToFile(filename, content);\n            \n            // Read from file\n            String readContent = FileProcessor.readFromFile(filename);\n            System.out.println("File content:\\n" + readContent);\n            \n            // Try to read non-existent file\n            FileProcessor.readFromFile("nonexistent.txt");\n            \n        } catch (IOException e) {\n            System.err.println("File operation failed: " + e.getMessage());\n        } finally {\n            // Clean up - delete test file\n            try {\n                Files.deleteIfExists(Paths.get(filename));\n                System.out.println("Cleaned up test file.");\n            } catch (IOException e) {\n                System.err.println("Could not delete test file: " + e.getMessage());\n            }\n        }\n        \n        System.out.println("\\nException handling demo completed.");\n    }\n}',
      hints: [
        'Custom exceptions should extend Exception or RuntimeException',
        'Use try-with-resources for automatic resource cleanup',
        'Catch specific exceptions before general ones',
        'finally block always executes, even if exception occurs',
        'throws keyword declares exceptions a method might throw'
      ],
      testCases: [
        {
          input: 'class InsufficientFundsException extends Exception',
          expected: 'custom exception',
          description: 'Should define custom exception class'
        },
        {
          input: 'try-with-resources',
          expected: 'present',
          description: 'Should use try-with-resources'
        }
      ]
    },
    {
      id: 5,
      title: 'Java Generics and Collections Framework',
      difficulty: 'Hard' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: false,
      description: 'Master Java generics and advanced collections framework usage',
      language: 'Java',
      instructions: [
        'Create generic classes and methods',
        'Use bounded type parameters',
        'Work with advanced collections (HashMap, TreeSet, etc.)',
        'Implement custom comparators',
        'Use wildcards in generic types'
      ],
      starterCode: '// Generic class\nclass Container<T> {\n    private T item;\n    \n    public Container(T item) {\n        // Your code here\n    }\n    \n    public T getItem() {\n        // Your code here\n        return null;\n    }\n    \n    public void setItem(T item) {\n        // Your code here\n    }\n}\n\n// Generic method\nclass Utility {\n    public static <T> void swap(T[] array, int i, int j) {\n        // Your code here\n    }\n    \n    public static <T extends Comparable<T>> T findMax(List<T> list) {\n        // Your code here\n        return null;\n    }\n}\n\n// Student class for collections demo\nclass Student {\n    private String name;\n    private int id;\n    private double gpa;\n    \n    public Student(String name, int id, double gpa) {\n        // Your code here\n    }\n    \n    // Add getters, setters, toString, equals, hashCode\n}\n\npublic class GenericsDemo {\n    public static void main(String[] args) {\n        // Test generic container\n        Container<String> stringContainer = new Container<>("Hello");\n        Container<Integer> intContainer = new Container<>(42);\n        \n        // Test collections with students\n        List<Student> students = new ArrayList<>();\n        // Add students and test sorting\n    }\n}',
      solution: 'import java.util.*;\nimport java.util.stream.Collectors;\n\n// Generic class with bounded type parameter\nclass Container<T> {\n    private T item;\n    private final Class<T> type;\n    \n    public Container(T item) {\n        this.item = item;\n        this.type = (Class<T>) item.getClass();\n    }\n    \n    public T getItem() {\n        return item;\n    }\n    \n    public void setItem(T item) {\n        if (type.isInstance(item)) {\n            this.item = item;\n        } else {\n            throw new IllegalArgumentException("Item must be of type " + type.getSimpleName());\n        }\n    }\n    \n    public Class<T> getType() {\n        return type;\n    }\n    \n    @Override\n    public String toString() {\n        return "Container{" + "item=" + item + ", type=" + type.getSimpleName() + "}";\n    }\n}\n\n// Generic utility class with various generic methods\nclass Utility {\n    // Generic method with no bounds\n    public static <T> void swap(T[] array, int i, int j) {\n        if (i >= 0 && i < array.length && j >= 0 && j < array.length) {\n            T temp = array[i];\n            array[i] = array[j];\n            array[j] = temp;\n        }\n    }\n    \n    // Generic method with bounded type parameter\n    public static <T extends Comparable<T>> T findMax(List<T> list) {\n        if (list == null || list.isEmpty()) {\n            return null;\n        }\n        \n        T max = list.get(0);\n        for (T item : list) {\n            if (item.compareTo(max) > 0) {\n                max = item;\n            }\n        }\n        return max;\n    }\n    \n    // Generic method with wildcard\n    public static double sumNumbers(List<? extends Number> numbers) {\n        double sum = 0.0;\n        for (Number num : numbers) {\n            sum += num.doubleValue();\n        }\n        return sum;\n    }\n    \n    // Generic method with multiple type parameters\n    public static <K, V> Map<V, K> reverseMap(Map<K, V> original) {\n        Map<V, K> reversed = new HashMap<>();\n        for (Map.Entry<K, V> entry : original.entrySet()) {\n            reversed.put(entry.getValue(), entry.getKey());\n        }\n        return reversed;\n    }\n}\n\n// Student class for collections demo\nclass Student implements Comparable<Student> {\n    private String name;\n    private int id;\n    private double gpa;\n    private String major;\n    \n    public Student(String name, int id, double gpa, String major) {\n        this.name = name;\n        this.id = id;\n        this.gpa = gpa;\n        this.major = major;\n    }\n    \n    // Getters and setters\n    public String getName() { return name; }\n    public void setName(String name) { this.name = name; }\n    public int getId() { return id; }\n    public void setId(int id) { this.id = id; }\n    public double getGpa() { return gpa; }\n    public void setGpa(double gpa) { this.gpa = gpa; }\n    public String getMajor() { return major; }\n    public void setMajor(String major) { this.major = major; }\n    \n    @Override\n    public int compareTo(Student other) {\n        return Integer.compare(this.id, other.id);\n    }\n    \n    @Override\n    public boolean equals(Object obj) {\n        if (this == obj) return true;\n        if (obj == null || getClass() != obj.getClass()) return false;\n        Student student = (Student) obj;\n        return id == student.id;\n    }\n    \n    @Override\n    public int hashCode() {\n        return Objects.hash(id);\n    }\n    \n    @Override\n    public String toString() {\n        return String.format("Student{id=%d, name=\'%s\', gpa=%.2f, major=\'%s\'}", \n                           id, name, gpa, major);\n    }\n}\n\n// Custom comparators\nclass StudentComparators {\n    public static final Comparator<Student> BY_NAME = \n        Comparator.comparing(Student::getName);\n    \n    public static final Comparator<Student> BY_GPA = \n        Comparator.comparing(Student::getGpa).reversed(); // Highest first\n    \n    public static final Comparator<Student> BY_MAJOR_THEN_GPA = \n        Comparator.comparing(Student::getMajor)\n                  .thenComparing(Student::getGpa, Comparator.reverseOrder());\n}\n\npublic class GenericsDemo {\n    public static void main(String[] args) {\n        System.out.println("=== Generic Container Demo ===");\n        \n        // Test generic container\n        Container<String> stringContainer = new Container<>("Hello Generics!");\n        Container<Integer> intContainer = new Container<>(42);\n        Container<Double> doubleContainer = new Container<>(3.14);\n        \n        System.out.println(stringContainer);\n        System.out.println(intContainer);\n        System.out.println(doubleContainer);\n        \n        System.out.println("\\n=== Generic Methods Demo ===");\n        \n        // Test swap method\n        String[] words = {"apple", "banana", "cherry", "date"};\n        System.out.println("Before swap: " + Arrays.toString(words));\n        Utility.swap(words, 1, 2);\n        System.out.println("After swap: " + Arrays.toString(words));\n        \n        // Test findMax method\n        List<Integer> numbers = Arrays.asList(5, 2, 8, 1, 9, 3);\n        System.out.println("Numbers: " + numbers);\n        System.out.println("Max number: " + Utility.findMax(numbers));\n        \n        List<String> fruits = Arrays.asList("apple", "banana", "cherry");\n        System.out.println("Fruits: " + fruits);\n        System.out.println("Max fruit (alphabetically): " + Utility.findMax(fruits));\n        \n        // Test wildcard method\n        List<Integer> integers = Arrays.asList(1, 2, 3, 4, 5);\n        List<Double> doubles = Arrays.asList(1.1, 2.2, 3.3);\n        System.out.println("Sum of integers: " + Utility.sumNumbers(integers));\n        System.out.println("Sum of doubles: " + Utility.sumNumbers(doubles));\n        \n        System.out.println("\\n=== Collections Framework Demo ===");\n        \n        // Create students\n        List<Student> students = Arrays.asList(\n            new Student("Alice Johnson", 101, 3.8, "Computer Science"),\n            new Student("Bob Smith", 102, 3.2, "Mathematics"),\n            new Student("Carol Davis", 103, 3.9, "Computer Science"),\n            new Student("David Wilson", 104, 3.5, "Physics"),\n            new Student("Eve Brown", 105, 3.7, "Mathematics")\n        );\n        \n        System.out.println("Original students:");\n        students.forEach(System.out::println);\n        \n        // Sort by different criteria\n        System.out.println("\\nSorted by ID (natural ordering):");\n        students.stream().sorted().forEach(System.out::println);\n        \n        System.out.println("\\nSorted by name:");\n        students.stream().sorted(StudentComparators.BY_NAME).forEach(System.out::println);\n        \n        System.out.println("\\nSorted by GPA (highest first):");\n        students.stream().sorted(StudentComparators.BY_GPA).forEach(System.out::println);\n        \n        System.out.println("\\nSorted by major, then by GPA:");\n        students.stream().sorted(StudentComparators.BY_MAJOR_THEN_GPA).forEach(System.out::println);\n        \n        // Using different collection types\n        System.out.println("\\n=== Different Collection Types ===");\n        \n        // HashMap for quick lookups\n        Map<Integer, Student> studentMap = students.stream()\n            .collect(Collectors.toMap(Student::getId, s -> s));\n        System.out.println("Student with ID 103: " + studentMap.get(103));\n        \n        // TreeSet for sorted unique elements\n        Set<String> majors = students.stream()\n            .map(Student::getMajor)\n            .collect(Collectors.toCollection(TreeSet::new));\n        System.out.println("Unique majors (sorted): " + majors);\n        \n        // Group students by major\n        Map<String, List<Student>> studentsByMajor = students.stream()\n            .collect(Collectors.groupingBy(Student::getMajor));\n        System.out.println("\\nStudents grouped by major:");\n        studentsByMajor.forEach((major, studentList) -> {\n            System.out.println(major + ": " + studentList.size() + " students");\n            studentList.forEach(s -> System.out.println("  " + s));\n        });\n        \n        // Test map reversal\n        Map<String, Integer> nameToId = new HashMap<>();\n        nameToId.put("Alice", 101);\n        nameToId.put("Bob", 102);\n        nameToId.put("Carol", 103);\n        \n        Map<Integer, String> idToName = Utility.reverseMap(nameToId);\n        System.out.println("\\nOriginal map: " + nameToId);\n        System.out.println("Reversed map: " + idToName);\n    }\n}',
      hints: [
        'Use <T> to declare generic type parameters',
        'Bounded types use extends keyword (T extends Comparable<T>)',
        'Wildcards (?) allow flexibility in generic types',
        'Collections.sort() works with Comparable or Comparator',
        'Stream API provides powerful collection processing'
      ],
      testCases: [
        {
          input: 'class Container<T>',
          expected: 'generic class',
          description: 'Should define generic class'
        },
        {
          input: 'Comparator.comparing',
          expected: 'present',
          description: 'Should use method references with comparators'
        }
      ]
    }
  ],
  react: [
    {
      id: 1,
      title: 'React Component Basics',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Create your first React functional component with JSX',
      language: 'JavaScript',
      instructions: [
        'Create a functional component named "Welcome"',
        'Accept a "name" prop and display a welcome message',
        'Use JSX to return proper HTML structure',
        'Export the component as default'
      ],
      starterCode: '// Create your Welcome component here\nfunction Welcome(props) {\n    return (\n        // Your JSX here\n    );\n}\n\nexport default Welcome;\n\n// Usage example:\n// <Welcome name="John" />',
      solution: 'function Welcome(props) {\n    return (\n        <div>\n            <h1>Welcome, {props.name}!</h1>\n            <p>We\'re glad to have you here.</p>\n        </div>\n    );\n}\n\nexport default Welcome;\n\n// Alternative with destructuring:\n// function Welcome({ name }) {\n//     return (\n//         <div>\n//             <h1>Welcome, {name}!</h1>\n//             <p>We\'re glad to have you here.</p>\n//         </div>\n//     );\n// }',
      hints: [
        'JSX looks like HTML but is actually JavaScript',
        'Use curly braces {} to embed JavaScript expressions',
        'Props are passed as the first parameter to functional components',
        'Remember to export your component'
      ],
      testCases: [
        {
          input: 'function Welcome',
          expected: 'component definition',
          description: 'Should define Welcome component'
        },
        {
          input: 'props.name',
          expected: 'prop usage',
          description: 'Should use name prop'
        }
      ]
    },
    {
      id: 2,
      title: 'React State and Events',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Learn React useState hook and event handling',
      language: 'JavaScript',
      instructions: [
        'Import useState from React',
        'Create a Counter component with count state starting at 0',
        'Add buttons to increment and decrement the count',
        'Display the current count value',
        'Handle click events properly'
      ],
      starterCode: 'import React, { useState } from \'react\';\n\nfunction Counter() {\n    // Initialize state here\n    const [count, setCount] = useState(0);\n    \n    // Event handlers\n    const increment = () => {\n        // Your code here\n    };\n    \n    const decrement = () => {\n        // Your code here\n    };\n    \n    return (\n        <div>\n            <h2>Counter: {count}</h2>\n            {/* Add buttons here */}\n        </div>\n    );\n}\n\nexport default Counter;',
      solution: 'import React, { useState } from \'react\';\n\nfunction Counter() {\n    const [count, setCount] = useState(0);\n    \n    const increment = () => {\n        setCount(count + 1);\n    };\n    \n    const decrement = () => {\n        setCount(count - 1);\n    };\n    \n    const reset = () => {\n        setCount(0);\n    };\n    \n    return (\n        <div style={{ textAlign: \'center\', padding: \'20px\' }}>\n            <h2>Counter: {count}</h2>\n            <button onClick={increment}>+</button>\n            <button onClick={decrement}>-</button>\n            <button onClick={reset}>Reset</button>\n        </div>\n    );\n}\n\nexport default Counter;',
      hints: [
        'useState returns an array: [value, setter]',
        'State setter functions trigger re-renders',
        'Event handlers are passed as props (onClick, onChange, etc.)',
        'Use arrow functions or bind to preserve \'this\' context'
      ],
      testCases: [
        {
          input: 'useState(0)',
          expected: 'state initialization',
          description: 'Should initialize count state'
        },
        {
          input: 'onClick=',
          expected: 'event handler',
          description: 'Should handle click events'
        }
      ]
    },
    {
      id: 3,
      title: 'React Props and Lists',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Pass props to components and render lists with keys',
      language: 'JavaScript',
      instructions: [
        'Create an Item component that accepts "name" prop',
        'Render a list of items using Array.map',
        'Provide a unique key for each item'
      ],
      starterCode: 'function Item({ name }) {\n  return <li>{name}</li>;\n}\n\nexport default function ItemList() {\n  const items = ["Apple", "Banana", "Cherry"];\n  return (\n    <ul>\n      {/* Render items here */}\n    </ul>\n  );\n}',
      solution: 'function Item({ name }) {\n  return <li>{name}</li>;\n}\n\nexport default function ItemList() {\n  const items = ["Apple", "Banana", "Cherry"];\n  return (\n    <ul>\n      {items.map((item) => (\n        <Item key={item} name={item} />\n      ))}\n    </ul>\n  );\n}',
      hints: [
        'Use Array.map to render collections',
        'Keys help React identify list items'
      ],
      testCases: [
        { input: 'key=', expected: 'present', description: 'Should provide keys for list' },
        { input: 'Item({ name })', expected: 'component', description: 'Should define Item component' }
      ]
    },
    {
      id: 4,
      title: 'React useEffect Basics',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Run side effects and clean up with useEffect',
      language: 'JavaScript',
      instructions: [
        'Use useEffect to update document.title with count',
        'Add a cleanup for an interval that increments count'
      ],
      starterCode: 'import { useEffect, useState } from "react";\n\nexport default function EffectDemo() {\n  const [count, setCount] = useState(0);\n\n  // Add useEffect here\n\n  return (\n    <div>\n      <p>Count: {count}</p>\n    </div>\n  );\n}',
      solution: 'import { useEffect, useState } from "react";\n\nexport default function EffectDemo() {\n  const [count, setCount] = useState(0);\n\n  useEffect(() => {\n    document.title = `Count: ${count}`;\n    const id = setInterval(() => setCount((c) => c + 1), 1000);\n    return () => clearInterval(id);\n  }, [count]);\n\n  return (\n    <div>\n      <p>Count: {count}</p>\n    </div>\n  );\n}',
      hints: [
        'Return a function from useEffect for cleanup',
        'Include dependencies in the array'
      ],
      testCases: [
        { input: 'useEffect(', expected: 'present', description: 'Should use useEffect' },
        { input: 'return () =>', expected: 'cleanup', description: 'Should clean up interval' }
      ]
    },
    {
      id: 5,
      title: 'React Controlled Inputs',
      difficulty: 'Medium' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Build a simple form with controlled inputs',
      language: 'JavaScript',
      instructions: [
        'Create state for name and email',
        'Bind input values to state and update onChange',
        'Prevent default submit and display values'
      ],
      starterCode: 'import { useState } from "react";\n\nexport default function SimpleForm() {\n  // const [name, setName] = useState("");\n  // const [email, setEmail] = useState("");\n\n  const handleSubmit = (e) => {\n    // Your code here\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input placeholder="Name" /* value and onChange */ />\n      <input placeholder="Email" /* value and onChange */ />\n      <button type="submit">Submit</button>\n    </form>\n  );\n}',
      solution: 'import { useState } from "react";\n\nexport default function SimpleForm() {\n  const [name, setName] = useState("");\n  const [email, setEmail] = useState("");\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    alert(`Name: ${name} / Email: ${email}`);\n  };\n\n  return (\n    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 8 }}>\n      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />\n      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />\n      <button type="submit">Submit</button>\n    </form>\n  );\n}',
      hints: [
        'Controlled inputs mirror state',
        'Always call e.preventDefault() in form submit handler'
      ],
      testCases: [
        { input: 'useState("")', expected: 'state', description: 'Should have state for inputs' },
        { input: 'onChange=', expected: 'handler', description: 'Should update state on change' }
      ]
    },
    {
      id: 6,
      title: 'React Conditional Rendering',
      difficulty: 'Easy' as const,
      stars: 0,
      isCompleted: false,
      isUnlocked: true,
      description: 'Show or hide UI based on state',
      language: 'JavaScript',
      instructions: [
        'Create a toggle to show/hide details',
        'Render a message when details are hidden'
      ],
      starterCode: 'import { useState } from "react";\n\nexport default function ToggleDetails() {\n  const [open, setOpen] = useState(false);\n  return (\n    <div>\n      <button onClick={() => setOpen(!open)}>Toggle</button>\n      {/* Conditionally render details here */}\n    </div>\n  );\n}',
      solution: 'import { useState } from "react";\n\nexport default function ToggleDetails() {\n  const [open, setOpen] = useState(false);\n  return (\n    <div>\n      <button onClick={() => setOpen((v) => !v)}>{open ? "Hide" : "Show"} Details</button>\n      {open ? (\n        <div>\n          <h3>Details</h3>\n          <p>Here are some additional details.</p>\n        </div>\n      ) : (\n        <p>No details to show.</p>\n      )}\n    </div>\n  );\n}',
      hints: [
        'Use a ternary to choose between components',
        'You can also use && to render conditionally'
      ],
      testCases: [
        { input: '? :', expected: 'ternary', description: 'Should use conditional rendering' },
        { input: 'setOpen(', expected: 'state update', description: 'Should toggle state' }
      ]
    }
  ]
};