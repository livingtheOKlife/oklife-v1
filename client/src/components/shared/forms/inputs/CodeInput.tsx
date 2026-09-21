import { FormControl } from '@mui/material'
import { useRef } from 'react'
import type { FieldErrors } from 'react-hook-form'

type FormValues = {
  code: string
}

type Props = {
  value: string
  errors: FieldErrors<FormValues>
  onChange: (value: string) => void
}

const CodeInput = ({ value, errors, onChange }: Props) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const digits = Array.from({ length: 6 }, (_, i) => value[i] ?? '')
  const handleChange = (i: number, inputValue: string) => {
    if (inputValue.length > 1) {
      const pastedCode = inputValue.replace(/\D/g, '').slice(0, 6)
      onChange(pastedCode)
      const focusIndex = Math.min(pastedCode.length, 5)
      inputRefs.current[focusIndex]?.focus()
      return
    }
    if (inputValue && !/^\d$/.test(inputValue)) {
      return
    }
    const newCode = [...digits]
    newCode[i] = inputValue
    onChange(newCode.join(''))
    if (inputValue && i < 5) {
      inputRefs.current[i + 1]?.focus()
    }
  }
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pastedCode = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!pastedCode) {
      return
    }
    onChange(pastedCode)
    const focusIndex = Math.min(pastedCode.length, 5)
    inputRefs.current[focusIndex]?.focus()
  }
  const handleKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      inputRefs.current[i - 1]?.focus()
    }
  }
  return (
    <FormControl component="div" sx={{
      flexDirection: 'row',
      width: '90%',
      gap: '0.5rem'
    }}>
      {
        digits.map((digit, i) => (
          <input
            key={i}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            ref={(el) => {
              inputRefs.current[i] = el
            }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              fontSize: '24px',
              width: '100%',
              textAlign: 'center'
            }}
            onChange={(e) => handleChange(i, e.target.value)}
            onPaste={handlePaste}
            onKeyDown={(e) =>handleKeyDown(i, e)} />
        ))
      }
      {
        errors.code && (
          <span>{errors.code.message}</span>
        )
      }
    </FormControl>
  )
}

export default CodeInput