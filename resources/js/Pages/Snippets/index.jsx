import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Index({ auth, snippets }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        language: 'text',
        code_block: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('snippets.store'), {
            onSuccess: () => reset(),
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">My Snippetzz</h2>}
        >
            <Head title="Snippets" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <h3 className="text-lg font-bold mb-4">Add a New Snippet</h3>
                        <form onSubmit={submit} className="space-y-4">
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Title</label>
                                <input 
                                    type="text" 
                                    value={data.title} 
                                    onChange={e => setData('title', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                {errors.title && <div className="text-red-500 text-sm mt-1">{errors.title}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Language</label>
                                <select 
                                    value={data.language} 
                                    onChange={e => setData('language', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="text">Plain Text</option>
                                    <option value="php">PHP</option>
                                    <option value="javascript">JavaScript</option>
                                    <option value="html">HTML</option>
                                    <option value="css">CSS</option>
                                </select>
                                {errors.language && <div className="text-red-500 text-sm mt-1">{errors.language}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Code</label>
                                <textarea 
                                    value={data.code_block} 
                                    onChange={e => setData('code_block', e.target.value)}
                                    rows="5"
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm font-mono focus:border-indigo-500 focus:ring-indigo-500"
                                ></textarea>
                                {errors.code_block && <div className="text-red-500 text-sm mt-1">{errors.code_block}</div>}
                            </div>

                            <button 
                                type="submit" 
                                disabled={processing}
                                className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
                            >
                                {processing ? 'Saving...' : 'Save Snippet'}
                            </button>
                        </form>
                    </div>

                    {/* --- THE SNIPPET LIST --- */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <h3 className="text-lg font-bold mb-4">Your Saved Code</h3>
                        {snippets.length === 0 ? (
                            <p className="text-gray-500">You haven't saved any snippets yet.</p>
                        ) : (
                            <ul className="space-y-4">
                                {snippets.map(snippet => (
                                    <li key={snippet.id} className="border p-4 rounded-md bg-gray-50">
                                        <div className="flex justify-between items-center mb-2">
                                            <strong className="text-indigo-600">{snippet.title}</strong>
                                            <span className="text-xs bg-gray-200 px-2 py-1 rounded">{snippet.language}</span>
                                        </div>
                                        <pre className="bg-gray-800 text-green-400 p-3 rounded-md overflow-x-auto text-sm">
                                            <code>{snippet.code_block}</code>
                                        </pre>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    
                </div>
            </div>
        </AuthenticatedLayout>
    );
}