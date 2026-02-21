import { useState } from 'react';

export const useTodoItem = (onDelete) => {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        setIsDeleting(true);
        await onDelete();
    };

    return { isDeleting, handleDelete };
};
 