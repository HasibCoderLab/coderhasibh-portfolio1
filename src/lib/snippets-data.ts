export interface Snippet {
  id: string;
  title: string;
  slug: string;
  description: string;
  code: string;
  language: "javascript" | "typescript" | "react" | "nextjs" | "nodejs" | "express" | "mongodb" | "problemsolving";
  category:
    | "JavaScript"
    | "TypeScript"
    | "React"
    | "Next.js"
    | "Node.js"
    | "Express"
    | "MongoDB"
    | "Problem Solving";
  explanation: string;
  tags: string[];
  githubSource?: string;
  likes?: number;
  views?: number;
  shikiLanguage?:
    | "javascript"
    | "typescript"
    | "tsx"
    | "jsx"
    | "json"
    | "html"
    | "css"
    | "bash";
}

export const snippets: Snippet[] = [
  {
    id: "1",
    title: "Async/Await Pattern",
    slug: "async-await-pattern",
    description: "Modern async/await error handling pattern",
    code: "async function fetchUser(id: string) {\n  try {\n    const response = await fetch(`/api/users/${id}`);\n    if (!response.ok) {\n      throw new Error(`HTTP ${response.status}`);\n    }\n    const user = await response.json();\n    return user;\n  } catch (error) {\n    console.error(\"Failed to fetch user:\", error);\n    throw error;\n  }\n}",
    language: "javascript",
    category: "JavaScript",
    explanation:
      "A robust async/await pattern with try/catch error handling for API calls. Uses modern JavaScript features for clean, readable asynchronous code.",
    tags: ["async", "await", "error-handling", "fetch"],
    githubSource: "https://github.com/HasibCoderLab/examples",
    shikiLanguage: "javascript",
  },
  {
    id: "2",
    title: "TypeScript Generic Utility",
    slug: "typescript-generic-utility",
    description: "Generic type utilities for reusable components",
    code: "type Resolver<T> = {\n  data: T;\n  loading: boolean;\n  error: Error | null;\n};\n\nfunction createResolver<T>(initialData: T): Resolver<T> {\n  return {\n    data: initialData,\n    loading: false,\n    error: null,\n  };\n}",
    language: "typescript",
    category: "TypeScript",
    explanation:
      "A TypeScript generic utility for creating consistent data resolvers in React applications. Provides a typed structure for loading, data, and error state.",
    tags: ["generics", "typescript", "utilities", "react"],
    githubSource: "https://github.com/HasibCoderLab/examples",
    shikiLanguage: "typescript",
  },
  {
    id: "3",
    title: "React useEffect Cleanup",
    slug: "react-useeffect-cleanup",
    description: "Proper cleanup function in useEffect",
    code: "useEffect(() => {\n  const subscription = someApi.subscribe(handleData);\n\n  return () => {\n    subscription.unsubscribe();\n  };\n}, []);",
    language: "javascript",
    category: "React",
    explanation:
      "Proper cleanup pattern in React's useEffect hook. Ensures subscriptions and event listeners are removed to prevent memory leaks and stale closures.",
    tags: ["react", "useeffect", "cleanup", "memory-leaks"],
    githubSource: "https://github.com/HasibCoderLab/examples",
    shikiLanguage: "tsx",
  },
  {
    id: "4",
    title: "Next.js Server Route Handler",
    slug: "nextjs-server-route",
    description: "Next.js app router server route handler",
    code: "export async function GET(request: Request) {\n  const { searchParams } = new URL(request.url);\n  const query = searchParams.get(\"q\");\n\n  const result = await fetchData(query!);\n\n  return new Response(JSON.stringify(result), {\n    status: 200,\n    headers: {\n      \"Content-Type\": \"application/json\",\n    },\n  });\n}",
    language: "nextjs",
    category: "Next.js",
    explanation:
      "Next.js App Router server route handler using the new file-based routing. Demonstrates proper request handling and JSON response formatting.",
    tags: ["nextjs", "app-router", "server", "api"],
    githubSource: "https://github.com/HasibCoderLab/examples",
    shikiLanguage: "tsx",
  },
  {
    id: "5",
    title: "Express Error Middleware",
    slug: "express-error-middleware",
    description: "Centralized error handling middleware for Express",
    code: "app.use((err: Error, req: Request, res: Response, next: NextFunction) => {\n  console.error(err.stack);\n  res.status(500).json({\n    error: \"Internal Server Error\",\n    message: err.message,\n  });\n});",
    language: "express",
    category: "Express",
    explanation:
      "Express.js error handling middleware that centralizes error processing. Provides consistent error responses and logs stack traces for debugging.",
    tags: ["express", "error-handling", "middleware", "nodejs"],
    githubSource: "https://github.com/HasibCoderLab/examples",
    shikiLanguage: "javascript",
  },
  {
    id: "6",
    title: "MongoDB Aggregation",
    slug: "mongodb-aggregation",
    description: "MongoDB aggregation pipeline for analytics",
    code: "const results = await Collection.aggregate([\n  { $match: { status: \"active\" } },\n  { $group: {\n    _id: \"$userId\",\n    count: { $sum: 1 },\n    lastActivity: { $max: \"$timestamp\" }\n  }},\n  { $sort: { count: -1 } }\n]);",
    language: "mongodb",
    category: "MongoDB",
    explanation:
      "MongoDB aggregation pipeline for computing user analytics. Demonstrates filtering, grouping, and sorting in a single pipeline for efficient data processing.",
    tags: ["mongodb", "aggregation", "database", "analytics"],
    githubSource: "https://github.com/HasibCoderLab/examples",
    shikiLanguage: "javascript",
  },
  {
    id: "7",
    title: "Two Sum Algorithm",
    slug: "two-sum-algorithm",
    description: "Optimal Two Sum solution",
    code: "function twoSum(nums: number[], target: number): number[] {\n  const numMap = new Map<number, number>();\n\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n\n    if (numMap.has(complement)) {\n      return [numMap.get(complement), i];\n    }\n\n    numMap.set(nums[i], i);\n  }\n\n  return [];\n}",
    language: "javascript",
    category: "Problem Solving",
    explanation:
      "Optimal O(n) solution to the classic Two Sum problem using a hash map. Single pass through the array, storing complements for constant-time lookup.",
    tags: ["algorithms", "two-sum", "javascript", "problem-solving"],
    githubSource: "https://github.com/HasibCoderLab/examples",
    shikiLanguage: "javascript",
  },
];

export function getSnippetBySlug(slug: string): Snippet | null {
  const normalized = decodeURIComponent(String(slug ?? "")).trim();
  if (!normalized) return null;
  return snippets.find((s) => s.slug === normalized) ?? null;
}

export function getAllSnippetSlugs(): string[] {
  return snippets.map((s) => s.slug);
}

export function getAllCategories(): string[] {
  return ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express", "MongoDB", "Problem Solving"];
}

export function getSnippetsByCategory(category: string): Snippet[] {
  if (category === "All") return snippets;
  return snippets.filter((s) => s.category === category);
}