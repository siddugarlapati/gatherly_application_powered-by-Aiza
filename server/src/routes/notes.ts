import express from 'express';

const router = express.Router();

// In-memory storage (replace with database in production)
const notes: any[] = [];

// Get all notes
router.get('/', async (req, res) => {
  try {
    res.json(notes);
  } catch (error) {
    console.error('Fetch notes error:', error);
    res.status(500).json({ error: 'Failed to fetch notes' });
  }
});

// Create or update note
router.post('/', async (req, res) => {
  try {
    const note = req.body;
    const existingIndex = notes.findIndex(n => n.id === note.id);
    
    if (existingIndex >= 0) {
      notes[existingIndex] = note;
    } else {
      notes.push(note);
    }
    
    res.json({ success: true, note });
  } catch (error) {
    console.error('Save note error:', error);
    res.status(500).json({ error: 'Failed to save note' });
  }
});

// Generate AI note
router.post('/generate', async (req, res) => {
  try {
    const { documentIds, type } = req.body;
    
    // Call Hugging Face API for content generation
    const response = await fetch('https://api-inference.huggingface.co/models/mistralai/Mixtral-8x7B-Instruct-v0.1', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: `Generate a ${type} for the uploaded documents. Provide detailed and insightful content.`,
        parameters: {
          max_new_tokens: 1000,
          temperature: 0.7,
        }
      })
    });

    const data = await response.json();
    const content = data[0]?.generated_text || `AI-generated ${type} content will appear here.`;
    
    res.json({ content });
  } catch (error) {
    console.error('Generate note error:', error);
    res.status(500).json({ error: 'Failed to generate note' });
  }
});

// Delete note
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const index = notes.findIndex(n => n.id === id);
    
    if (index >= 0) {
      notes.splice(index, 1);
    }
    
    res.json({ success: true });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({ error: 'Failed to delete note' });
  }
});

export default router;
