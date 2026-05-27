import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import {
  SmilePlus,
  Heart,
  Search,
  Brain,
  Shield,
  Users,
  ArrowRight,
  Sparkles,
  Star,
} from 'lucide-react';
import { Button } from '../../../components/ui/button';
import Navbar from '../../../components/Navbar';
import FeatureCard from '../../../components/FeatureCard';

const FloatingShape = ({ className, delay = 0, duration = 6 }) => (
  <motion.div
    className={className}
    animate={{
      y: [0, -20, 0],
      rotateZ: [0, 5, -5, 0],
      scale: [1, 1.05, 1],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: 'easeInOut',
    }}
  />
);

const GlowOrb = ({ className, delay = 0 }) => (
  <motion.div
    className={`absolute rounded-full blur-3xl ${className}`}
    animate={{
      opacity: [0.3, 0.6, 0.3],
      scale: [1, 1.2, 1],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      delay,
      ease: 'easeInOut',
    }}
  />
);

const Home = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const avatarY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const avatarRotate = useTransform(scrollYProgress, [0, 1], [0, 10]);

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
    <div className="min-h-screen bg-background overflow-hidden">
      <Navbar />

      <section ref={heroRef} className="relative pt-32 pb-20 overflow-hidden min-h-screen">
        <div className="absolute inset-0 gradient-soft pointer-events-none" />

        <GlowOrb className="w-[600px] h-[600px] bg-primary/20 -top-40 -right-40" delay={0} />
        <GlowOrb className="w-[400px] h-[400px] bg-purple-500/15 top-1/3 -left-20" delay={1} />
        <GlowOrb className="w-[300px] h-[300px] bg-pink-400/10 bottom-20 right-1/4" delay={2} />

        <FloatingShape
          className="absolute top-40 left-[10%] w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/30 to-purple-500/20 backdrop-blur-sm border border-primary/20"
          delay={0}
          duration={8}
        />
        <FloatingShape
          className="absolute top-60 right-[15%] w-16 h-16 rounded-full bg-gradient-to-br from-pink-400/30 to-primary/20 backdrop-blur-sm border border-pink-400/20"
          delay={1}
          duration={7}
        />
        <FloatingShape
          className="absolute bottom-40 left-[20%] w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400/30 to-primary/20 backdrop-blur-sm border border-purple-400/20"
          delay={2}
          duration={6}
        />

        <motion.div
          className="absolute top-1/4 left-[5%] opacity-20"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <div className="w-40 h-40 border-2 border-primary/30 rounded-full" />
          <div className="absolute inset-4 border border-primary/20 rounded-full" />
        </motion.div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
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
                className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm border border-primary/20"
              >
                <Sparkles className="w-4 h-4" />
                Your sanctuary for emotional wellness
                <motion.div
                  className="flex gap-0.5"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Star className="w-3 h-3 fill-primary" />
                  <Star className="w-3 h-3 fill-primary" />
                  <Star className="w-3 h-3 fill-primary" />
                </motion.div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-foreground leading-tight mb-6"
              >
                A New Chapter{' '}
                <span className="text-primary relative">
                  for Healing
                  <motion.span
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-purple-500 to-pink-400 rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                  />
                </span>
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
                  <Button
                    variant="lavender"
                    size="xl"
                    className="group w-full sm:w-auto relative overflow-hidden"
                  >
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{ x: ['-200%', '200%'] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                    />
                    Start Your Journey
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <a href="#about">
                  <Button variant="outline" size="xl" className="w-full sm:w-auto backdrop-blur-sm">
                    Learn More
                  </Button>
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="flex flex-wrap items-center gap-6 mt-10 justify-center lg:justify-start"
              >
                <motion.div
                  className="flex items-center gap-2 text-sm text-muted-foreground bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50"
                  whileHover={{ scale: 1.05, borderColor: 'var(--primary)' }}
                >
                  <Shield className="w-5 h-5 text-primary" />
                  <span>HIPAA Compliant</span>
                </motion.div>
                <motion.div
                  className="flex items-center gap-2 text-sm text-muted-foreground bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50"
                  whileHover={{ scale: 1.05, borderColor: 'var(--primary)' }}
                >
                  <Users className="w-5 h-5 text-primary" />
                  <span>50k+ Users</span>
                </motion.div>
                <motion.div
                  className="flex items-center gap-2 text-sm text-muted-foreground bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50"
                  whileHover={{ scale: 1.05, borderColor: 'var(--primary)' }}
                >
                  <Heart className="w-5 h-5 text-primary" />
                  <span>Expert Designed</span>
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              style={{ y: avatarY, rotate: avatarRotate }}
              className="flex-1 w-full max-w-lg relative"
            >
              <div className="relative perspective-1000">
                <motion.div
                  className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-primary/40 via-purple-500/30 to-pink-400/20 blur-3xl"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{ duration: 8, repeat: Infinity }}
                />

                <motion.div
                  className="relative bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl rounded-[2.5rem] p-8 border border-primary/20 shadow-2xl"
                  style={{
                    transformStyle: 'preserve-3d',
                  }}
                  whileHover={{
                    rotateY: 5,
                    rotateX: -5,
                    scale: 1.02,
                  }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <motion.div
                    className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-primary to-purple-500 rounded-2xl flex items-center justify-center shadow-lg"
                    animate={{
                      y: [0, -8, 0],
                      rotate: [0, 10, 0],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <Sparkles className="w-10 h-10 text-white" />
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg"
                    animate={{
                      y: [0, 8, 0],
                      rotate: [0, -10, 0],
                    }}
                    transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                  >
                    <Heart className="w-8 h-8 text-white fill-white" />
                  </motion.div>

                  <motion.img
                    src="/avatar4.png"
                    alt="Wellness Avatar"
                    className="w-full h-auto max-h-[400px] object-contain mx-auto drop-shadow-2xl"
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  <motion.div
                    className="absolute top-1/4 -left-8 bg-white/90 dark:bg-card/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg border border-border/50"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                        <SmilePlus className="w-4 h-4 text-green-500" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Today's Mood</p>
                        <p className="text-sm font-semibold text-foreground">Feeling Great!</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute bottom-1/3 -right-8 bg-white/90 dark:bg-card/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg border border-border/50"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <Brain className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Insights</p>
                        <p className="text-sm font-semibold text-foreground">+15% happier</p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-3 bg-primary rounded-full"
              animate={{ y: [0, 8, 0], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      <section id="about" className="py-20 bg-card/50 relative overflow-hidden">
        <FloatingShape
          className="absolute top-20 right-[10%] w-24 h-24 rounded-3xl bg-gradient-to-br from-primary/10 to-purple-500/10 backdrop-blur-sm"
          delay={0.5}
        />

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
            {[
              {
                icon: Heart,
                title: 'Our Mission',
                description:
                  'To make emotional wellness accessible, understandable, and achievable for everyone, everywhere.',
                delay: 0.1,
              },
              {
                icon: Shield,
                title: 'Your Privacy',
                description:
                  'Your emotional data is sacred. We use industry-leading encryption and never share your information.',
                delay: 0.2,
              },
              {
                icon: Users,
                title: 'Expert Team',
                description:
                  'Built with guidance from psychologists, therapists, and UX designers who care deeply about mental health.',
                delay: 0.3,
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: item.delay }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="text-center bg-background/50 backdrop-blur-sm rounded-2xl p-8 border border-border/50 hover:border-primary/50 transition-colors"
              >
                <motion.div
                  className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/10 flex items-center justify-center mb-4"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                >
                  <item.icon className="w-10 h-10 text-primary" />
                </motion.div>
                <h3 className="text-xl font-bold font-display text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-20 relative overflow-hidden">
        <GlowOrb className="w-[500px] h-[500px] bg-purple-500/10 -bottom-40 -right-40" delay={1} />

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

      <section id="how-it-works" className="py-20 bg-card/50 relative overflow-hidden">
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
                whileHover={{ y: -5 }}
                className="relative bg-background/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50 hover:border-primary/50 transition-all"
              >
                <motion.div
                  className="text-6xl font-bold font-display bg-gradient-to-br from-primary/30 to-purple-500/10 bg-clip-text text-transparent mb-4"
                  whileHover={{ scale: 1.1 }}
                >
                  {item.step}
                </motion.div>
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

      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl gradient-lavender p-12 md:p-16 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary-dark/20" />

            <motion.div
              className="absolute top-10 left-10 w-20 h-20 border-2 border-white/20 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute bottom-10 right-10 w-16 h-16 border-2 border-white/20 rounded-xl"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            />

            <div className="relative z-10">
              <motion.h2
                className="text-3xl md:text-4xl font-bold font-display text-primary-foreground mb-4"
                whileInView={{ opacity: [0, 1], y: [20, 0] }}
                viewport={{ once: true }}
              >
                Begin Your Healing Journey Today
              </motion.h2>
              <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
                Join thousands who have discovered a calmer, more balanced life with SootheU. Your
                first step toward emotional wellness starts here.
              </p>
              <Link to="/onboarding">
                <Button
                  size="xl"
                  className="bg-background text-primary hover:bg-background/90 font-display group relative overflow-hidden"
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent"
                    animate={{ x: ['-200%', '200%'] }}
                    transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                  />
                  Get Started Free
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-primary-foreground/10 blur-3xl" />
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-primary-foreground/10 blur-3xl" />
          </motion.div>
        </div>
      </section>

      <footer className="py-12 border-t border-border/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.05 }}>
              <div className="w-10 h-10 rounded-xl gradient-lavender flex items-center justify-center">
                <img src="/sootheu-logo.svg" alt="SootheU logo" className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold font-display text-foreground">SootheU</span>
            </motion.div>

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
              © 2024 SootheU. Made with love for your wellbeing.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
