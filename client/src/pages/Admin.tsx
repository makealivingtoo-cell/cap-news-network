/**
 * Cap News Network - Admin Review Page
 * Design: Sleek Dark Newsroom Aesthetic
 * - Review pending submissions
 * - Approve or reject stories
 * - View submission queue
 */

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Submission, Article } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import { Check, X, Eye } from 'lucide-react';
import { toast } from 'sonner';

export default function Admin() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('submissions') || '[]');
    setSubmissions(stored);
  }, []);

  const filteredSubmissions = submissions.filter((s) => {
    if (filter === 'all') return true;
    return s.status === filter;
  });

  const handleApprove = (submission: Submission) => {
    const updated = submissions.map((s) =>
      s.id === submission.id
        ? {
            ...s,
            status: 'approved' as const,
            reviewedAt: new Date().toISOString(),
            reviewedBy: 'Admin',
          }
        : s
    );
    setSubmissions(updated);
    localStorage.setItem('submissions', JSON.stringify(updated));

    const articles = JSON.parse(localStorage.getItem('articles') || '[]');
    const newArticle: Article = {
      id: submission.id,
      title: submission.headline,
      excerpt: submission.content.substring(0, 150),
      content: submission.content,
      author: submission.author,
      category: submission.category,
      status: 'published',
      createdAt: submission.submittedAt,
      publishedAt: new Date().toISOString(),
      tags: submission.tags,
    };
    articles.push(newArticle);
    localStorage.setItem('articles', JSON.stringify(articles));

    setSelectedSubmission(null);
    toast.success('Story approved and published!');
  };

  const handleReject = (submission: Submission, reason: string) => {
    const updated = submissions.map((s) =>
      s.id === submission.id
        ? {
            ...s,
            status: 'rejected' as const,
            reviewedAt: new Date().toISOString(),
            reviewedBy: 'Admin',
            rejectionReason: reason,
          }
        : s
    );
    setSubmissions(updated);
    localStorage.setItem('submissions', JSON.stringify(updated));
    setSelectedSubmission(null);
    toast.success('Story rejected');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <section className="bg-secondary py-8 md:py-12 border-b border-border">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Editorial Review</h1>
            <p className="text-muted-foreground">Review and approve submitted stories</p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4">Filter Submissions</h2>
              <div className="flex flex-wrap gap-2">
                {(['all', 'pending', 'approved', 'rejected'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-2 rounded font-medium transition-colors ${
                      filter === f
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-foreground hover:bg-secondary/80'
                    }`}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)} ({submissions.filter((s) => f === 'all' || s.status === f).length})
                  </button>
                ))}
              </div>
            </div>

            {filteredSubmissions.length > 0 ? (
              <div className="space-y-4">
                {filteredSubmissions.map((submission) => (
                  <div key={submission.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg hover:shadow-primary/10 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold mb-2">{submission.headline}</h3>
                        <div className="article-meta flex flex-wrap items-center gap-3 text-sm">
                          <span>By {submission.author}</span>
                          <span>•</span>
                          <span className="text-xs bg-secondary px-2 py-1 rounded">{submission.category}</span>
                          <span>•</span>
                          <span>{formatDate(submission.submittedAt)}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedSubmission(submission)}
                          className="p-2 hover:bg-secondary rounded transition-colors"
                          title="View details"
                        >
                          <Eye size={20} />
                        </button>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{submission.content}</p>

                    {submission.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {submission.tags.map((tag) => (
                          <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div>
                        {submission.status === 'approved' && (
                          <span className="confirmed-badge">APPROVED</span>
                        )}
                        {submission.status === 'rejected' && (
                          <div>
                            <span className="cap-badge">REJECTED</span>
                            {submission.rejectionReason && (
                              <p className="text-xs text-muted-foreground mt-2">Reason: {submission.rejectionReason}</p>
                            )}
                          </div>
                        )}
                        {submission.status === 'pending' && (
                          <span className="investigation-badge">PENDING</span>
                        )}
                      </div>

                      {submission.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleApprove(submission)}
                            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
                          >
                            <Check size={18} />
                            Approve
                          </button>
                          <button
                            onClick={() => {
                              const reason = prompt('Rejection reason (optional):');
                              if (reason !== null) {
                                handleReject(submission, reason);
                              }
                            }}
                            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
                          >
                            <X size={18} />
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No {filter === 'all' ? 'submissions' : filter + ' submissions'} to display.</p>
              </div>
            )}
          </div>
        </section>

        {selectedSubmission && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-card rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-secondary border-b border-border p-6 flex items-center justify-between">
                <h2 className="text-xl font-bold">Submission Details</h2>
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-bold text-lg mb-2">{selectedSubmission.headline}</h3>
                  <div className="article-meta flex flex-wrap gap-3 text-sm mb-4">
                    <span>By {selectedSubmission.author}</span>
                    <span>•</span>
                    <span>{formatDate(selectedSubmission.submittedAt)}</span>
                  </div>
                </div>

                <div className="bg-secondary rounded p-4">
                  <p className="text-foreground whitespace-pre-wrap">{selectedSubmission.content}</p>
                </div>

                {selectedSubmission.tags.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold mb-2">Tags</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedSubmission.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedSubmission.status === 'pending' && (
                  <div className="flex gap-2 pt-4 border-t border-border">
                    <button
                      onClick={() => handleApprove(selectedSubmission)}
                      className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
                    >
                      <Check size={18} />
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        const reason = prompt('Rejection reason (optional):');
                        if (reason !== null) {
                          handleReject(selectedSubmission, reason);
                        }
                      }}
                      className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
                    >
                      <X size={18} />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
