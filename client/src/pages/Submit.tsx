/**
 * Cap News Network - Submit Story Page
 * Design: Sleek Dark Newsroom Aesthetic
 * - Form for submitting stories with image upload
 * - Client-side validation
 * - Submissions stored in localStorage
 */

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Submission, ArticleCategory } from '@/lib/types';
import { nanoid } from 'nanoid';
import { toast } from 'sonner';
import { Upload, X } from 'lucide-react';

const CATEGORIES: ArticleCategory[] = ['breaking', 'investigation', 'confirmed', 'missing', 'exclusive', 'general'];

export default function Submit() {
  const [formData, setFormData] = useState({
    headline: '',
    content: '',
    author: '',
    category: 'general' as ArticleCategory,
    tags: '',
    imageUrl: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image must be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setFormData((prev) => ({
          ...prev,
          imageUrl: result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    setFormData((prev) => ({
      ...prev,
      imageUrl: '',
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.headline.trim()) {
      toast.error('Please enter a headline');
      return;
    }
    if (!formData.content.trim()) {
      toast.error('Please enter the story content');
      return;
    }
    if (!formData.author.trim()) {
      toast.error('Please enter your name');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const existingSubmissions = JSON.parse(localStorage.getItem('submissions') || '[]');

      const newSubmission: Submission = {
        id: nanoid(),
        headline: formData.headline,
        content: formData.content,
        author: formData.author,
        category: formData.category,
        tags: formData.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter((tag) => tag),
        imageUrl: formData.imageUrl || undefined,
        status: 'pending',
        submittedAt: new Date().toISOString(),
      };

      existingSubmissions.push(newSubmission);
      localStorage.setItem('submissions', JSON.stringify(existingSubmissions));

      setFormData({
        headline: '',
        content: '',
        author: '',
        category: 'general',
        tags: '',
        imageUrl: '',
      });
      setImagePreview(null);

      setIsSubmitting(false);
      toast.success('Story submitted successfully! Our team will review it shortly.');
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <section className="bg-secondary py-8 md:py-12 border-b border-border">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Submit Your Story</h1>
            <p className="text-muted-foreground">
              Share your story about your friends. All submissions go through our editorial review process before publication.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="headline" className="block font-semibold mb-2">
                  Headline *
                </label>
                <input
                  type="text"
                  id="headline"
                  name="headline"
                  value={formData.headline}
                  onChange={handleChange}
                  placeholder="e.g., Breaking: Allen Still Missing After 'I'm 5 Minutes Away' Message"
                  className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="author" className="block font-semibold mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="author"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="e.g., Sarah Chen"
                  className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="category" className="block font-semibold mb-2">
                  Category *
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-card">
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="tags" className="block font-semibold mb-2">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  id="tags"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  placeholder="e.g., missing-person, investigation, allen"
                  className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <p className="text-muted-foreground text-sm mt-1">Add relevant tags to help readers find your story</p>
              </div>

              <div>
                <label htmlFor="image" className="block font-semibold mb-2">
                  Featured Image
                </label>
                {!imagePreview ? (
                  <label htmlFor="image" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer bg-secondary/50 hover:bg-secondary transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 5MB</p>
                    </div>
                    <input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="relative rounded-lg overflow-hidden group">
                    <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover" />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={20} />
                    </button>
                    <label htmlFor="image" className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                      <span className="text-white text-sm font-semibold">Change Image</span>
                      <input
                        id="image"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="content" className="block font-semibold mb-2">
                  Story Content *
                </label>
                <textarea
                  id="content"
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  placeholder="Write your story here. Include details, quotes, and any relevant information."
                  rows={10}
                  className="w-full bg-secondary border border-border rounded px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              <div className="bg-secondary/50 border border-border rounded-lg p-4">
                <h3 className="font-semibold mb-2">Before You Submit</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  Make sure your story is funny and appropriate for the group. Include specific details and context, keep it clean and good-natured, and remember that our team will review and approve before publication.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent text-accent-foreground px-6 py-3 rounded font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Story'}
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
