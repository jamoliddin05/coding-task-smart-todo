import { useTodoItem } from '../hooks/useTodoItem';

const TodoItem = ({ todo, onToggle, onDelete }) => {
    const { isDeleting, handleDelete } = useTodoItem(onDelete);

    return (
        <li className={`group flex items-center justify-between p-4 rounded-xl transition-all duration-300 ${todo.completed
            ? 'bg-slate-800/30 border border-white/5'
            : 'bg-slate-800/80 border border-white/10 hover:border-indigo-500/30 hover:shadow-lg hover:shadow-indigo-500/10'
            }`}>
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={onToggle}
                    className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors ${todo.completed
                        ? 'border-indigo-500 bg-indigo-500'
                        : 'border-slate-500 hover:border-indigo-400'
                        }`}
                >
                    {todo.completed && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-white">
                            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                        </svg>
                    )}
                </button>
                <span className={`text-base transition-all duration-300 ${todo.completed ? 'text-slate-500 line-through' : 'text-slate-200'
                    }`}>
                    {todo.title}
                </span>
            </div>
            <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all focus:opacity-100 outline-none"
                aria-label="Delete task"
            >
                {isDeleting ? (
                    <span className="w-5 h-5 border-2 border-red-400 border-t-transparent rounded-full animate-spin inline-block"></span>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                )}
            </button>
        </li>
    );
};
export default TodoItem;
