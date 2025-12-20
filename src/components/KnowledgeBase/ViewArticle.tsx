import React from 'react'
import { ArrowLeft, Edit, Share } from 'lucide-react'
import ArticleStat from './Details/ArticleStat'
import RelatedArticles from './Details/RelatedArticles'
import ArticleDetails from './Details/ArticleDetails'
import ArticleHelpful from './ArticleHelpful'
import { useLocation } from 'react-router-dom'

const ViewArticle = () => {
    const location = useLocation();
    const { article } = location.state;
    return (
        <div >
            <div className="flex items-center justify-between mb-4 p-2 gap-10">
                <div className="flex gap-4 items-center text-xs cursor-pointer border px-4 py-2 rounded-lg" onClick={() => window.history.back()}>
                    <ArrowLeft className='w-4 h-4' />
                    <p>Back to Knowledge Base</p>
                </div>

                <div className='flex gap-2 items-center'>
                    <button className="flex items-center space-x-2 py-2 px-4 rounded-lg border hover:bg-gray-100">
                        <Share className="w-4 h-4" />
                        <p className="text-xs">Share</p>
                    </button>
                    <button className="flex items-center space-x-2 py-2 px-4 rounded-lg border bg-primary text-white hover:bg-primaryHover">
                        <Edit className="w-4 h-4" />
                        <p className="text-xs">Edit Article</p>
                    </button>
                </div>
            </div>

            <div className='flex gap-4'>
                <div className="w-[70%] space-y-4 ">
                    <ArticleDetails article={article} />

                    {/* <ArticleHelpful /> */}
                </div>
                <div className="w-[30%] space-y-4">
                    {/* <ArticleStat /> */}
                    <RelatedArticles />
                </div>
            </div>

        </div>
    )
}

export default ViewArticle