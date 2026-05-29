// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Button } from './ui/button';
// import { Input } from './ui/input';
// import { Mail, Lock, User, ArrowRight, Eye, EyeOff, UserCog, Users } from 'lucide-react';

// const AuthForm = ({ isLogin, onSubmit, onToggleMode }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [name, setName] = useState('');
//   const [role, setRole] = useState('CLIENT');
//   const [showPassword, setShowPassword] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSubmit({ email, password, name: isLogin ? undefined : name, role });
//   };

//   return (
//     <motion.div
//       key={isLogin ? 'login' : 'signup'}
//       initial={{ opacity: 0, x: isLogin ? -30 : 30 }}
//       animate={{ opacity: 1, x: 0 }}
//       exit={{ opacity: 0, x: isLogin ? 30 : -30 }}
//       transition={{ duration: 0.4, ease: 'easeOut' }}
//       className="w-full max-w-md mx-auto"
//     >
//       <div className="text-center mb-10">
//         <motion.h2
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="text-3xl font-bold font-display text-foreground mb-2"
//         >
//           {isLogin ? 'Welcome Back' : 'Create Account'}
//         </motion.h2>
//         <motion.p
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="text-muted-foreground"
//         >
//           {isLogin ? "We're glad to see you again" : 'Begin your journey to emotional wellness'}
//         </motion.p>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-5">
//         {!isLogin && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.3 }}
//           >
//             <div className="relative">
//               <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
//               <Input
//                 type="text"
//                 placeholder="Your name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 className="pl-12"
//                 required={!isLogin}
//               />
//             </div>
//           </motion.div>
//         )}

//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3 }}
//         >
//           <div className="relative">
//             <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
//             <Input
//               type="email"
//               placeholder="Email address"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="pl-12"
//               required
//             />
//           </div>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.4 }}
//         >
//           <div className="relative">
//             <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
//             <Input
//               type={showPassword ? 'text' : 'password'}
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="pl-12 pr-12"
//               required
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
//             >
//               {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//             </button>
//           </div>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.45 }}
//         >
//           <label className="block text-sm font-medium text-muted-foreground mb-2">I am a</label>
//           <div className="grid grid-cols-2 gap-3">
//             <button
//               type="button"
//               onClick={() => setRole('CLIENT')}
//               className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${
//                 role === 'CLIENT'
//                   ? 'border-primary bg-primary/10 text-primary'
//                   : 'border-border hover:border-primary/50 text-muted-foreground hover:text-foreground'
//               }`}
//             >
//               <Users className="w-5 h-5" />
//               <span className="font-medium">Client</span>
//             </button>
//             <button
//               type="button"
//               onClick={() => setRole('THERAPIST')}
//               className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${
//                 role === 'THERAPIST'
//                   ? 'border-primary bg-primary/10 text-primary'
//                   : 'border-border hover:border-primary/50 text-muted-foreground hover:text-foreground'
//               }`}
//             >
//               <UserCog className="w-5 h-5" />
//               <span className="font-medium">Therapist</span>
//             </button>
//           </div>
//         </motion.div>

//         {isLogin && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.5 }}
//             className="text-right"
//           >
//             <button
//               type="button"
//               className="text-sm text-primary hover:text-primary-dark transition-colors font-medium"
//             >
//               Forgot password?
//             </button>
//           </motion.div>
//         )}

//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.6 }}
//         >
//           <Button type="submit" variant="lavender" size="lg" className="w-full group">
//             {isLogin ? 'Sign In' : 'Create Account'}
//             <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//           </Button>
//         </motion.div>
//       </form>

//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.7 }}
//         className="mt-8 text-center"
//       >
//         <p className="text-muted-foreground">
//           {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
//           <button
//             type="button"
//             onClick={onToggleMode}
//             className="text-primary font-semibold hover:text-primary-dark transition-colors"
//           >
//             {isLogin ? 'Sign up' : 'Sign in'}
//           </button>
//         </p>
//       </motion.div>
//     </motion.div>
//   );
// };

// export default AuthForm;

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, UserCog, Users, Loader2 } from 'lucide-react';

const AuthForm = ({ isLogin, onSubmit, onToggleMode, isSubmitting = false, error = '' }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('CLIENT');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      email,
      password,
      name: isLogin ? undefined : name,
      ...(isLogin ? {} : { role }),
    });
  };

  return (
    <motion.div
      key={isLogin ? 'login' : 'signup'}
      initial={{ opacity: 0, x: isLogin ? -30 : 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: isLogin ? 30 : -30 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full max-w-md mx-auto"
    >
      <div className="text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-bold font-display text-foreground mb-2"
        >
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground"
        >
          {isLogin ? "We're glad to see you again" : 'Begin your journey to emotional wellness'}
        </motion.p>
      </div>

      {/* API error banner */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {!isLogin && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="pl-12"
                required={!isLogin}
              />
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-12"
              required
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-12 pr-12"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </motion.div>

        {!isLogin && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <label className="block text-sm font-medium text-muted-foreground mb-2">I am a</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('CLIENT')}
                className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  role === 'CLIENT'
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50 text-muted-foreground hover:text-foreground'
                }`}
              >
                <Users className="w-5 h-5" />
                <span className="font-medium">User</span>
              </button>
              <button
                type="button"
                onClick={() => setRole('THERAPIST')}
                className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  role === 'THERAPIST'
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50 text-muted-foreground hover:text-foreground'
                }`}
              >
                <UserCog className="w-5 h-5" />
                <span className="font-medium">Therapist</span>
              </button>
            </div>
          </motion.div>
        )}

        {isLogin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-right"
          >
            <button
              type="button"
              className="text-sm text-primary hover:text-primary-dark transition-colors font-medium"
            >
              Forgot password?
            </button>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button
            type="submit"
            variant="lavender"
            size="lg"
            className="w-full group"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                {isLogin ? 'Signing in...' : 'Creating account...'}
              </>
            ) : (
              <>
                {isLogin ? 'Sign In' : 'Create Account'}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </Button>
        </motion.div>
      </form>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-8 text-center"
      >
        <p className="text-muted-foreground">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            type="button"
            onClick={onToggleMode}
            className="text-primary font-semibold hover:text-primary-dark transition-colors"
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </motion.div>
    </motion.div>
  );
};

export default AuthForm;
