import { useMemo, useState } from 'react'

interface BrandInputProps {
  value: string
  onChange: (value: string) => void
  suggestions: string[]
}

// ドロップダウンで「新しいブランドを入力」を選んだときの値
const NEW_BRAND = '__new_brand__'

export function BrandInput({ value, onChange, suggestions }: BrandInputProps) {
  // 大文字・小文字を区別せずに並べる（AmiAmi と apres jour が近くに並ぶ）
  const brands = useMemo(
    () =>
      [...suggestions].sort((a, b) =>
        a.localeCompare(b, 'ja', { sensitivity: 'base', numeric: true }),
      ),
    [suggestions],
  )
  const [typingNew, setTypingNew] = useState(false)

  // 一覧にないブランドが入っているときも、入力欄を出す
  const showInput = typingNew || (value !== '' && !brands.includes(value))

  const handleSelect = (selected: string) => {
    if (selected === NEW_BRAND) {
      setTypingNew(true)
      onChange('')
      return
    }
    setTypingNew(false)
    onChange(selected)
  }

  const backToList = () => {
    setTypingNew(false)
    onChange('')
  }

  return (
    <div className="flex flex-col gap-1.5">
      {brands.length > 0 && (
        <select
          value={showInput ? NEW_BRAND : value}
          onChange={(e) => handleSelect(e.target.value)}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 focus:border-indigo-500 focus:outline-none"
        >
          <option value="">ブランドを選ぶ（なしでもOK）</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
          <option value={NEW_BRAND}>＋ 新しいブランドを入力</option>
        </select>
      )}
      {(showInput || brands.length === 0) && (
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="ブランド名を入力"
            autoFocus={typingNew}
            className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
          {brands.length > 0 && (
            <button
              type="button"
              onClick={backToList}
              className="shrink-0 text-xs text-indigo-600 hover:underline"
            >
              一覧から選ぶ
            </button>
          )}
        </div>
      )}
    </div>
  )
}
