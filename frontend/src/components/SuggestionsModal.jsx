import { useSuggestionsModal } from '../hooks/useSuggestionsModal';

const SuggestionsModal = ({ suggestions, onClose, onSave }) => {
    const { selected, toggleSelection, isSaving, handleSave } = useSuggestionsModal(suggestions, onSave);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>
            <div className="relative bg-slate-900 border border-white/10 shadow-2xl rounded-2xl w-full max-w-lg overflow-hidden transform transition-all animate-in fade-in zoom-in-95 duration-200">
                <div className="px-6 py-4 border-b border-white/10 bg-gradient-to-r from-indigo-500/10 to-purple-500/10">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <span className="text-purple-400">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                    <path fillRule="evenodd" d="M10.5 3.75a6 6 0 00-5.98 6.496A5.25 5.25 0 006.75 20.25H18a2.25 2.25 0 002.25-2.25V17.5a2.25 2.25 0 00-2.25-2.25h-5.32A5.25 5.25 0 0010.5 3.75z" clipRule="evenodd" />
                                </svg>
                            </span>
                            AI Suggested Breakdown
                        </h3>
                        <button
                            onClick={onClose}
                            className="text-slate-400 hover:text-white transition-colors p-1 rounded-md hover:bg-white/10"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <p className="text-sm text-slate-400 mt-1">Select the tasks you want to add to your list.</p>
                </div>
                <div className="px-6 py-4 max-h-[60vh] overflow-y-auto custom-scrollbar">
                    <ul className="space-y-3">
                        {suggestions.map((suggestion, idx) => {
                            const isSelected = selected.includes(idx);
                            return (
                                <li
                                    key={idx}
                                    onClick={() => toggleSelection(idx)}
                                    className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors border ${isSelected
                                        ? 'bg-indigo-500/10 border-indigo-500/50'
                                        : 'bg-slate-800/50 border-white/5 hover:bg-slate-800'
                                        }`}
                                >
                                    <div className={`mt-0.5 flex-shrink-0 flex h-5 w-5 items-center justify-center rounded border ${isSelected ? 'border-indigo-400 bg-indigo-500' : 'border-slate-600 bg-transparent'
                                        }`}>
                                        {isSelected && (
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-white">
                                                <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                            </svg>
                                        )}
                                    </div>
                                    <span className={`text-sm ${isSelected ? 'text-slate-200' : 'text-slate-400'}`}>
                                        {suggestion.title}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </div>
                <div className="px-6 py-4 bg-slate-900 border-t border-white/10 flex items-center justify-between">
                    <span className="text-sm text-slate-400 font-medium">
                        {selected.length} of {suggestions.length} selected
                    </span>
                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={selected.length === 0 || isSaving}
                            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white text-sm font-semibold rounded-lg shadow-lg shadow-indigo-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSaving ? (
                                <>
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                    Saving...
                                </>
                            ) : (
                                `Add Selected`
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default SuggestionsModal;
