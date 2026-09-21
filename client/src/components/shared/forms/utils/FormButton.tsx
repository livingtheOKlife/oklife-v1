import Button from '../../buttons/Button'

type Props = {
  children: React.ReactNode
  isLoading: boolean
}

const FormButton = (props: Props) => {
  return (
    <Button type='submit' isLoading={props.isLoading}>
      {props.children}
    </Button>
  )
}

export default FormButton