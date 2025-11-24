import { ThumbsDown, ThumbsUp } from 'lucide-react';
import React from 'react'

const ArticleHelpful = () => {
    return (
        <div className='rounded-lg border p-4 space-y-4'>
            <p className="text-xl">Was this article helpful?</p>

            <div className="flex gap-4">
                <button className="flex gap-2 py-2 px-4 rounded-lg text-xs border">
                    <ThumbsUp className="w-4 h-4" />
                    <p>Yes (89)</p>
                </button>

                <button className="flex gap-2 py-2 px-4 rounded-lg text-xs border">
                    <ThumbsDown className="w-4 h-4" />
                    <p>No (5)</p>
                </button>
            </div>
        </div>
    );
}

export default ArticleHelpful