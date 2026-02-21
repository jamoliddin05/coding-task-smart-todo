export class AiService {
    /**
     * @param {import('openai').default} openaiClient
     */
    constructor(openaiClient) {
        this.openai = openaiClient;
    }

    async generateTaskSuggestions(taskDescription) {
        if (!this.openai) {
            return this.getMockSuggestions(taskDescription);
        }

        const replyData = await this.callOpenAi(taskDescription);
        const tasksArray = this.parseReply(replyData);

        return tasksArray.slice(0, 7).map(title => ({ title, completed: false }));
    }

    async callOpenAi(taskDescription) {
        const completion = await this.openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: "You are an AI assistant that breaks down a complex task into 5-7 actionable, short subtasks. Return ONLY a valid JSON array of strings. Do not include markdown formatting." },
                { role: "user", content: `Task: ${taskDescription}` }
            ],
            temperature: 0.7,
        });
        return completion.choices[0].message.content.trim();
    }

    parseReply(replyData) {
        try {
            return JSON.parse(replyData);
        } catch (e) {
            return replyData.split('\n')
                .filter(line => line.trim().length > 0)
                .map(line => line.replace(/^[\d\-\*]*\.?\s*/, '').trim());
        }
    }

    getMockSuggestions(taskDescription) {
        return [
            { title: `Analyze requirement: ${taskDescription}`, completed: false },
            { title: 'Create initial design doc', completed: false },
            { title: 'Implement foundation', completed: false },
            { title: 'Review changes', completed: false },
            { title: 'Deploy to production', completed: false }
        ];
    }
}
 