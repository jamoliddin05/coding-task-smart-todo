import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';

export const useDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [todos, setTodos] = useState([]);
    const [newTask, setNewTask] = useState('');
    const [loading, setLoading] = useState(true);
    const [aiLoading, setAiLoading] = useState(false);
    const [suggestions, setSuggestions] = useState([]);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        if (!user) return;
        fetchTodos();
    }, [user]);

    const fetchTodos = async () => {
        try {
            const res = await api.get('/todos');
            setTodos(res.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTodo = async (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        try {
            const res = await api.post('/todos', { title: newTask });
            setTodos([res.data, ...todos]);
            setNewTask('');
        } catch (e) {
            console.error(e);
        }
    };

    const toggleTodo = async (id, currentStatus) => {
        try {
            const res = await api.patch(`/todos/${id}`, { completed: !currentStatus });
            setTodos(todos.map(t => t._id === id ? res.data : t));
        } catch (e) {
            console.error(e);
        }
    };

    const deleteTodo = async (id) => {
        try {
            await api.delete(`/todos/${id}`);
            setTodos(todos.filter(t => t._id !== id));
        } catch (e) {
            console.error(e);
        }
    };

    const getAiSuggestions = async () => {
        if (!newTask.trim()) {
            alert("Please enter a task description first before asking for suggestions");
            return;
        }
        setAiLoading(true);
        try {
            const res = await api.post('/ai/suggest', { taskDescription: newTask });
            setSuggestions(res.data.suggestions || []);
            if (res.data.suggestions?.length > 0) {
                setShowModal(true);
            }
        } catch (e) {
            console.error(e);
            alert("Failed to get suggestions");
        } finally {
            setAiLoading(false);
        }
    };

    const handleBatchSave = async (selectedSuggestions) => {
        try {
            const res = await api.post('/todos', selectedSuggestions);
            setTodos([...res.data.reverse(), ...todos]);
            setNewTask('');
            setShowModal(false);
        } catch (e) {
            console.error(e);
            alert("Failed to save suggestions");
        }
    };

    return {
        user,
        logout,
        todos,
        newTask,
        setNewTask,
        loading,
        aiLoading,
        suggestions,
        showModal,
        setShowModal,
        handleAddTodo,
        toggleTodo,
        deleteTodo,
        getAiSuggestions,
        handleBatchSave
    };
};
 