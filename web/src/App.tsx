import { useEmail } from './hooks/useEmail';

function App() {
  const { formData, handleChange, sendEmail, status, errorMessage } = useEmail();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 font-sans text-gray-800">
      <div className="bg-white p-8 sm:p-10 rounded-xl shadow-lg w-full max-w-md">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Demo Mailer</h1>
          <p className="text-gray-500 text-sm">Send an email quickly and easily</p>
        </div>

        <form onSubmit={sendEmail} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="toEmail" className="text-xs font-semibold text-gray-600 uppercase tracking-wide">To</label>
            <input 
              type="email" 
              id="toEmail" 
              placeholder="recipient@example.com"
              value={formData.toEmail}
              onChange={handleChange}
              disabled={status === 'loading'}
              required 
              className="p-3.5 border border-gray-200 rounded-lg text-sm bg-gray-50 outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="subject" className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Subject</label>
            <input 
              type="text" 
              id="subject" 
              placeholder="Hello!"
              value={formData.subject}
              onChange={handleChange}
              disabled={status === 'loading'}
              required 
              className="p-3.5 border border-gray-200 rounded-lg text-sm bg-gray-50 outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Message</label>
            <textarea 
              id="message" 
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              disabled={status === 'loading'}
              required 
              rows={5}
              className="p-3.5 border border-gray-200 rounded-lg text-sm bg-gray-50 outline-none transition-all duration-200 resize-y focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:bg-gray-100 disabled:cursor-not-allowed"
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={status === 'loading' || !formData.toEmail || !formData.subject || !formData.message}
            className="mt-2 bg-blue-600 text-white border-0 p-4 rounded-lg text-base font-semibold cursor-pointer transition-all duration-200 hover:bg-blue-700 active:scale-[0.98] disabled:bg-gray-300 disabled:cursor-not-allowed disabled:active:scale-100"
          >
            {status === 'loading' ? 'Sending...' : 'Send Email'}
          </button>
        </form>

        {status === 'success' && (
          <div className="mt-6 p-3.5 rounded-lg text-sm text-center font-medium bg-green-50 text-green-700 border border-green-200">
            ✅ Email sent successfully!
          </div>
        )}
        
        {status === 'error' && (
          <div className="mt-6 p-3.5 rounded-lg text-sm text-center font-medium bg-red-50 text-red-700 border border-red-200">
            ❌ {errorMessage}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
