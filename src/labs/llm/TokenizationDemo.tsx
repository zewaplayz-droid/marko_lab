import { useState, useMemo } from 'react'
import { FeynmanBox } from '@/components/FeynmanBox'

const VOCAB: Record<string, number> = {
  'Ma': 1045,
  'rko': 2891,
  'Lab': 7832,
  'je': 42,
  'inter': 5510,
  'aktiv': 3201,
  'ni': 88,
  'AI': 1523,
  'lab': 4102,
  '.': 13,
}

function tokenize(text: string): { text: string; id: number; isSubword: boolean }[] {
  if (!text.trim()) return []

  const tokens: { text: string; id: number; isSubword: boolean }[] = []
  let i = 0
  const words = text.split(/(\s+)/)

  for (const word of words) {
    if (/^\s+$/.test(word)) continue

    if (VOCAB[word] !== undefined) {
      tokens.push({ text: word, id: VOCAB[word], isSubword: false })
      continue
    }

    let remaining = word
    while (remaining.length > 0) {
      let matched = false
      for (let len = remaining.length; len >= 1; len--) {
        const sub = remaining.slice(0, len)
        if (VOCAB[sub] !== undefined) {
          tokens.push({ text: sub, id: VOCAB[sub], isSubword: len < word.length })
          remaining = remaining.slice(len)
          matched = true
          break
        }
      }
      if (!matched) {
        tokens.push({ text: remaining[0], id: 999 + i, isSubword: true })
        remaining = remaining.slice(1)
      }
      i++
    }
  }

  return tokens
}

export function TokenizationDemo() {
  const [input, setInput] = useState('Marko Lab je interaktivni AI lab.')

  const tokens = useMemo(() => tokenize(input), [input])

  return (
    <div className="demo-panel">
      <h3>🔬 Interaktivni demo — Tokenizacija</h3>

      <FeynmanBox type="simple">
        Unesi tekst ispod i vidi kako se deli na tokene. Svaki token dobija numerički ID iz
        vokabulara modela.
      </FeynmanBox>

      <textarea
        className="input-field"
        rows={3}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Unesi tekst za tokenizaciju..."
      />

      <div style={{ marginTop: '1rem' }}>
        <strong style={{ fontSize: '0.85rem' }}>
          Tokeni ({tokens.length}) — procenjena cena: ~{tokens.length * 0.00002}$
        </strong>
        <div className="token-list">
          {tokens.map((t, i) => (
            <span
              key={`${t.text}-${i}`}
              className={`token-chip ${t.isSubword ? 'token-chip--subword' : ''}`}
              title={`ID: ${t.id}${t.isSubword ? ' (subword)' : ''}`}
            >
              {t.text} <small style={{ opacity: 0.6 }}>#{t.id}</small>
            </span>
          ))}
        </div>
      </div>

      <FeynmanBox type="technical">
        BPE (Byte Pair Encoding) iterativno spaja najčešće parove karaktera u subword tokene.
        Vokabular od ~50k-100k tokena balansira pokrivenost i efikasnost.
      </FeynmanBox>
    </div>
  )
}
