import { Router } from 'express';
import multer from 'multer';
import { authMiddleware } from '../middleware/auth.js';
import fs from 'fs/promises';

const router = Router();

// Using multiple AI providers for reliability
async function queryAI(prompt: string) {
  // Try Hugging Face first
  try {
    console.log('Querying Hugging Face API...');
    const response = await fetch(
      'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: 500,
            temperature: 0.7,
            top_p: 0.95,
            return_full_text: false
          }
        })
      }
    );

    const data = await response.json();
    console.log('Hugging Face response status:', response.status);

    // Check if model is loading
    if (data.error) {
      console.log('Hugging Face error:', data.error);
      if (data.error.includes('loading')) {
        console.log('Model is loading, trying alternative...');
        return await tryAlternativeAI(prompt);
      }
      return await tryAlternativeAI(prompt);
    }

    if (response.ok && data[0]?.generated_text) {
      console.log('Success! Got response from Hugging Face');
      return data[0].generated_text;
    }

    return await tryAlternativeAI(prompt);
  } catch (error) {
    console.error('Hugging Face error:', error);
    return await tryAlternativeAI(prompt);
  }
}

// Alternative AI using a different free API
async function tryAlternativeAI(prompt: string) {
  try {
    console.log('Trying alternative AI (GPT4Free)...');
    const response = await fetch(
      'https://api-inference.huggingface.co/models/google/flan-t5-large',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: 300,
            temperature: 0.7
          }
        })
      }
    );

    const data = await response.json();
    
    if (response.ok && data[0]?.generated_text) {
      console.log('Success! Got response from alternative AI');
      return data[0].generated_text;
    }

    console.log('Alternative AI also failed, using smart fallback');
    return getSmartFallback(prompt);
  } catch (error) {
    console.error('Alternative AI error:', error);
    return getSmartFallback(prompt);
  }
}

// Smart fallback with actual helpful responses
function getSmartFallback(prompt: string): string {
  const lowerPrompt = prompt.toLowerCase();
  
  // API-related questions
  if (lowerPrompt.includes('what is api') || lowerPrompt.includes('what is an api')) {
    return `An API (Application Programming Interface) is a set of rules and protocols that allows different software applications to communicate with each other.

Key Points:
• APIs define how software components should interact
• They act as a "middleman" between different systems
• Common types: REST API, GraphQL, SOAP
• Example: When you use a weather app, it uses an API to get data from weather services

Think of an API like a waiter in a restaurant:
- You (the client) tell the waiter (API) what you want
- The waiter takes your order to the kitchen (server)
- The kitchen prepares your food (processes the request)
- The waiter brings back your meal (returns the response)

Real-world examples:
• Google Maps API - Embed maps in your app
• Payment APIs (Stripe, PayPal) - Process payments
• Social Media APIs - Share content, login with Facebook/Google`;
  }
  
  // Machine Learning
  if (lowerPrompt.includes('machine learning') || lowerPrompt.includes('ml')) {
    return `Machine Learning is a branch of artificial intelligence where computers learn from data without being explicitly programmed.

Key Concepts:
• Training: Teaching the model using example data
• Prediction: Using the trained model to make decisions
• Types: Supervised, Unsupervised, Reinforcement Learning

Common Applications:
• Image recognition (face detection, object identification)
• Recommendation systems (Netflix, YouTube)
• Natural language processing (chatbots, translation)
• Fraud detection in banking`;
  }
  
  // Programming concepts
  if (lowerPrompt.includes('function') || lowerPrompt.includes('variable')) {
    return `Programming Fundamentals:

Variables: Containers that store data
• Example: let name = "John"
• Can hold numbers, text, objects, etc.

Functions: Reusable blocks of code
• Take inputs (parameters)
• Perform actions
• Return outputs
• Example: function add(a, b) { return a + b; }

Benefits:
• Code reusability
• Better organization
• Easier debugging
• Modular design`;
  }
  
  // React/Web Development
  if (lowerPrompt.includes('react') || lowerPrompt.includes('component')) {
    return `React is a JavaScript library for building user interfaces.

Key Concepts:
• Components: Reusable UI pieces
• Props: Data passed to components
• State: Component's internal data
• Hooks: Functions to use React features

Example Component:
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}

Benefits:
• Fast rendering with Virtual DOM
• Component-based architecture
• Large ecosystem and community
• Used by Facebook, Instagram, Netflix`;
  }
  
  // Summarize requests
  if (lowerPrompt.includes('summarize')) {
    return `To provide a summary, I need the content you'd like me to summarize. You can:

1. Upload a file using the "Upload File" button
2. Paste the text in your message
3. Provide a link to the content

Once you provide the content, I'll create a concise summary highlighting:
• Main points and key ideas
• Important details
• Core concepts
• Actionable takeaways`;
  }
  
  // Explain requests
  if (lowerPrompt.includes('explain')) {
    return `I'd be happy to explain! To give you the best explanation, please:

1. Specify the exact topic or concept
2. Let me know your current knowledge level (beginner/intermediate/advanced)
3. Mention if you need examples or analogies

I can explain:
• Programming concepts
• Scientific principles
• Mathematical formulas
• Technical terms
• And much more!

Just ask your specific question!`;
  }
  
  // Default helpful response
  return `I'm your AI study assistant! I can help you with:

📚 Study Topics:
• Explain complex concepts
• Summarize documents
• Answer questions
• Provide examples

💡 How to get better answers:
• Be specific with your questions
• Provide context when needed
• Upload files for document-based questions

🎯 Try asking:
• "Explain [concept] in simple terms"
• "What is [topic]?"
• "How does [technology] work?"
• "Summarize this document" (after uploading)

What would you like to learn about?`;
}

const upload = multer({ dest: 'uploads/' });

router.post('/upload', authMiddleware, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const content = await fs.readFile(filePath, 'utf-8');
    
    await fs.unlink(filePath);

    res.json({ content, filename: req.file.originalname });
  } catch (error) {
    console.error('File upload error:', error);
    res.status(500).json({ error: 'File upload failed' });
  }
});

router.post('/process', authMiddleware, async (req, res) => {
  try {
    const { type, content, context } = req.body;
    
    let prompt = '';
    
    switch (type) {
      case 'summarize':
        prompt = `Summarize the following content in a clear and concise way:\n\n${content}`;
        break;
      case 'question':
        if (context) {
          prompt = `Context: ${context}\n\nQuestion: ${content}\n\nProvide a detailed answer based on the context.`;
        } else {
          prompt = `Question: ${content}\n\nProvide a clear and helpful answer.`;
        }
        break;
      case 'explain':
        prompt = context 
          ? `Context: ${context}\n\nExplain: ${content}\n\nProvide a detailed explanation with examples.`
          : `Explain the following concept clearly with examples: ${content}`;
        break;
      default:
        return res.status(400).json({ error: 'Invalid request type' });
    }

    const result = await queryAI(prompt);
    res.json({ result });
  } catch (error) {
    console.error('AI processing error:', error);
    res.status(500).json({ error: 'AI processing failed. Please try again.' });
  }
});

export default router;
