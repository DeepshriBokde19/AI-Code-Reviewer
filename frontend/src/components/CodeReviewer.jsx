
import { useState } from 'react'
import { useNavigate } from "react-router-dom";
import Markdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import ReviewHistory from "./ReviewHistory";
import 'highlight.js/styles/github-dark.css'
import axios from 'axios'
import '../App.css'

const sampleCode = `function calculateTotal(items) {
  let total = 0

  for (let i = 0; i < items.length; i++) {
    total = total + items[i].price
  }

  return total
}`

function App() {
  const [code, setCode] = useState(sampleCode)
  const [review, setReview] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

    const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  async function reviewCode() {
    if (!code.trim()) {
      setError('Please enter some code first.')
      return
    }

    try {
      setLoading(true)
      setError('')
      setReview('')

      
const response = await axios.post(
  "https://ai-code-reviewer-w203.onrender.com/ai/get-response",
  { code }
);

const reviewText =
  typeof response.data === "string"
    ? response.data
    : JSON.stringify(response.data, null, 2);

setReview(reviewText);

// Save review in MongoDB
const token = localStorage.getItem("token");

await axios.post(
  `${import.meta.env.VITE_API_URL}/api/reviews/save`,
  {
    code,
    review: reviewText
  },
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

    } catch (err) {
      console.error(err)
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        'Unable to connect to AI. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  function loadSample() {
    setCode(sampleCode)
    setReview('')
    setError('')
  }

  function clearCode() {
    setCode('')
    setReview('')
    setError('')
  }

  return (
    <div className="min-h-screen bg-[#0B1716] text-[#E9DFC9]">
      <header className="sticky top-0 z-20 flex h-[78px] items-center justify-between border-b border-[#293D35] bg-[#0B1716]/95 px-5 backdrop-blur-md sm:px-8 lg:px-[6%]">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-[13px] bg-gradient-to-br from-[#F17C65] to-[#D7B98E] font-['Space_Grotesk'] text-lg font-bold text-white shadow-lg shadow-[#F17C65]/15">
            AI
          </div>
          <div>
            <h2 className="font-['Space_Grotesk'] text-xl font-bold tracking-tight">
              Code<span className="text-[#E9B98F]">Lens</span>
            </h2>
            <p className="mt-0.5 text-[9px] tracking-[1.7px] text-[#87958D]">
              INTELLIGENT CODE REVIEWER
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#A4B0A8]">
          <span className="h-2 w-2 rounded-full bg-[#42D69A] shadow-[0_0_12px_#42D69A]" />
          <span className="hidden sm:inline">AI Engine Ready</span>
          <span className="ml-2 rounded border border-[#53685B] bg-[#293B35] px-2 py-1 text-[10px] font-bold text-[#F3B39F]">
            BETA
          </span>
          <button
  onClick={handleLogout}
  className="ml-3 rounded-lg border border-[#E18C70] px-3 py-2 text-xs font-semibold text-[#F0B49B] transition hover:bg-[#E18C70] hover:text-white"
>
  Logout
</button>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 pb-7 pt-9 sm:px-6 lg:px-[5%] lg:pt-12">
        <section className="mb-8 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 text-[10px] font-bold tracking-[2px] text-[#E7A98F]">
              DEVELOPER WORKSPACE
            </div>
            <h1 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Review your code with <span className="bg-gradient-to-r from-[#F17C65] to-[#D7C5A3] bg-clip-text text-transparent">AI.</span>
            </h1>
            <p className="mt-3 max-w-xl text-[13px] leading-7 text-[#8C9A92]">
              Find bugs, improve performance and write cleaner code
              with your AI-powered coding assistant.
            </p>
          </div>
          <div className="rounded-full border border-[#40544A] bg-[#243B36]/70 px-4 py-2.5 text-[11px] text-[#F0C7A9]">
            <span className="mr-1.5">✦</span> Powered by Gemini AI
          </div>
        </section>

        <section className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
          {/* Code editor */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-[#35483D] bg-[#111A18] shadow-[0_18px_50px_rgba(0,0,0,0.2)]">
            <div className="flex h-[79px] items-center border-b border-[#293D35] px-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="grid h-[38px] w-[38px] place-items-center rounded-[10px] bg-[#263B35] font-mono text-base font-bold text-[#E9B98F]">
                  {'</>'}
                </div>
                <div>
                  <h3 className="text-sm font-bold">Code Editor</h3>
                  <p className="mt-1 text-[11px] text-[#87958D]">Write or paste your code here</p>
                </div>
              </div>
            </div>

            <div className="flex h-11 items-center gap-2 border-b border-[#293D35] bg-[#121C19] px-3 text-[11px] text-[#87958D] sm:px-4">
              <div className="mr-1 flex gap-[5px]">
                <span className="h-2 w-2 rounded-full bg-[#EF6464]" />
                <span className="h-2 w-2 rounded-full bg-[#E8B44E]" />
                <span className="h-2 w-2 rounded-full bg-[#48C98D]" />
              </div>
              <span>code.txt</span>
              <button
                onClick={loadSample}
                className="ml-auto rounded-md px-2 py-1.5 text-[#E9A98E] transition hover:bg-[#293D35] hover:text-white"
              >
                Load Sample
              </button>
              <button
                onClick={clearCode}
                className="rounded-md px-2 py-1.5 text-[#E9A98E] transition hover:bg-[#293D35] hover:text-white"
              >
                Clear
              </button>
            </div>

            <div className="flex h-[355px] overflow-hidden bg-[#0D1714]">
              <div className="w-11 shrink-0 overflow-hidden bg-[#101B17] py-[17px] pr-3 text-right font-mono text-[13px] leading-[23px] text-[#64766B] select-none">
                {code.split('\n').map((_, index) => (
                  <div key={index}>{index + 1}</div>
                ))}
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck="false"
                autoCapitalize="off"
                autoComplete="off"
                placeholder="Paste or write your code here..."
                aria-label="Code editor"
                className="min-w-0 flex-1 resize-none overflow-auto bg-transparent px-3.5 py-[17px] font-mono text-[13px] leading-[23px] text-[#D5DEF3] outline-none placeholder:text-[#596B60] caret-[#F17C65]"
              />
            </div>

            <div className="flex h-9 items-center justify-between border-t border-[#293D35] px-4 text-[10px] text-[#87958D]">
              <span>Auto Detect Language</span>
              <span>{code.split('\n').length} lines · {code.length} characters</span>
            </div>

            <div className="flex min-h-[75px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
              <div className="text-[11px] text-[#8A9A90]">
                <span className="mr-1.5 text-[#53D6A1]">◆</span> Ready for analysis
              </div>
              <button
                onClick={reviewCode}
                disabled={loading}
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#E18C70] to-[#B89A70] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-[#E18C70]/15 transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <span>✦</span>
                    Review Code
                    <span className="text-base">→</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* AI review panel */}
          <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#35483D] bg-[#111A18] shadow-[0_18px_50px_rgba(0,0,0,0.2)]">
            <div className="flex h-[79px] shrink-0 items-center justify-between border-b border-[#293D35] px-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="grid h-[38px] w-[38px] place-items-center rounded-[10px] bg-[#354A40] text-xl text-[#F0B49B]">
                  ✦
                </div>
                <div>
                  <h3 className="text-sm font-bold">AI Code Analysis</h3>
                  <p className="mt-1 text-[11px] text-[#87958D]">Insights and recommendations</p>
                </div>
              </div>
              <span className="rounded-md bg-[#293D35] px-2.5 py-1.5 text-[10px] text-[#EBD3B5]">
                AI POWERED
              </span>
            </div>

            <div className="min-h-[468px] flex-1 overflow-y-auto p-4 sm:p-[22px]">
              {error && (
                <div className="rounded-lg border border-[#744050] bg-[#3B202B] p-3 text-xs text-[#FFB4C0]">
                  <span className="mr-2">⚠</span>
                  {String(error)}
                </div>
              )}

              {loading && (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <div className="grid h-16 w-16 animate-pulse place-items-center rounded-2xl bg-[#35483D] text-3xl text-[#F0B49B]">
                    ✦
                  </div>
                  <h3 className="mt-6 text-lg font-semibold">Analyzing your code</h3>
                  <p className="mt-2 text-xs text-[#87958D]">
                    Our AI is checking bugs, performance and best practices...
                  </p>
                  <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-[#293D35]">
                    <div className="h-full w-2/5 animate-pulse rounded-full bg-gradient-to-r from-[#E18C70] to-[#D7B98E]" />
                  </div>
                </div>
              )}

              {!loading && !review && !error && (
                <div className="flex min-h-[420px] flex-col items-center justify-center px-5 text-center">
                  <div className="relative mb-6 grid h-32 w-32 place-items-center">
                    <div className="absolute inset-2 rounded-full border border-dashed border-[#53675B]" />
                    <div className="absolute inset-5 rounded-full border border-dashed border-[#455D50]" />
                    <div className="z-10 grid h-[76px] w-[76px] place-items-center rounded-[22px] border border-[#71806A] bg-gradient-to-br from-[#35483D] to-[#253B35] font-mono text-2xl font-bold text-[#E9B98F] shadow-[0_0_40px_rgba(128,101,255,0.15)]">
                      {'</>'}
                    </div>
                    <span className="absolute right-2 top-1 text-xl text-[#F0B49B]">✦</span>
                    <span className="absolute bottom-3 left-1 text-lg text-[#F0B49B]">✧</span>
                  </div>
                  <h2 className="font-['Space_Grotesk'] text-lg font-semibold">
                    Your code deserves a second look.
                  </h2>
                  <p className="mt-3 max-w-[340px] text-xs leading-6 text-[#899A90]">
                    Click <strong className="text-[#EBD3B5]">Review Code</strong> to get detailed
                    AI feedback, detect issues and discover improvements.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {['✓ Bug Detection', '✓ Performance', '✓ Best Practices'].map((item) => (
                      <span key={item} className="rounded-full border border-[#40544A] bg-[#1D302B] px-3 py-2 text-[10px] text-[#A8B8AD]">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {!loading && review && (
                <div className="markdown-content text-[13px] leading-7 text-[#D4D9E8] [overflow-wrap:anywhere]">
                  <div className="mb-4 flex items-center gap-2 border-b border-[#293D35] pb-4 text-[11px] font-bold text-[#62D6A3]">
                    <span className="h-2 w-2 rounded-full bg-[#42D69A]" />
                    Review completed
                  </div>
                  <Markdown rehypePlugins={[rehypeHighlight]}>
                    {review}
                  </Markdown>
                </div>
              )}
            </div>

            <div className="flex h-9 shrink-0 items-center justify-between border-t border-[#293D35] px-4 text-[10px] text-[#87958D]">
              <span>✦ Generated by Gemini AI</span>
              <span>CodeLens AI</span>
            </div>
          </div>
        </section>
        <ReviewHistory />

        <footer className="flex flex-col justify-between gap-2 pt-6 text-[10px] text-[#64766B] sm:flex-row">
          <span>© 2026 CodeLens AI</span>
          <span>Built for developers, powered by AI.</span>
        </footer>
      </main>
    </div>
  )
}

export default App
