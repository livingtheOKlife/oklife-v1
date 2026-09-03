type Props = {
  onSubmit: () => void
  children: React.ReactNode
}

const FormWidget = (props: Props) => {
  return (
    <form onSubmit={props.onSubmit} style={{
      alignSelf: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1rem',
      width: '100%',
      maxWidth: '444px',
      padding: '0 1rem 1.5rem 1rem',
    }}>
      {props.children}
    </form>
  )
}

export default FormWidget