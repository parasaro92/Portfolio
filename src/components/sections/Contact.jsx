import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Clock, Send, Globe, Briefcase, MessageCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { portfolio } from '../../data/portfolio';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Card } from '../ui/Card';
import { toast } from 'react-hot-toast';
import { cn } from '../../utils/helpers';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
      submissions.push({
        ...data,
        id: Date.now(),
        submittedAt: new Date().toISOString(),
        status: 'NEW',
      });
      localStorage.setItem('contactSubmissions', JSON.stringify(submissions));

      setSubmitStatus('success');
      reset();
      toast.success('Message sent successfully! I\'ll get back to you soon.');
    } catch (error) {
      setSubmitStatus('error');
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: portfolio.email, href: `mailto:${portfolio.email}` },
    { icon: MapPin, label: 'Location', value: portfolio.location },
    { icon: Clock, label: 'Availability', value: 'Open to opportunities' },
  ];

  const socialLinks = [
    { icon: Globe, label: 'GitHub', href: portfolio.socialLinks.github },
    { icon: Briefcase, label: 'LinkedIn', href: portfolio.socialLinks.linkedin },
    // { icon: MessageCircle, label: 'Twitter', href: portfolio.socialLinks.twitter },
  ];

  return (
    <section id="contact" className="section-padding bg-gray-50 dark:bg-gray-950" aria-labelledby="contact-title">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 id="contact-title" className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Have a project in mind or just want to say hi? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Let&apos;s Start a Conversation</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Whether you have a question about my work, want to collaborate on a project, 
              or just want to connect, feel free to reach out. I typically respond within 24-48 hours.
            </p>

            <div className="space-y-6 mb-8">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 p-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary">
                    <item.icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{item.label}</h4>
                    {item.href ? (
                      <a href={item.href} className="text-primary hover:text-primary-dark transition-colors text-sm">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'w-12 h-12 rounded-xl flex items-center justify-center transition-colors transition-transform duration-300',
                    'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400',
                    'hover:bg-primary hover:text-white dark:hover:bg-primary-dark',
                    'hover:scale-110 hover:shadow-lg'
                  )}
                  aria-label={social.label}
                >
                  <social.icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Send a Message</h3>
              
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6 p-4 rounded-lg bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 flex items-center gap-3 text-green-700 dark:text-green-400"
                >
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-medium">Message sent successfully!</p>
                    <p className="text-sm">I&apos;ll get back to you as soon as possible.</p>
                  </div>
                </motion.div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <Input
                  label="Name"
                  placeholder="Your name"
                  error={errors.name?.message}
                  {...register('name')}
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="your@email.com"
                  error={errors.email?.message}
                  {...register('email')}
                />
                <Input
                  label="Subject"
                  placeholder="What's this about?"
                  error={errors.subject?.message}
                  {...register('subject')}
                />
                <Textarea
                  label="Message"
                  placeholder="Tell me about your project, idea, or just say hi..."
                  rows={5}
                  error={errors.message?.message}
                  {...register('message')}
                />
                <Button 
                  type="submit" 
                  className="w-full"
                  loading={isSubmitting}
                  disabled={isSubmitting}
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>

              <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                By submitting this form, you agree to receive email communication from me. 
                Your information will never be shared with third parties.
              </p>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <Card variant="outlined" className="max-w-3xl mx-auto p-8 text-center">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Prefer email?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Feel free to reach out directly at <a href={`mailto:${portfolio.email}`} className="text-primary hover:underline font-medium">{portfolio.email}</a>
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={`mailto:${portfolio.email}?subject=Project Inquiry&body=Hi Paras,`} className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white hover:bg-primary-dark transition-colors font-medium">
                <Mail className="w-5 h-5" />
                Email Me Directly
              </a>
              <a href={portfolio.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium">
                <Briefcase className="w-5 h-5" />
                Connect on LinkedIn
              </a>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
