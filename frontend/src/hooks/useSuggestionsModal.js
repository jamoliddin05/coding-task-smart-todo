import { useState, useEffect } from 'react';

export const useSuggestionsModal = (suggestions, onSave) => {
    const [selected, setSelected] = useState([]);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        setSelected(suggestions.map((_, index) => index));
    }, [suggestions]);

    const toggleSelection = (index) => {
        setSelected(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };

    const handleSave = async () => {
        if (selected.length === 0) return;
        setIsSaving(true);
        const selectedTasks = selected.map(index => suggestions[index]);
        await onSave(selectedTasks);
    };

    return { selected, toggleSelection, isSaving, handleSave };
};
 