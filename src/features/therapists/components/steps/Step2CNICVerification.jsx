// import React, { useState } from 'react';
// import { Upload, X, FileText } from 'lucide-react';

// export default function Step2CNICVerification({ errors, watch, setValue }) {
//   const existing = watch('cnicFormatted') || '';
//   const [cnicValue, setCnicValue] = useState(existing);
//   const [file, setFile]           = useState(null);

//   const handleCNIC = (e) => {
//     let v = e.target.value.replace(/\D/g, '').slice(0, 13);
//     let fmt = v;
//     if (v.length > 5)  fmt = `${v.slice(0,5)}-${v.slice(5)}`;
//     if (v.length > 12) fmt = `${v.slice(0,5)}-${v.slice(5,12)}-${v.slice(12)}`;
//     setCnicValue(fmt);
//     setValue('cnicFormatted', fmt);
//   };

//   const handleFile = (e) => {
//     const f = e.target.files[0];
//     if (!f) return;
//     if (f.size > 1024 * 1024) { alert('Max file size: 1 MB'); return; }
//     if (!['application/pdf','image/jpeg','image/png'].includes(f.type)) {
//       alert('Allowed: PDF, JPG, PNG'); return;
//     }
//     setFile(f);
//     setValue('cnicDocument', f);
//   };

//   const fmtSize = (b) =>
//     b < 1024 ? `${b} B`
//     : b < 1024*1024 ? `${(b/1024).toFixed(1)} KB`
//     : `${(b/1024/1024).toFixed(2)} MB`;

//   return (
//     <div className="max-w-xl mx-auto space-y-6">

//       {/* CNIC Number */}
//       <div>
//         <label className="block text-sm font-medium mb-1.5">
//           CNIC Number <span className="text-destructive">*</span>
//         </label>
//         <input
//           type="text"
//           value={cnicValue}
//           onChange={handleCNIC}
//           placeholder="35xxx-xxxxxxx-x"
//           maxLength={15}
//           className={`w-full px-4 py-3 rounded-xl border-2 bg-background font-mono text-lg
//             tracking-widest text-center transition focus:outline-none focus:border-primary
//             focus:ring-2 focus:ring-primary/20
//             ${errors.cnicFormatted ? 'border-destructive' : 'border-border'}`}
//         />
//         {errors.cnicFormatted && (
//           <p className="text-destructive text-xs mt-1">{errors.cnicFormatted.message}</p>
//         )}
//         <p className="text-xs text-muted-foreground mt-1">Format: 35xxx-xxxxxxx-x</p>
//       </div>

//       {/* Document upload */}
//       <div>
//         <label className="block text-sm font-medium mb-1.5">
//           CNIC Document <span className="text-destructive">*</span>
//         </label>

//         {!file ? (
//           <label
//             htmlFor="cnic-doc"
//             className="flex flex-col items-center gap-3 border-2 border-dashed border-border
//                        rounded-xl p-8 cursor-pointer hover:border-primary hover:bg-primary/5 transition"
//           >
//             <Upload className="w-8 h-8 text-muted-foreground" />
//             <div className="text-center">
//               <p className="font-medium text-sm">Click to upload</p>
//               <p className="text-xs text-muted-foreground">PDF, JPG or PNG · Max 1 MB</p>
//             </div>
//             <input id="cnic-doc" type="file" accept=".pdf,.jpg,.jpeg,.png"
//                    onChange={handleFile} className="hidden" />
//           </label>
//         ) : (
//           <div className="flex items-center justify-between gap-3 rounded-xl border-2 border-green-400
//                           bg-green-50 dark:bg-green-900/10 px-4 py-3">
//             <div className="flex items-center gap-3">
//               <FileText className="w-5 h-5 text-green-600 shrink-0" />
//               <div>
//                 <p className="text-sm font-medium text-foreground">{file.name}</p>
//                 <p className="text-xs text-muted-foreground">{fmtSize(file.size)}</p>
//               </div>
//             </div>
//             <button type="button" onClick={() => { setFile(null); setValue('cnicDocument', null); }}
//                     className="text-muted-foreground hover:text-destructive transition">
//               <X className="w-4 h-4" />
//             </button>
//           </div>
//         )}

