import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Check, Play, Search, X } from 'lucide-react';
import { SYNTAX_CATEGORIES, SYNTAX_LIBRARY_TOPICS } from '../data/syntaxLibrary.ts';
import type { SyntaxTopicDef } from '../types.ts';
import { soundFX } from '../utils/sound.ts';

interface SyntaxLibraryScreenProps {
  learnedTopics: string[];
  initialTopicId?: string | null;
  isDrawer?: boolean;
  onClose: () => void;
  onToggleLearned: (topicId: string) => Promise<void>;
}

export const SyntaxLibraryScreen: React.FC<SyntaxLibraryScreenProps> = ({
  learnedTopics,
  initialTopicId,
  isDrawer = false,
  onClose,
  onToggleLearned,
}) => {
  const initialTopic = initialTopicId
    ? SYNTAX_LIBRARY_TOPICS.find((t) => t.id === initialTopicId) ?? SYNTAX_LIBRARY_TOPICS[0]
    : SYNTAX_LIBRARY_TOPICS[0];

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTopic, setActiveTopic] = useState<SyntaxTopicDef>(initialTopic);
  const [showOutputPreview, setShowOutputPreview] = useState<Record<string, boolean>>({});
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SYNTAX_LIBRARY_TOPICS.filter((topic) => {
      const catMatch = selectedCategory === 'ALL' || topic.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.category.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.explanation.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const learnedCount = learnedTopics.length;
  const totalCount = SYNTAX_LIBRARY_TOPICS.length;

  const handleToggle = async (topicId: string) => {
    soundFX.playClick();
    setTogglingId(topicId);
    try {
      await onToggleLearned(topicId);
    } finally {
      setTogglingId(null);
    }
  };

  return (
    <div
      className={
        isDrawer
          ? 'fixed inset-0 z-50 flex justify-end bg-black/55'
          : 'min-h-screen bg-[#F7F1E5] flex flex-col'
      }
    >
      <div
        className={
          isDrawer
            ? 'w-full max-w-4xl bg-[#F7F1E5] h-full flex flex-col border-l-[3px] border-[#1E1B18] overflow-hidden'
            : 'flex-1 flex flex-col max-w-7xl w-full mx-auto px-4 sm:px-6 py-5'
        }
      >
        {/* Header */}
        <header
          className={`flex flex-wrap items-center justify-between gap-4 ${
            isDrawer ? 'px-5 py-4 bg-[#FEF3C7] border-b-[3px] border-[#1E1B18]' : 'mb-5'
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onClose();
              }}
              className="comic-btn bg-white px-3.5 py-2 rounded-xl flex items-center gap-2 font-bold text-sm"
            >
              {isDrawer ? <X className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
              <span>{isDrawer ? 'Close Codepedia' : 'Back Home'}</span>
            </button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-[#B45309]" />
                <span>Codepedia</span>
              </h1>
              <p className="text-xs sm:text-sm text-[#57534E]">
                Interactive Java Reference · <span className="font-semibold tabular-nums">{learnedCount}/{totalCount}</span> topics learned
              </p>
            </div>
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Java syntax, loops, arrays..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border-[2.5px] border-[#1E1B18] rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FBBF24]"
            />
          </div>
        </header>

        {/* Category Filter Strip */}
        <div className={`flex items-center gap-2 overflow-x-auto pb-2 ${isDrawer ? 'px-5 pt-3' : 'mb-4'}`}>
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setSelectedCategory('ALL');
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 border-2 border-[#1E1B18] transition-colors ${
              selectedCategory === 'ALL'
                ? 'bg-[#FBBF24] text-[#1E1B18]'
                : 'bg-white text-[#44403C] hover:bg-[#FEF3C7]'
            }`}
          >
            All Categories
          </button>
          {SYNTAX_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                soundFX.playClick();
                setSelectedCategory(cat);
                const firstInCat = SYNTAX_LIBRARY_TOPICS.find((t) => t.category === cat);
                if (firstInCat) setActiveTopic(firstInCat);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 border-2 border-[#1E1B18] transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#5CE1E6] text-[#1E1B18]'
                  : 'bg-white text-[#44403C] hover:bg-[#E0F2FE]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main Split Content */}
        <div className={`flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 min-h-0 ${isDrawer ? 'p-5 overflow-y-auto' : ''}`}>
          {/* Topic List */}
          <div className="lg:col-span-4 flex flex-col gap-2.5 overflow-y-auto pr-1 max-h-[68vh] lg:max-h-[72vh]">
            {filteredTopics.length === 0 ? (
              <div className="comic-card-sm bg-white rounded-xl p-6 text-center text-sm text-[#57534E]">
                No syntax topics match "{searchQuery}". Try clearing your search.
              </div>
            ) : (
              filteredTopics.map((topic) => {
                const isSelected = activeTopic.id === topic.id;
                const isLearned = learnedTopics.includes(topic.id);
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setActiveTopic(topic);
                    }}
                    className={`text-left p-3.5 rounded-xl border-[2.5px] border-[#1E1B18] transition-all flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#FEF3C7] shadow-[0_3px_0_#1E1B18] -translate-y-0.5'
                        : 'bg-white hover:bg-[#FAF5EB]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#78716C] mb-0.5">{topic.category}</div>
                      <div className="font-bold text-sm text-[#1E1B18] leading-snug">{topic.title}</div>
                    </div>
                    {isLearned && (
                      <span
                        className="shrink-0 w-6 h-6 rounded-full bg-[#10B981] border-2 border-[#1E1B18] flex items-center justify-center text-white"
                        title="Marked as learned"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Topic Detail */}
          <div className="lg:col-span-8 comic-card bg-white rounded-2xl p-5 sm:p-6 overflow-y-auto max-h-[72vh]">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b-2 border-[#E7E0D4]">
              <div>
                <div className="text-xs font-bold text-[#B45309] mb-1">
                  {activeTopic.category} · Java Reference
                </div>
                <h2 className="text-2xl font-bold text-[#1E1B18]">{activeTopic.title}</h2>
                <p className="text-sm text-[#57534E] mt-1">{activeTopic.summary}</p>
              </div>
              <button
                type="button"
                disabled={togglingId === activeTopic.id}
                onClick={() => handleToggle(activeTopic.id)}
                className={`comic-btn px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  learnedTopics.includes(activeTopic.id)
                    ? 'bg-[#10B981] text-white'
                    : 'bg-[#F3F4F6] text-[#1E1B18] hover:bg-[#FEF3C7]'
                }`}
              >
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>{learnedTopics.includes(activeTopic.id) ? 'Learned' : 'Mark as Learned'}</span>
              </button>
            </div>

            <div className="space-y-5 pt-4">
              {/* Explanation */}
              <section>
                <h3 className="text-sm font-bold text-[#1E1B18] mb-1.5">How It Works</h3>
                <p className="text-sm text-[#3F3A34] leading-relaxed">{activeTopic.explanation}</p>
              </section>

              {/* Syntax Pattern */}
              <section>
                <h3 className="text-sm font-bold text-[#1E1B18] mb-1.5">Syntax Pattern</h3>
                <pre className="bg-[#1E242E] text-[#E2E8F0] p-4 rounded-xl border-2 border-[#1E1B18] text-xs sm:text-sm overflow-x-auto font-mono leading-relaxed">
                  {activeTopic.syntax}
                </pre>
              </section>

              {/* Example & Output */}
              <section>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-sm font-bold text-[#1E1B18]">Example Code</h3>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playTestPass();
                      setShowOutputPreview((prev) => ({
                        ...prev,
                        [activeTopic.id]: true,
                      }));
                    }}
                    className="comic-btn bg-[#5CE1E6] px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Show Output</span>
                  </button>
                </div>
                <pre className="bg-[#1E242E] text-[#F8FAFC] p-4 rounded-xl border-2 border-[#1E1B18] text-xs sm:text-sm overflow-x-auto font-mono leading-relaxed">
                  {activeTopic.exampleCode}
                </pre>
                {(showOutputPreview[activeTopic.id] ?? true) && (
                  <div className="mt-2 bg-[#ECFDF5] border-2 border-[#1E1B18] rounded-xl px-4 py-2.5 flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-[#065F46]">Expected Console Output</span>
                    <code className="text-xs sm:text-sm font-mono font-bold text-[#064E3B]">
                      {activeTopic.expectedOutput}
                    </code>
                  </div>
                )}
              </section>

              {/* Common Mistakes */}
              <section>
                <h3 className="text-sm font-bold text-[#B91C1C] mb-1.5">Common Mistakes to Avoid</h3>
                <ul className="space-y-1.5">
                  {activeTopic.commonMistakes.map((mistake, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-[#44403C] bg-[#FEF2F2] border-2 border-[#FECACA] rounded-xl px-3.5 py-2"
                    >
                      {mistake}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
