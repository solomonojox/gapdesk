import { Eye, StarIcon, ThumbsUp } from 'lucide-react'
import React from 'react'

const PopularArticles = () => {
    const popularArticles = [
        { title: 'Getting Started with Your Account', views: 1250, likes: 89 },
        { title: 'How to Reset Your Password', views: 890, likes: 45 },
        { title: 'Understanding Your Billing Cycle', views: 675, likes: 32 },
        { title: 'Troubleshooting Login Issues', views: 543, likes: 28 },
        { title: 'Managing Team Members', views: 432, likes: 21 },
    ]
    return (
        <div className='border rounded-lg p-4'>
            <div className="flex gap-2 items-center">
                <StarIcon className='w-4 h-4' />
                <p className="font-medium">Popular Articles</p>
            </div>

            <div className="mt-4 space-y-4">
                {popularArticles.map((article, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs">
                        <div className="h-5 w-5 rounded-full flex items-center justify-center bg-blue-50 text-primary">{idx + 1}</div>
                        <div>
                            <p>{article.title}</p>
                            <div className="flex text-[10px] gap-2">
                                <div className="flex items-center gap-1">
                                    <Eye className='w-3 h-3' />
                                    <p>{article.views}</p>
                                </div>
                                <div className="flex items-center gap-1">
                                    <ThumbsUp className='w-3 h-3' />
                                    <p>{article.likes}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default PopularArticles