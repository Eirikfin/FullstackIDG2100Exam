import { useState, useEffect } from 'react';

export function useQuizzes({ published = true, sortBy, limit } = {}) {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function load() {
            try {
                // Wrong endpoint? Might be just quiz? But I think it is quizzes?
                const url = new URL(import.meta.env.VITE_API_URL + '/api/v1/quizzes');
                if (published != null) url.searchParams.set('published', published);
                if (sortBy) url.searchParams.set('sortBy', sortBy);
                if (limit != null) url.searchParams.set('limit', limit);

                const res = await fetch(url);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                let data = await res.json();
                let items = data.quizzes || data;

                if (sortBy) {
                    items = items.sort((a, b) => {
                        return (b.responseCount || b.responses?.length || 0)
                            - (a.responseCount || a.responses?.length || 0);
                    });
                }
                if (limit != null) {
                    items = items.slice(0, limit);
                }

                setQuizzes(items);
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [published, sortBy, limit]);

    return { quizzes, loading, error };
}