//         {errors.cnicDocument && (
//           <p className="text-destructive text-xs mt-1">{errors.cnicDocument.message}</p>
//         )}
//       </div>
//     </div>
//   );
// }


import React, { useState } from 'react';
import { Upload, X, FileText } from 'lucide-react';

export default function Step2CNICVerification({ errors, watch, setValue }) {
  const existing = watch('cnicFormatted') || '';
  const [cnicValue, setCnicValue] = useState(existing);
  const [file, setFile]           = useState(null);

  const handleCNIC = (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 13);
    let fmt = v;
    if (v.length > 5)  fmt = `${v.slice(0,5)}-${v.slice(5)}`;
    if (v.length > 12) fmt = `${v.slice(0,5)}-${v.slice(5,12)}-${v.slice(12)}`;
    setCnicValue(fmt);
    setValue('cnicFormatted', fmt);
  };

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 1024 * 1024) { alert('Max file size: 1 MB'); return; }
    if (!['application/pdf','image/jpeg','image/png'].includes(f.type)) {
      alert('Allowed: PDF, JPG, PNG'); return;
    }
    setFile(f);
    setValue('cnicDocument', f);
  };

  const fmtSize = (b) =>
    b < 1024 ? `${b} B`
    : b < 1024*1024 ? `${(b/1024).toFixed(1)} KB`
    : `${(b/1024/1024).toFixed(2)} MB`;

  return (
    <div className="max-w-xl mx-auto space-y-6">

      {/* CNIC Number */}
      <div>
        <label className="block text-sm font-medium mb-1.5">
          CNIC Number <span className="text-destructive">*</span>
        </label>
        <input
          type="text"
          value={cnicValue}
          onChange={handleCNIC}
          placeholder="35xxx-xxxxxxx-x"
          maxLength={15}
          className={`w-full px-4 py-3 rounded-xl border-2 bg-background font-mono text-lg
            tracking-widest text-center transition focus:outline-none focus:border-primary
            focus:ring-2 focus:ring-primary/20
            ${errors.cnicFormatted ? 'border-destructive' : 'border-border'}`}
        />
        {errors.cnicFormatted && (
          <p className="text-destructive text-xs mt-1">{errors.cnicFormatted.message}</p>
        )}
        <p className="text-xs text-muted-foreground mt-1">Format: 35xxx-xxxxxxx-x</p>
      </div>

      {/* Document upload */}
      <div>
        <label className="block text-sm font-medium mb-1.5">
          CNIC Document <span className="text-destructive">*</span>
        </label>

        {!file ? (
          <label
            htmlFor="cnic-doc"
            className="flex flex-col items-center gap-3 border-2 border-dashed border-border
                       rounded-xl p-8 cursor-pointer hover:border-primary hover:bg-primary/5 transition"
          >
            <Upload className="w-8 h-8 text-muted-foreground" />
            <div className="text-center">
              <p className="font-medium text-sm">Click to upload</p>
              <p className="text-xs text-muted-foreground">PDF, JPG or PNG · Max 1 MB</p>
            </div>
            <input id="cnic-doc" type="file" accept=".pdf,.jpg,.jpeg,.png"
                   onChange={handleFile} className="hidden" />
          </label>
        ) : (
          <div className="flex items-center justify-between gap-3 rounded-xl border-2 border-green-400
                          bg-green-50 dark:bg-green-900/10 px-4 py-3">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-green-600 shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground">{fmtSize(file.size)}</p>
              </div>
            </div>
            <button type="button" onClick={() => { setFile(null); setValue('cnicDocument', null); }}
                    className="text-muted-foreground hover:text-destructive transition">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {errors.cnicDocument && (
          <p className="text-destructive text-xs mt-1">{errors.cnicDocument.message}</p>
        )}
      </div>
    </div>
  );
}
