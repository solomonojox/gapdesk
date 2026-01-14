import { Plus, Search } from 'lucide-react'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Categories from '../components/KnowledgeBase/Categories';
import PopularArticles from '../components/KnowledgeBase/PopularArticles';
import KnowledgeArticles from '../components/KnowledgeBase/KnowledgeArticles';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../Store/store';
import { TicketService } from '../services/Ticket/TicketService';
import { fetchKnowledgeBaseFailure, fetchKnowledgeBaseStart, fetchKnowledgeBaseSuccess } from '../Store/Ticket/KnowledgeBaseSlice';
import Spinner from '../ui/Spinner';
import FeaturedArticles from '../components/KnowledgeBase/FeaturedArticles';
import { fetchFeaturedKnowledgeBaseSuccess } from '../Store/Ticket/FeaturedKnowledgeBaseSlice';

const KnowledgeBase = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState(sessionStorage.getItem('knowledgeBaseTabs') || 'All Articles');
    const [searchTerm, setSearchTerm] = useState('');
    const [hasFetched, setHasFetched] = useState(false);
    const knowledgeBaseArticles = useSelector((state: RootState) => state.getKnowledgeBase).recordData;
    const featuredKnowledgeBaseArticles = useSelector((state: RootState) => state.getFeaturedKnowledgeBase).recordData;

    const tabs = ['All Articles', 'Featured', 
        // 'Recently Updated'
    ];

    const handleSetActiveTab = (tab: string) => {
        setActiveTab(tab);
        sessionStorage.setItem("knowledgeBaseTabs", tab);
    };

    const knowledgeArticles = [
        {
            id: 1,
            title: 'Getting started',
            subject: 'Getting Started with Your Account',
            description: 'Learn how to set up your account and get started with our platform',
            writtenBy: 'John Doe',
            tags: ['setup', 'account', 'beginner'],
            updated: '2024-01-15',
            readTime: '5 min',
            views: 1250,
            likes: 89,
            percentHelp: 94,
            isFavorite: true
        },
        {
            id: 2,
            title: 'Reset Password',
            subject: 'How to Reset Your Password',
            description: "Step-by-step guide to reset your password if you've forgotten it.",
            writtenBy: 'Jane Smith',
            tags: ['password', 'security', 'account'],
            updated: '2024-01-14',
            readTime: '3 min',
            views: 890,
            likes: 45,
            percentHelp: 87,
            isFavorite: false
        },
        {
            id: 3,
            title: 'Billing Cycle',
            subject: 'Understanding Your Billing Cycle',
            description: 'Everything you need to know about billing cycles and payment schedules.',
            writtenBy: 'Bob Johnson',
            tags: ['billing', 'payments', 'subscription'],
            updated: '2024-01-13',
            readTime: '7 min',
            views: 675,
            likes: 32,
            percentHelp: 91,
            isFavorite: true
        },
        {
            id: 4,
            title: 'Login Troubleshooting',
            subject: 'Troubleshooting Login Issues',
            description: 'Common login problems and how to resolve them quickly.',
            writtenBy: 'Alice Davis',
            tags: ['login', 'troubleshooting', 'technical'],
            updated: '2024-01-11',
            readTime: '4 min',
            views: 543,
            likes: 28,
            percentHelp: 85,
            isFavorite: false
        },
        {
            id: 5,
            title: 'Team Management',
            subject: 'Managing Team Members',
            description: 'How to add, remove, and manage team members in your organization.',
            writtenBy: 'John Doe',
            tags: ['team', 'management', 'organization'],
            updated: '2024-01-09',
            readTime: '6 min',
            views: 432,
            likes: 21,
            percentHelp: 88,
            isFavorite: false
        },
        {
            id: 6,
            title: 'API Guide',
            subject: 'API Integration Guide',
            description: 'Complete guide to integrating with our API and webhooks.',
            writtenBy: 'Bob Johnson',
            tags: ['api', 'integration', 'webhooks'],
            updated: '2024-01-07',
            readTime: '12 min',
            views: 298,
            likes: 19,
            percentHelp: 92,
            isFavorite: true
        }
    ];

    useEffect(() => {
        const noArticle = knowledgeBaseArticles.length === 0;
        if (noArticle && !hasFetched) {
            fetchArticles();
            setHasFetched(true);
        }
    }, [knowledgeBaseArticles.length, hasFetched]);

    const fetchArticles = async () => {
        setLoading(true);
        dispatch(fetchKnowledgeBaseStart());
        try {
            const res = await TicketService.getAllKnowledgeBaseArticles();
            const featured = await TicketService.getFeaturedArticles();
            console.log(res);
            dispatch(fetchKnowledgeBaseSuccess(res));
            dispatch(fetchFeaturedKnowledgeBaseSuccess(featured));
        } catch (err: any) {
            console.log(err);
            dispatch(fetchKnowledgeBaseFailure(err.message));
        } finally {
            setLoading(false);
        }
    };

    const filteredArticles = useMemo(() => {
        return knowledgeBaseArticles.filter(ticket => {
            // Search filter
            const matchesSearch =
                ticket.title.includes(searchTerm.toLowerCase())
            // ticket.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            // ticket.writtenBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
            // ticket.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
            // ticket.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            // ticket.updated.toLowerCase().includes(searchTerm.toLowerCase());

            return matchesSearch;
        });
    }, [searchTerm, knowledgeBaseArticles.length]);

    const getFilteredTicketsByTab = useCallback(() => {
        if (activeTab === 'All Articles') return filteredArticles;
        // if (activeTab === 'Featured') return filteredArticles.filter(article => article.isFeatured === true);
        if (activeTab === 'Recently Updated') {
            const oneWeekAgo = new Date(Date.now() - 1000 * 60 * 60 * 24 * 7);
            return filteredArticles.filter(article => {
                const updatedDate = new Date(article.createdDate);
                return updatedDate >= oneWeekAgo;
            });
        }
        return filteredArticles;
    }, [activeTab, filteredArticles]);

    const finalArticles = getFilteredTicketsByTab();

    return (
        <div className="space-y-4 p-4  pb-10">
            {/* Header remains the same */}
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-3xl font-light">Knowledge Base</p>
                    <p className="text-xs text-gray-500">Find answers to your questions and learn how to use our platform.</p>
                </div>
                <button className="flex gap-2 items-center justify-center text-xs bg-primary text-white hover:bg-primaryHover py-2 px-4 rounded-lg" onClick={() => navigate('create-article')}>
                    <Plus className="w-3 h-3" />
                    New Article
                </button>
            </div>

            <div className="rounded-lg p-4 border flex items-center justify-between gap-2 flex-1 text-sm">
                <div className="flex gap-2 items-center border rounded-lg p-1.5 w-full ">
                    <Search className="w-4 h-4 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search articles, guides, and FAQs..."
                        className="outline-none w-full text-xs"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex gap-4">
                <div className="space-y-4 w-[25%]">
                    <Categories />
                    <PopularArticles />
                </div>

                <div className='w-[75%]'>
                    {/* Tabs with updated counts */}
                    <div className="flex p-1 bg-gray-100 rounded-lg">
                        {tabs.map((tab, idx) => (
                            <button
                                key={idx}
                                className={`flex-1 py-1 text-sm rounded-lg text-gray-500 ${activeTab === tab ? "bg-primary text-white" : ""
                                    } first:ml-0 last:mr-0`}
                                onClick={() => handleSetActiveTab(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {activeTab === 'All Articles' && (
                        <KnowledgeArticles
                            knowledgeArticles={finalArticles}
                            onArticleClick={() => { }}
                        />
                    )}

                    {activeTab === 'Featured' && (
                        <FeaturedArticles
                            knowledgeArticles={featuredKnowledgeBaseArticles}
                            onArticleClick={() => { }}
                        />
                    )}
                </div>
            </div>

            {loading && <Spinner />}
        </div>
    )
}

export default KnowledgeBase