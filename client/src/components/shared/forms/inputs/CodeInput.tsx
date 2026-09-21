import { FormControl } from '@mui/material'
import { useRef } from 'react'
import type { FieldErrors } from 'react-hook-form'
/**
 * Form values managed by React Hook Form for the verification code input.
 *
 * @property {string} code - The six-digit verification code entered by the user.
 */
type FormValues = {
  code: string
}
/**
 * Props accepted by the {@link CodeInput} component.
 *
 * @property {string} value - The current verification code value.
 * @property {FieldErrors<FormValues>} errors - Validation errors associated with the verification code.
 * @property {(value: string) => void} onChange - Callback invoked whenever the verification code changes.
 */
type Props = {
  value: string
  errors: FieldErrors<FormValues>
  onChange: (value: string) => void
}
/**
 * Renders a six-digit verification code input.
 *
 * Each digit is rendered as an individual input field. The component supports
 * automatic focus movement, numeric-only input, pasting complete verification
 * codes, and moving focus backwards when deleting with Backspace.
 *
 * @param {Props} props - Component properties.
 * @returns {JSX.Element} The verification code input fields and validation error.
 */
const CodeInput = ({ value, errors, onChange }: Props) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
/**
 * Splits the current verification code into six individual digits.
 *
 * Empty positions are represented by an empty string so that the component
 * always renders exactly six input fields.
 */
  const digits = Array.from({ length: 6 }, (_, i) => value[i] ?? '')
/**
 * Handles changes to an individual verification code input.
 *
 * Numeric characters are accepted and focus automatically advances to the
 * next input. When multiple characters are entered, non-numeric characters
 * are removed and the resulting value is limited to six digits.
 *
 * @param {number} i - Index of the input field being changed.
 * @param {string} inputValue - New value entered into the input field.
 */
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
/**
 * Handles pasting a verification code into any of the input fields.
 *
 * Non-numeric characters are removed from the pasted value and the result
 * is limited to six digits before updating the verification code.
 *
 * @param {React.ClipboardEvent<HTMLInputElement>} e - Clipboard paste event.
 */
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
/**
 * Handles keyboard interactions for an individual verification code input.
 *
 * When Backspace is pressed on an empty input, focus moves to the previous
 * input field.
 *
 * @param {number} i - Index of the input field receiving the keyboard event.
 * @param {React.KeyboardEvent<HTMLInputElement>} e - Keyboard event.
 */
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