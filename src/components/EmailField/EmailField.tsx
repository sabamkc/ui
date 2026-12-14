import { TextField, type TextFieldProps } from '../TextField/TextField'

export type EmailFieldProps = Omit<TextFieldProps, 'type'>

/** A TextField for an email address. Browsers show an email keyboard and check the format. */
export function EmailField(props: EmailFieldProps) {
  return <TextField {...props} type="email" />
}
