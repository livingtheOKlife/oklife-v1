import { MdVerified } from 'react-icons/md'
import MainContainer from '../components/layout/MainContainer'
import FormButton from '../components/shared/forms/FormButton'
import { FormControl } from '../components/shared/forms/FormControl'
import FormWidget from '../components/shared/forms/FormWidget'
import { Box, useTheme } from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import type { AuthStateType } from '../store'
import { useEffect, useRef, useState } from 'react'
import { useAppContext } from '../hooks/useAppContext'
import { useResendVerificationEmailMutation, useVerifyEmailMutation } from '../api/authApiSlice'
import { setCredentials } from '../api/authSlice'
import Spinner from '../components/shared/Spinner'

const VerifyEmailPage = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  useEffect(() => {
    if (!userInfo) {
      navigate('/sign-in')
    }
  }, [navigate, userInfo])
  const { setAlertActive } = useAppContext()
  const { palette } = useTheme()
  const [ code, setCode ] = useState(['', '', '', '', '', ''])
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const [ resend ] = useResendVerificationEmailMutation()
  const [ verify, { isLoading } ] = useVerifyEmailMutation()
  const onChange = (i:number, value:string) => {
    const newCode = [...code]
    if(value.length > 1) {
      const pastedCode = value.slice(0, 6).split('')
      for (let x = 0; x < 6; x++) {
        newCode[x] = pastedCode[x] || ''
      }
      setCode(newCode)
      const lastFilledIndex = newCode.findLastIndex((digit) => digit !== '')
      const focusIndex = lastFilledIndex < 5 ? lastFilledIndex + 1 : 5
      inputRefs.current[focusIndex]?.focus()
    } else {
      newCode[i] = value
      setCode(newCode)
      if (value && 1 < 5) {
        inputRefs.current[i + 1]?.focus()
      }
    }
  }
  const onKeyDown = (i: number, e:React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[i] && i > 0) {
      inputRefs.current[i - 1]?.focus()
    }
  }
  const onSubmit = async () => {
    const token = code.join('')
    try {
      const res = await verify({ email: userInfo.user.email, token }).unwrap()
      dispatch(setCredentials({...res}))
      setAlertActive('Email verified successfully', 'success')
      navigate('/')
    } catch (error: unknown) {
      const err = error as {
        data: {
          message: string
        }
      }
      setAlertActive(err.data.message, 'error')
    }
  }
  const onResend = async (e:React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    try {
      const res = await resend({ email: userInfo.user.email }).unwrap()
      dispatch(setCredentials({...res}))
      setAlertActive('A new code has been sent to your email', 'success')
      navigate('/verify-email')
    } catch (error: unknown) {
      const err = error as {
        data: {
          message: string
        }
      }
      setAlertActive(err.data.message, 'error')
    }
  }
  useEffect(() => {
    if (code.every((digit) => digit !== '')) {
      onSubmit()
    }
  }, [code])
  return (
    <MainContainer>
      <FormWidget onSubmit={onSubmit}>
        <FormControl component='div' sx={{
          textAlign: 'center'
        }}>
          <h2>Email Verification</h2>
          <span style={{
            alignSelf: 'center',
            maxWidth: '280px'
          }}>We have sent you an email with a 6 digit code. Enter your code below to verify your email address...</span>
        </FormControl>
        <FormControl component='div' sx={{
          flexDirection: 'row',
          gap: '0.5rem'
        }}>
          {
						code.map((digit, i) => (
							<input
                type='number'
								key={i}
								ref={(el) => {inputRefs.current[i] = el}}
								maxLength={6}
								value={digit}
                style={{ display: 'flex', justifyContent: 'center', fontSize: '24px' }}
								onChange={(e) => onChange(i, e.target.value)}
								onKeyDown={(e) => onKeyDown(i, e)}
							/>
						))
					}
        </FormControl>
        <FormControl component='div'>
          {
            isLoading ? <Spinner /> 
            : <FormButton>
                <MdVerified fontSize={'1rem'} />
                <span>Verify email</span>
              </FormButton>
          }
        </FormControl>
        <FormControl component='div' sx={{
          textAlign: 'center'
        }}>
          <span>You didn't receive a code?</span>
          <span style={{
            margin: '0.25rem auto',
            color: palette.primary.main,
            cursor: 'pointer'
          }} onClick={onResend}>Resend code</span>
        </FormControl>
        <FormControl component='div' sx={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <Box component='div' style={{
            height: '1px',
            width: '100%',
            margin: '2px 0 0 1rem',
            backgroundColor: palette.grey[500]
          }}></Box>
          <span>or</span>
          <Box component='div' style={{
            height: '1px',
            width: '100%',
            margin: '2px 1rem 0 0',
            backgroundColor: palette.grey[500]
          }}></Box>
        </FormControl>
        <FormControl component='div' sx={{
          textAlign: 'center'
        }}>
          <span>You can always verify your email later...</span>
          <Link to='/' style={{
            margin: '0.25rem auto',
            color: palette.primary.main,
            cursor: 'pointer'
          }}>Continue to home</Link>
        </FormControl>
      </FormWidget>
    </MainContainer>
  )
}

export default VerifyEmailPage