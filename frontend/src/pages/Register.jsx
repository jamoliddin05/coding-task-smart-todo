import { Link } from 'react-router-dom';
import { useRegister } from '../hooks/useRegister';

const Register = () => {
    const { email, setEmail, password, setPassword, error, handleSubmit } = useRegister();
    return (
        <div className="flex min-h-screen items-center justify-center bg-brand-dark px-4 py-12 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8 rounded-2xl bg-slate-800/50 p-10 backdrop-blur-xl border border-white/10 shadow-2xl">
                <div>
                    <div className="mx-auto h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.66-1.548c0 .604.324 1.135.844 1.365h0a1.5 1.5 0 010 2.766h-13.5a1.5 1.5 0 01-1.5-1.5v-1.077z" />
                        </svg>
                    </div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold tracking-tight text-white">
                        Create an account
                    </h2>
                    <p className="mt-2 text-center text-sm text-slate-400">
                        Join to revolutionize your task management
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && (
                        <div className="rounded-md bg-red-500/10 p-4 border border-red-500/20">
                            <div className="text-sm text-red-500 text-center">{error}</div>
                        </div>
                    )}
                    <div className="space-y-4 rounded-md">
                        <div>
                            <label htmlFor="email-address" className="sr-only">Email address</label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="relative block w-full rounded-lg border-0 bg-slate-900/50 py-3 px-4 text-white placeholder-slate-400 ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-emerald-500 sm:text-sm sm:leading-6 transition-all"
                                placeholder="Email address"
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="relative block w-full rounded-lg border-0 bg-slate-900/50 py-3 px-4 text-white placeholder-slate-400 ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-emerald-500 sm:text-sm sm:leading-6 transition-all"
                                placeholder="Password (min 6 chars)"
                            />
                        </div>
                    </div>
                    <div>
                        <button
                            type="submit"
                            className="group relative flex w-full justify-center rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-500 px-3 py-3 text-sm font-semibold text-white hover:from-emerald-300 hover:to-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 transition-all duration-300 shadow-lg shadow-emerald-500/25 active:scale-95"
                        >
                            Sign up
                        </button>
                    </div>
                    <div className="flex items-center justify-center text-sm">
                        <span className="text-slate-400">Already have an account? </span>
                        <Link to="/login" className="ml-1 font-semibold text-emerald-400 hover:text-emerald-300 transition-colors">
                            Sign in
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};
export default Register;
 