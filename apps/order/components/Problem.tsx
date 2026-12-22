import { Text } from 'yet-another-design-system'

/** What is missing from a group of choices, in the words and look of a Field's error. */
export function Problem({ id, children }: { id: string; children: string }) {
  return (
    <Text size="sm" role="alert" id={id} className="text-content-danger italic">
      {children}
    </Text>
  )
}
