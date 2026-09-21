import { useTheme } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { MdClose, MdSearch } from 'react-icons/md'
import { useAppContext } from '../../hooks/useAppContext'
import { FlexCenter } from '../utils/FlexCenter'
import InputButton from '../shared/buttons/InputButton'
import IconButton from '../shared/buttons/IconButton'

type SearchFormValues = {
  query: string
}

const SearchContainer = () => {
  const { state, setSearchInactive } = useAppContext()
  const { register, handleSubmit } = useForm<SearchFormValues>({
    defaultValues: {
      query: ''
    },
    mode: 'all'
  })
  const { palette } = useTheme()
  const navigate = useNavigate()
  const onSubmit = async ({ query }: SearchFormValues) => {
    const trimmedQuery = query.trim()
    setSearchInactive()
    navigate('/search-results', {
      state: {
        query: trimmedQuery,
      }
    })
  }
  return state.search && 
    <FlexCenter component='aside' id='search-container' style={{
      alignSelf:'center',
      position: 'absolute',
      top:'1rem',
      gap: '0.5rem',
      maxWidth:'80%',
      padding: '0.5rem',
      borderRadius: '6px',
      backgroundColor: palette.background.default,
      animation: 'search-pop 0.32s forwards ease-out'
    }}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" placeholder='Search' {
          ...register('query', {
            required: { value: true, message: 'Please enter a username' },
            minLength: { value: 2, message: 'Username must be at least 2 characters' },
            maxLength: { value: 16, message: 'Username must be no more than 16 characters' },
            pattern: {
              value: /^(?=[\w.-])(?:[\d_.-]*[a-zA-Z])[\w.-]*$/,
              message: 'Usernames must contain at least one letter, and can only contain letters, numbers, and _ . -',
            },
          })
        } />
        <InputButton sx={{
          top: '0.5rem',
          right: '0.5rem',
          bottom: '0.5rem',
          marginRight: '2.5rem',
        }} onClick={handleSubmit(onSubmit)}>
          <MdSearch />
        </InputButton>
      </form>
      <IconButton onClick={() => setSearchInactive()}>
        <MdClose fontSize='16px' />
      </IconButton>
    </FlexCenter>
}

export default SearchContainer