import React, { useState } from 'react'
import { ArrowRight, Calendar, CheckCircle, Clock, Delete, Edit, Eye, Flag, Info, MessageCircle, MoreVertical, Star, StarOff, ThumbsUp, User, UserCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom';

type Props = {
    knowledgeArticles: any[];
    onArticleClick: (article: any) => void;
    // onTicketReply: (article: any) => void;
    // onTicketReplyClick: (article: any) => void;
    // onTicketStatusChange: (article: any) => void;
    // onTicketStatusClick: (article: any) => void;
};

const FeaturedArticles = ({ knowledgeArticles = [], onArticleClick }: Props) => {
    console.log(knowledgeArticles);
    const navigate = useNavigate()
    // const [openTicket, setOpenTicket] = useState(true);
    // const [ticketId, setTicketId] = useState(null);

    const handleViewArticle = (article: any) => {
        console.log(article);
        navigate(`/knowledge-base/${article.knowledgeBaseId}`, { state: { article } });
    }

    return (
        <div className="rounded-lg shadow-sm p-4 border space-y-4 text-sm relative">

            {knowledgeArticles.length > 0 ? (knowledgeArticles.map((article, index) => (
                <div key={index} className="flex flex-col gap-4 rounded-lg border p-4">
                    <div className="rounded-lg relative">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2 mb-2">
                                {article.KnowledgeBase.isFavorite && <Star className="w-4 h-4 text-yellow-600" />}
                                <span
                                    className={`px-2 border flex items-center gap-1 rounded-lg text-xs py-0.5 bg-primary/60 text-white cursor-pointer`}
                                    onClick={() => handleViewArticle(article)}
                                >
                                    {article.KnowledgeBase.Title}
                                </span>
                                {/* <div
                                    className={`text-[10px]`}
                                >
                                    {article.readTime} read
                                </div> */}
                            </div>

                            <ArrowRight
                                className="w-4 h-4 text-gray-600 cursor-pointer"
                                onClick={() => handleViewArticle(article)}
                            />
                        </div>
                        {/* <div className='flex'>
                            <p className="font-medium cursor-pointer" onClick={() => handleViewArticle(article)}>{article.KnowledgeBase.Subject}</p>
                        </div> */}
                        <span className="text-xs text-gray-400 w-[80%] cursor-pointer" onClick={() => handleViewArticle(article)}>{article.KnowledgeBase.Description}</span>

                        <div className="flex items-center justify-between border-b py-3">
                            {/* <div className="flex gap-2">
                                {article?.tags.map((tag: string, idx: number) => (
                                    <p key={idx} className="px-3 rounded-full border text-xs text-gray-600">{tag}</p>
                                ))}
                            </div> */}
                        </div>

                        <div className="mt-4 flex justify-between items-center">
                            <div className="flex gap-4">
                                {/* <p className="text-xs">By {article.writtenBy}</p> */}
                                <div className="flex items-center gap-1">
                                    <Clock className='w-3 h-3' />
                                    <p className="text-xs">Updated {article?.KnowledgeBase.CreatedDate?.split('T')[0]}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                {/* <div className="text-xs flex items-center gap-1">
                                    <Eye className='w-3 h-3' />
                                    <p>{article.views}</p>
                                </div>
                                <div className="text-xs flex items-center gap-1">
                                    <ThumbsUp className='w-3 h-3' />
                                    <p>{article.views}</p>
                                </div> */}
                                {/* <p className="text-green-600 text-xs">{article.percentHelp}% helpful</p> */}
                            </div>
                        </div>
                    </div>

                </div>
            ))) : <p className="text-sm text-gray-600">No articles found</p>}
        </div>
    );
};

export default FeaturedArticles