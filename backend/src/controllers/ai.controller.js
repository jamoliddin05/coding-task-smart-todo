export class AiController {
    /**
     * @param {import('../services/ai.service.js').AiService} aiService
     */
    constructor(aiService) {
        this.aiService = aiService;
    }

    suggest = async (req, res) => {
        try {
            if (!req.body.taskDescription) return res.status(400).json({ message: 'Task description is required' });
            res.json({ suggestions: await this.aiService.generateTaskSuggestions(req.body.taskDescription) });
        } catch (error) {
            console.error('AI Suggest Error:', error);
            res.status(500).json({ message: 'Failed to generate suggestions. Please try again later.' });
        }
    }
}
 