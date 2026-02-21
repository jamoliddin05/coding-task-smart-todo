import { Navigate } from 'react-router-dom';
import { useDashboard } from '../hooks/useDashboard';
import SuggestionsModal from '../components/SuggestionsModal';
import TodoItem from '../components/TodoItem';

const Dashboard = () => {
    const {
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
    } = useDashboard();

    if (!user) return <Navigate to="/login" replace />;

    return (
        <div className="min-h-screen bg-brand-dark pb-12">
            <nav className="border-b border-white/10 bg-slate-900/50 backdrop-blur-lg sticky top-0 z-10">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
                                <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 11.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <h1 className="text-xl font-bold text-white tracking-tight">Smart Todo</h1>
                    </div>
                    <button
                        onClick={logout}
                        className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
                    >
                        Sign out
                    </button>
                </div>
            </nav>
            <main className="max-w-4xl mx-auto mt-10 px-4 sm:px-6 lg:px-8">
                <form onSubmit={handleAddTodo} className="relative group">
                    <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 opacity-25 blur transition duration-500 group-focus-within:opacity-50"></div>
                    <div className="relative flex items-center bg-slate-800 rounded-xl border border-white/10 shadow-2xl p-2 gap-2">
                        <input
                            type="text"
                            value={newTask}
                            onChange={(e) => setNewTask(e.target.value)}
                            placeholder="What needs to be done? e.g. 'Plan a trip to Paris'"
                            className="flex-1 bg-transparent border-0 py-3 px-4 text-white placeholder-slate-400 focus:ring-0 text-base"
                        />
                        <button
                            type="button"
                            onClick={getAiSuggestions}
                            disabled={aiLoading}
                            className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-purple-300 font-medium rounded-lg transition-colors border border-purple-500/30 whitespace-nowrap disabled:opacity-50"
                        >
                            {aiLoading ? (
                                <span className="w-5 h-5 border-2 border-purple-400 border-t-transparent rounded-full animate-spin"></span>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                    <path fillRule="evenodd" d="M10.5 3.75a6 6 0 00-5.98 6.496A5.25 5.25 0 006.75 20.25H18a2.25 2.25 0 002.25-2.25V17.5a2.25 2.25 0 00-2.25-2.25h-5.32A5.25 5.25 0 0010.5 3.75z" clipRule="evenodd" />
                                </svg>
                            )}
                            <span className="hidden sm:inline">Suggest Breakdown</span>
                        </button>
                        <button
                            type="submit"
                            className="p-3 bg-indigo-500 hover:bg-indigo-400 text-white rounded-lg transition-colors shadow-lg shadow-indigo-500/25"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                        </button>
                    </div>
                </form>
                <div className="mt-12">
                    {loading ? (
                        <div className="flex justify-center p-8">
                            <span className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></span>
                        </div>
                    ) : todos.length === 0 ? (
                        <div className="text-center py-20 bg-slate-800/20 rounded-2xl border border-dashed border-white/10">
                            <div className="w-16 h-16 mx-auto mb-4 text-slate-600">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 13.5V10.5a6 6 0 0112 0v3m-3 4.5h.008a.375.375 0 00.367-.42c-.08-.857-.45-1.636-1.04-2.261-.59-.624-1.39-1.043-2.247-1.127a.375.375 0 00-.367.42c.08.857.45 1.636 1.04 2.261s1.39 1.043 2.247 1.127h.008v.008z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium text-white">No tasks yet</h3>
                            <p className="text-slate-400 mt-1">Add a task above or ask AI to break down a project for you.</p>
                        </div>
                    ) : (
                        <ul className="space-y-4">
                            {todos.map(todo => (
                                <TodoItem
                                    key={todo._id}
                                    todo={todo}
                                    onToggle={() => toggleTodo(todo._id, todo.completed)}
                                    onDelete={() => deleteTodo(todo._id)}
                                />
                            ))}
                        </ul>
                    )}
                </div>
            </main>
            {showModal && (
                <SuggestionsModal
                    suggestions={suggestions}
                    onClose={() => setShowModal(false)}
                    onSave={handleBatchSave}
                />
            )}
        </div>
    );
};
export default Dashboard;
   