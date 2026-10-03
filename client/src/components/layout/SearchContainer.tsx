import { useTheme } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { MdClose, MdSearch } from 'react-icons/md'
import { useAppContext } from '../../hooks/useAppContext'
import { FlexCenter } from '../utils/FlexCenter'
import InputButton from '../shared/buttons/InputButton'
import IconButton from '../shared/buttons/IconButton'
/**
 * Represents the values submitted by the search form.
 *
 * @property {string} query - Username search query entered by the user.
 */
type SearchFormValues = {
  query: string
}
/**
 * Renders the application's user search interface.
 *
 * The search container is displayed only while the search state is active.
 * It provides a controlled search form with validation for username
 * queries and navigates to the search results page after a valid
 * submission.
 *
 * Leading and trailing whitespace is removed from the submitted query
 * before navigation. The search interface can also be dismissed without
 * submitting by using the close button.
 *
 * Search input validation requires a username between 2 and 16 characters
 * that contains at least one letter and otherwise consists of letters,
 * numbers, underscores, periods, or hyphens.
 *
 * @returns {JSX.Element | false} The search interface when search mode is
 * active, or `false` when search mode is inactive.
 *
 * @example
 * <SearchContainer />
 */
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
/**
 * Handles submission of the user search form.
 *
 * Trims whitespace from the submitted query, deactivates the search
 * interface, and navigates to the search results route while passing
 * the sanitized query through React Router location state.
 *
 * @param {SearchFormValues} data - Validated search form values.
 * @returns {Promise<void>} A promise that resolves after the search
 * navigation has been initiated.
 */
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
      backgroundColor: palette.card.light,
      boxShadow: 'rgba(0, 0, 0, 0.16) 0px 8px 24px',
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