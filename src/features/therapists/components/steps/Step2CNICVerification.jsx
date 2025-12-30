import React, { useState } from 'react'

function Step2CNICVerification({ errors, setValue }) {
  const [cnicValue, setCnicValue] = useState('')
  const [file, setFile] = useState(null)

  const handleCNICChange = (e) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value.length > 13) value = value.slice(0, 13)

    let formatted = value
    if (value.length > 5) formatted = value.slice(0, 5) + '-' + value.slice(5)
    if (value.length > 12)
      formatted = value.slice(0, 5) + '-' + value.slice(5, 12) + '-' + value.slice(12)

    setCnicValue(formatted)
    setValue('cnicFormatted', formatted)
  }

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (!selectedFile) return

    if (selectedFile.size > 1024 * 1024) {
      alert('File size must be less than 1MB')
      return
    }

    const validTypes = ['application/pdf', 'image/jpeg', 'image/png']
    if (!validTypes.includes(selectedFile.type)) {
      alert('Only PDF, JPG or PNG allowed')
      return
    }

    setFile(selectedFile)
    setValue('cnicDocument', selectedFile)
  }

  const removeFile = () => {
    setFile(null)
    setValue('cnicDocument', null)
  }

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`
  }

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-1">CNIC Verification</h2>
      <p className="text-sm text-muted-foreground mb-8">
        Please provide your CNIC details and upload document
      </p>

      <div className="max-w-xl mx-auto space-y-6">

        {/* CNIC Number */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2">
            CNIC Number <span className="text-destructive">*</span>
          </label>

          <input
            type="text"
            value={cnicValue}
            onChange={handleCNICChange}
            placeholder="35xxx-xxxxxxx-x"
            maxLength={15}
            className={`
              w-full px-4 py-3 rounded-xl border-2 bg-primary/10
              font-mono text-lg tracking-widest text-center
              transition focus:outline-none focus:ring-2 focus:ring-primary/20
              ${errors.cnicFormatted ? 'border-destructive' : 'border-border'}
            `}
          />

          {errors.cnicFormatted && (
            <span className="text-destructive text-xs mt-1 block animate-fade-up">
              {errors.cnicFormatted.message}
            </span>
          )}

          <p className="text-xs text-muted-foreground mt-1 opacity-70">
            Format: 35xxx-xxxxxxx-x (13 digits)
          </p>
        </div>

        {/* CNIC Document Upload */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2">
            CNIC Document <span className="text-destructive">*</span>
          </label>

          <div
            className={`
              border-2 border-dashed rounded-xl p-6 text-center cursor-pointer
              transition bg-muted hover:border-primary hover:bg-primary/5
              ${file ? 'border-primary bg-primary/10' : 'border-border bg-primary/10'}
            `}
          >
            <input
              type="file"
              id="cnic-document"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
            />

            <label htmlFor="cnic-document" className="cursor-pointer space-y-2 block">
              <div className="text-3xl text-primary">
                {file ? '✓' : '📄'}
              </div>

              <div className="text-sm font-medium text-foreground">
                {file ? 'File Selected' : 'Click to upload or drag & drop'}
              </div>

              <div className="text-xs text-muted-foreground opacity-70">
                PDF, JPG, PNG (Max 1MB)
              </div>
            </label>
          </div>

          {file && (
            <div className="mt-3 flex items-center justify-between p-3 bg-background rounded-lg border">
              <div>
                <div className="text-sm font-medium">{file.name}</div>
                <div className="text-xs text-muted-foreground">
                  {formatFileSize(file.size)}
                </div>
              </div>

              <button
                type="button"
                onClick={removeFile}
                className="text-xs px-3 py-1 rounded-md bg-destructive text-white hover:bg-destructive/90 transition"
              >
                Remove
              </button>
            </div>
          )}

          {errors.cnicDocument && (
            <span className="text-destructive text-xs mt-2 block animate-fade-up">
              {errors.cnicDocument.message}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default Step2CNICVerification
