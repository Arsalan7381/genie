import React, { useState } from 'react';
import { BookOpen, FileText, Lightbulb, MessageSquare, Maximize2, ChevronDown, ChevronRight } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Study: React.FC = () => {
  const [selectedDocument, setSelectedDocument] = useState(0);
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState('summary');

  const documents = [
    {
      id: '1',
      title: 'Calculus Notes - Chapter 5',
      type: 'pdf',
      pages: 24,
      currentPage: 1,
    },
    {
      id: '2',
      title: 'Biology Textbook',
      type: 'pdf',
      pages: 156,
      currentPage: 45,
    },
    {
      id: '3',
      title: 'History Essay Draft',
      type: 'document',
      pages: 8,
      currentPage: 1,
    },
  ];

  const summaryContent = {
    title: "Chapter 5: Derivatives and Applications",
    keyPoints: [
      "The derivative represents the rate of change of a function",
      "Power rule: d/dx[x^n] = nx^(n-1)",
      "Product rule and quotient rule for complex functions",
      "Applications include finding maxima, minima, and inflection points"
    ],
    mainConcepts: [
      { term: "Derivative", definition: "The limit of the difference quotient as h approaches 0" },
      { term: "Critical Point", definition: "A point where the derivative equals zero or is undefined" },
      { term: "Concavity", definition: "The direction of curvature of a function" }
    ]
  };

  const flashcards = [
    { front: "What is the derivative of x²?", back: "2x" },
    { front: "State the power rule", back: "d/dx[x^n] = nx^(n-1)" },
    { front: "What is a critical point?", back: "A point where f'(x) = 0 or f'(x) is undefined" }
  ];

  const tabs = [
    { id: 'summary', label: 'Summary', icon: FileText },
    { id: 'flashcards', label: 'Flashcards', icon: Lightbulb },
    { id: 'tutor', label: 'Q&A', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen">
        {/* Document Viewer */}
        <div className={`transition-all duration-300 ${sidebarExpanded ? 'flex-1' : 'flex-1 mr-96'}`}>
          <div className="h-full flex flex-col">
            {/* Document Header */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    {documents[selectedDocument].title}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Page {documents[selectedDocument].currentPage} of {documents[selectedDocument].pages}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Maximize2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSidebarExpanded(!sidebarExpanded)}
                  >
                    {sidebarExpanded ? <ChevronRight className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            </div>

            {/* Document Content */}
            <div className="flex-1 p-8 overflow-y-auto">
              <Card className="h-full min-h-[600px] p-8">
                <div className="text-center text-gray-400 mt-32">
                  <BookOpen className="w-16 h-16 mx-auto mb-4" />
                  <p className="text-lg">Document Viewer</p>
                  <p className="text-sm">PDF/Document content would be displayed here</p>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className={`bg-white border-l border-gray-200 transition-all duration-300 ${
          sidebarExpanded ? 'w-96' : 'w-0 overflow-hidden'
        }`}>
          <div className="h-full flex flex-col">
            {/* Sidebar Header */}
            <div className="border-b border-gray-200 p-4">
              <div className="flex space-x-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        activeTab === tab.id
                          ? 'bg-teal-100 text-teal-600'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sidebar Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {activeTab === 'summary' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {summaryContent.title}
                    </h3>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Key Points</h4>
                    <ul className="space-y-2">
                      {summaryContent.keyPoints.map((point, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                          <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Main Concepts</h4>
                    <div className="space-y-3">
                      {summaryContent.mainConcepts.map((concept, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg">
                          <h5 className="font-medium text-gray-900 mb-1">{concept.term}</h5>
                          <p className="text-sm text-gray-600">{concept.definition}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'flashcards' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Auto-Generated Flashcards</h3>
                    <Button size="sm">Study All</Button>
                  </div>
                  
                  <div className="space-y-3">
                    {flashcards.map((card, index) => (
                      <Card key={index} className="p-4">
                        <div className="mb-2">
                          <span className="text-xs text-gray-500 uppercase tracking-wide">Question</span>
                          <p className="text-sm font-medium text-gray-900 mt-1">{card.front}</p>
                        </div>
                        <div>
                          <span className="text-xs text-gray-500 uppercase tracking-wide">Answer</span>
                          <p className="text-sm text-gray-600 mt-1">{card.back}</p>
                        </div>
                      </Card>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    <Lightbulb className="w-4 h-4 mr-2" />
                    Generate More Cards
                  </Button>
                </div>
              )}

              {activeTab === 'tutor' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Quick Help</h3>
                  
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Explain this concept
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Create practice problems
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Simplify this section
                    </Button>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="font-medium text-gray-900 mb-3">Recent Q&A</h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm font-medium text-gray-900 mb-1">
                          What's the difference between a derivative and an integral?
                        </p>
                        <p className="text-xs text-gray-500">2 minutes ago</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm font-medium text-gray-900 mb-1">
                          How do I apply the chain rule?
                        </p>
                        <p className="text-xs text-gray-500">5 minutes ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Study;