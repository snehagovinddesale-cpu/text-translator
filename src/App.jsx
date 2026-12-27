
import { useState } from 'react'

function App() {
  const [inputText, setInputText] = useState('')
  const [language, setLanguage] = useState('Hindi')
  const [translatedText, setTranslatedText] = useState('')
  const [loading, setLoading] = useState(false)

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      alert('Please enter some text first!')
      return
    }

    const languageCodes = {
      Hindi: 'hi',
      Marathi: 'mr',
      French: 'fr',
      Spanish: 'es',
      German: 'de',
      Japanese: 'ja'
    }

    setLoading(true)
    setTranslatedText('')

    try {
      const response = await fetch(
        'https://google-api31.p.rapidapi.com/gtranslate',
        {
          method: 'POST',
          headers: {
            'x-rapidapi-key': import.meta.env.VITE_RAPIDAPI_KEY,
            'x-rapidapi-host': import.meta.env.VITE_RAPIDAPI_HOST,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            text: inputText,
            to: languageCodes[language],
            from_lang: 'en'
          })
        }
      )

      if (!response.ok) {
        throw new Error('Translation request failed')
      }

      const result = await response.json()

      console.log('API Response:', result)

      setTranslatedText(
        result.translated_text || JSON.stringify(result)
      )

    } catch (error) {
      console.error(error)
      setTranslatedText('Translation failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setInputText('')
    setTranslatedText('')
    setLanguage('Hindi')
  }

  return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-purple-700 text-center">
          Text Translator
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Translate your words into your favourite language.
        </p>

        <div className="mt-8">
          <label className="block text-gray-700 font-medium mb-2">
            Enter English Text
          </label>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your text here..."
            className="w-full h-32 border border-purple-200 rounded-lg p-4 outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <div className="mt-5">
          <label className="block text-gray-700 font-medium mb-2">
            Translate To
          </label>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full border border-purple-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400"
          >
            <option value="Hindi">Hindi</option>
            <option value="Marathi">Marathi</option>
            <option value="French">French</option>
            <option value="Spanish">Spanish</option>
            <option value="German">German</option>
            <option value="Japanese">Japanese</option>
          </select>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleTranslate}
            disabled={loading}
            className="flex-1 bg-purple-600 text-white font-semibold py-3 rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
          >
            {loading ? 'Translating...' : 'Translate'}
          </button>

          <button
            onClick={handleClear}
            className="flex-1 bg-gray-100 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-200 transition"
          >
            Clear
          </button>
        </div>

        <div className="mt-6">
          <label className="block text-gray-700 font-medium mb-2">
            Translated Text
          </label>

          <div className="w-full min-h-28 border border-purple-200 rounded-lg p-4 bg-purple-50 text-gray-700">
            {translatedText || 'Your translation will appear here...'}
          </div>
        </div>

      </div>
    </div>
  )
}

export default App
