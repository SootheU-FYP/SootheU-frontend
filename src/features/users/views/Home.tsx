import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  SmilePlus,
  Heart,
  Search,
  Brain,
  Shield,
  Users,
  ArrowRight,
  Leaf,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '../../../components/ui/button';
import Navbar from '../../../components/Navbar';
import FeatureCard from '../../../components/FeatureCard';

const Home = () => {
  const features = [
    {
      icon: <SmilePlus className="w-8 h-8 text-primary-foreground" />,
      title: 'Mood Tracking',
      description:
        'Log your daily emotions and discover meaningful patterns. Understand your emotional landscape with beautiful visualizations.',
    },
    {
      icon: <Heart className="w-8 h-8 text-primary-foreground" />,
      title: 'Coping Techniques',
      description:
        'Access guided breathing exercises, grounding techniques, and journaling prompts designed by mental health professionals.',
    },
    {
      icon: <Search className="w-8 h-8 text-primary-foreground" />,
      title: 'Find Therapists',
      description:
        'Connect with licensed therapists near you. Filter by specialty, availability, and insurance to find your perfect match.',
    },
    {
      icon: <Brain className="w-8 h-8 text-primary-foreground" />,
      title: 'Emotion Glossary',
      description:
        'Learn to identify and name your emotions with our comprehensive emotional vocabulary guide.',
    },
  ];

  const howItWorks = [
    {
      step: '01',
      title: 'Create Your Account',
      description: 'Sign up in seconds and begin your journey to emotional wellness.',
    },
    {
      step: '02',
      title: 'Track Your Mood',
      description: "Log how you're feeling daily. Our gentle prompts make it easy and meaningful.",
    },
    {
      step: '03',
      title: 'Discover Patterns',
      description: 'See your emotional patterns emerge and gain insights into your wellbeing.',
    },
    {
      step: '04',
      title: 'Find Support',
      description: 'Access coping tools or connect with professionals when you need extra help.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 gradient-soft pointer-events-none" />
        <motion.div
          className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl"
          animate={{ scale: [1, 1.1, 1], rotate: [0, 45, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6"
              >
                <Sparkles className="w-4 h-4" />
                Your sanctuary for emotional wellness
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-foreground leading-tight mb-6"
              >
                A New Chapter <span className="text-primary">for Healing</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8"
              >
                Build healthy emotional habits for life. Track your moods, access calming
                techniques, and find the support you deserve—all in one soothing space.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link to="/onboarding">
                  <Button variant="lavender" size="xl" className="group w-full sm:w-auto">
                    Start Your Journey
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <a href="#about">
                  <Button variant="outline" size="xl" className="w-full sm:w-auto">
                    Learn More
                  </Button>
                </a>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="flex flex-wrap items-center gap-6 mt-10 justify-center lg:justify-start"
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="w-5 h-5 text-primary" />
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-5 h-5 text-primary" />
                  <span>50k+ Users</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Heart className="w-5 h-5 text-primary" />
                  <span>Expert Designed</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex-1 w-full max-w-2xl"
            >
              <div className="relative">
                <div className="absolute inset-0 gradient-lavender rounded-3xl blur-3xl opacity-30 -z-10 transform scale-95" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-card/50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-6">
              About <span className="text-primary">SootheU</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              SootheU is a mental wellness platform designed to help you understand, track, and
              regulate your emotions. We believe that emotional wellness is the foundation of a
              fulfilling life. Our app provides a safe, calming space where you can explore your
              feelings, learn coping strategies, and connect with professional support when needed.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Heart className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-display text-foreground mb-2">Our Mission</h3>
              <p className="text-muted-foreground">
                To make emotional wellness accessible, understandable, and achievable for everyone,
                everywhere.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Shield className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-display text-foreground mb-2">Your Privacy</h3>
              <p className="text-muted-foreground">
                Your emotional data is sacred. We use industry-leading encryption and never share
                your information.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Users className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-display text-foreground mb-2">Expert Team</h3>
              <p className="text-muted-foreground">
                Built with guidance from psychologists, therapists, and UX designers who care deeply
                about mental health.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
              Tools for Your <span className="text-primary">Wellbeing</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to understand your emotions and build healthier mental habits, all
              in one beautiful app.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} {...feature} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-20 bg-card/50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
              How <span className="text-primary">SootheU</span> Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Getting started is simple. Here's your path to emotional wellness.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-6xl font-bold font-display text-primary/10 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-8 right-0 w-1/2 h-0.5 bg-gradient-to-r from-primary/30 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl gradient-lavender p-12 md:p-16 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary-dark/20" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold font-display text-primary-foreground mb-4">
                Begin Your Healing Journey Today
              </h2>
              <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
                Join thousands who have discovered a calmer, more balanced life with SootheU. Your
                first step toward emotional wellness starts here.
              </p>
              <Link to="/onboarding">
                <Button
                  size="xl"
                  className="bg-background text-primary hover:bg-background/90 font-display group"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-primary-foreground/10 blur-3xl" />
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-primary-foreground/10 blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-lavender flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold font-display text-foreground">SootheU</span>
            </div>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Contact
              </a>
            </div>

            <p className="text-sm text-muted-foreground">
              © 2024 SootheU. Made with 💜 for your wellbeing.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
