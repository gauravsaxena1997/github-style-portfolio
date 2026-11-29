'use client';

import { useState } from 'react';
import {
  CircleDot,
  MessageCircle,
  Send,
  FileText,
  Eye,
  CheckCircle2,
} from 'lucide-react';
import { CONTACT } from '@/data';
import styles from './Contact.module.css';


interface IssueTemplate {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ISSUE_TEMPLATES: IssueTemplate[] = [
  {
    id: 'message',
    icon: <MessageCircle size={20} />,
    ...CONTACT.template,
  },
];

export function Contact() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'write' | 'preview'>('write');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setSubmitStatus('idle');
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isFormValid) return;
    setSubmitStatus('success');
  };

  const isFormValid =
    formData.name.trim() !== '' &&
    formData.email.trim() !== '' &&
    formData.message.trim() !== '' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);

  const selectedTemplateData = ISSUE_TEMPLATES.find(
    (t) => t.id === selectedTemplate
  );

  return (
    <section id="contact" className={styles.contactSection}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <CircleDot size={20} className={styles.headerIcon} />
          <div className={styles.headerText}>
            <h1 className={styles.title}>Get in Touch</h1>
            <p className={styles.subtitle}>
              {CONTACT.intro}
            </p>
          </div>
        </div>

        {/* Main Card */}
        <div className={styles.issueCard}>
          {!selectedTemplate ? (
            <>
              {/* Issue Templates */}
              <div className={styles.templatesHeader}>
                <FileText size={16} />
                <span>Choose an issue template</span>
              </div>
              <div className={styles.templatesGrid}>
                {ISSUE_TEMPLATES.map((template) => (
                  <button
                    key={template.id}
                    className={styles.templateCard}
                    onClick={() => { setSelectedTemplate(template.id); setSubmitStatus('idle'); }}
                  >
                    <div className={styles.templateIcon}>{template.icon}</div>
                    <div className={styles.templateContent}>
                      <h3 className={styles.templateTitle}>{template.title}</h3>
                      <p className={styles.templateDescription}>
                        {template.description}
                      </p>
                    </div>
                    <span className={styles.templateAction}>Get started</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Issue Form */}
              <div className={styles.formHeader}>
                <button
                  className={styles.backButton}
                  onClick={() => setSelectedTemplate(null)}
                >
                  ← Back to templates
                </button>
                <div className={styles.formTemplateBadge}>
                  {selectedTemplateData?.icon}
                  {selectedTemplateData?.title}
                </div>
              </div>

              <form onSubmit={handleSubmit} className={styles.issueForm}>
                {/* Title (Name + Email) */}
                <div className={styles.titleSection}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="contact-name" className={styles.inputLabel}>
                      Name
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      className={styles.input}
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label htmlFor="contact-email" className={styles.inputLabel}>
                      Email
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      className={styles.input}
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                {/* Message with Write/Preview tabs */}
                <div className={styles.messageSection}>
                  <div className={styles.messageTabs}>
                    <button
                      type="button"
                      className={`${styles.messageTab} ${activeTab === 'write' ? styles.messageTabActive : ''
                        }`}
                      onClick={() => setActiveTab('write')}
                    >
                      <FileText size={14} />
                      Write
                    </button>
                    <button
                      type="button"
                      className={`${styles.messageTab} ${activeTab === 'preview' ? styles.messageTabActive : ''
                        }`}
                      onClick={() => setActiveTab('preview')}
                    >
                      <Eye size={14} />
                      Preview
                    </button>
                  </div>

                  {activeTab === 'write' ? (
                    <textarea
                      id="contact-message"
                      name="message"
                      className={styles.textarea}
                      placeholder="Leave a comment..."
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  ) : (
                    <div className={styles.preview}>
                      {formData.message ? (
                        <p>{formData.message}</p>
                      ) : (
                        <p className={styles.previewEmpty}>
                          Nothing to preview
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Submit */}
                <div className={styles.formFooter}>
                  <p className={styles.footerHint} role="status">
                    {submitStatus === 'success' ? CONTACT.success : CONTACT.privacy}
                  </p>
                  <button
                    type="submit"
                    className={`${styles.submitButton} ${submitStatus === 'success' ? styles.submitSuccess : ''
                      }`}
                    disabled={!isFormValid || submitStatus === 'success'}
                  >
                    {submitStatus === 'success' ? <CheckCircle2 size={16} /> : <Send size={16} />}
                    {CONTACT.submit}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
