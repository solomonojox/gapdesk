import { Book, BookA, BookOpen, Clock, Eye } from 'lucide-react'
import React, { useState } from 'react'
import { KnowledgeBaseArticle } from '../../../types/knowledgeBaseType';
import { KnowledgeBaseService } from '../../../services/knowledgeBase';
import Spinner from '../../../ui/Spinner';

interface ArticleDetailsProps {
  article: KnowledgeBaseArticle;
}

const ArticleDetails: React.FC<ArticleDetailsProps> = ({ article }) => {
  const [loading, setLoading] = useState(false);
  const handleMarkAsFeatured = async (data: { knowledgeBaseId: number, isFeatured: boolean }) => {
    setLoading(true);
    try {
      const res = await KnowledgeBaseService.markAsFeatured(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  console.log(article)

  return (
    <div className='rounded-lg border p-4'>
      <div className="border-b pb-4">
        <div className="flex gap-2 items-center text-xs">
          <BookOpen className="w-4 h-4 text-primary" />
          <p className="flex items-center py-0.5 px-2 rounded-full border">{article?.IsFeatured ? article.KnowledgeBase.Title : article.title}</p>
          {/* <p className="text-gray-400">5 min read</p> */}
          {article?.IsFeatured && (
            <p className="flex items-center py-0.5 px-2 rounded-full border bg-yellow-200">
              Featured
            </p>
          )}
        </div>

        <div className="space-y-4 mt-4 flex justify-between">
          <p className="text-xl">{article?.IsFeatured ? article.KnowledgeBase.Description : article.description}</p>
          
          <button className="flex items-center border rounded-lg px-4 text-sm hover:bg-primary hover:text-white"
            onClick={() => handleMarkAsFeatured({ knowledgeBaseId: article.knowledgeBaseId, isFeatured: !article.isFeatured })}
          >Mark as Featured</button>
          {/* <p className="text-sm text-gray-500">
            Learn how to set up your account and get started with our platform.
          </p> */}

          {/* <div className="flex gap-3 text-[10px] text-gray-400">
            <p className="flex items-center py-0.5 px-2 rounded-full border">setup</p>
            <p className="flex items-center py-0.5 px-2 rounded-full border">account</p>
            <p className="flex items-center py-0.5 px-2 rounded-full border">beginner</p>
          </div> */}
        </div>
      </div>

      <div className="space-y-6 mt-4">
        <div className="flex items-center justify-between">
          {/* <div className="flex items-center gap-2">
            <p className="h-12 w-12 bg-gray-200 rounded-full flex items-center justify-center">
              JD
            </p>
            <div>
              <p className="font-medium">John Doe</p>
            </div>
          </div> */}
          <div className="flex items-center text-xs gap-2 text-gray-500">
            <Clock className="w-3 h-3" />
            <p className="">Updated 2024-01-2015</p>
          </div>

          <div className="flex text-xs gap-2">
            <Eye className="w-3 h-3" />
            <p className="text-gray-500">1.2k</p>
            <p className="text-green-600">94% helpful</p>
          </div>
        </div>

        {/* Body */}
        <div className="text-sm" dangerouslySetInnerHTML={{ __html: article?.IsFeatured ? article.KnowledgeBase.Content : article.content }}>
          {/* <h1 className="text-xl text-gray-800 mb-6">
            Getting Started with Your Account
          </h1>
          <p className="text-gray-600 mb-8">
            Welcome to our platform! This comprehensive guide will walk you through setting up your
            account and getting started with all the essential features.
          </p>

          <div className="mb-10">
            <h2 className="text-xl text-gray-800 mb-2">
              Creating Your Account
            </h2>
            <ol className="list-decimal pl-6 space-y-3 text-gray-700">
              <li>Visit our signup page and enter your email address</li>
              <li>Create a strong password (at least 8 characters)</li>
              <li>Verify your email address through the confirmation link</li>
              <li>Complete your profile information</li>
            </ol>
          </div>

          <div className="mb-10">
            <h2 className="text-xl text-gray-800 mb-2">
              Setting Up Your Profile
            </h2>
            <p className="text-gray-600 mb-4">
              Once you've created your account, it's important to complete your profile:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li>
                <span className="font-medium">Profile Picture</span>: Upload a professional photo
              </li>
              <li>
                <span className="font-medium">Contact Information</span>: Add your phone number and
                address
              </li>
              <li>
                <span className="font-medium">Preferences</span>: Set your notification preferences
              </li>
              <li>
                <span className="font-medium">Security</span>: Enable two-factor authentication
              </li>
            </ul>
          </div>

          <div className="mb-10">
            <h2 className="text-xl text-gray-800 mb-2">
              Dashboard Overview
            </h2>
            <p className="text-gray-600 mb-4">Your dashboard provides a quick overview of:</p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li>Recent activity</li>
              <li>Account status</li>
              <li>Quick actions</li>
              <li>Important notifications</li>
            </ul>
          </div>

          <div className="mb-10">
            <h2 className="text-xl text-gray-800 mb-2">Next Steps</h2>
            <p className="text-gray-600 mb-4">After completing your basic setup:</p>
            <ol className="list-decimal pl-6 space-y-3 text-gray-700">
              <li>Explore the main features</li>
              <li>Join our community forum</li>
              <li>Read our advanced guides</li>
              <li>Contact support if you need help</li>
            </ol>
          </div>

          <div>
            <h2 className="text-xl text-gray-800 mb-2">
              Troubleshooting
            </h2>
            <p className="text-gray-600 mb-4">If you encounter any issues during setup:</p>
            <ul className="list-disc pl-6 space-y-3 text-gray-700">
              <li>Check your email for verification links</li>
              <li>Ensure your browser allows cookies</li>
              <li>Try clearing your browser cache</li>
              <li>Contact our support team</li>
            </ul>
            <p className="mt-6 text-gray-600">We're here to help you succeed!</p>
          </div> */}
        </div>
      </div>

      {loading && <Spinner/>}
    </div>
  );
}

export default ArticleDetails