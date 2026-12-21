import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { FileInput, useFileDrop, type FileRejection } from '../../../src/components/FileInput'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { FileInputPlayground } from './FileInputPlayground'

const heroCode = `<Field label="Resume" description="PDF or Word document, up to 5 MB">
  <FileInput accept=".pdf,.docx" maxSize={5_000_000} />
</Field>`

const dropzoneCode = `<Field label="Photos" description="JPG or PNG, up to 10 MB each">
  <FileInput mode="dropzone" multiple accept="image/*" maxSize={10_000_000} />
</Field>`

const rejectionCode = `const [error, setError] = useState<string>()

<Field label="Avatar options" description="Up to three images, 1 MB each" error={error}>
  <FileInput
    mode="dropzone"
    multiple
    accept="image/*"
    maxSize={1_000_000}
    maxFiles={3}
    onValueChange={() => setError(undefined)}
    onFileReject={(rejections) => setError(rejections[0].message)}
  />
</Field>`

const statesCode = `<Field label="Chosen">
  <FileInput value={files} onValueChange={setFiles} />
</Field>
<Field label="Invalid" error="Attach your signed contract.">
  <FileInput />
</Field>
<Field label="Disabled" disabled>
  <FileInput />
</Field>`

const regionCode = `const { dragging, dropProps } = useFileDrop({
  accept: "image/*",
  onDrop: (accepted, rejected) => {
    setKept(accepted)
    setRefused(rejected)
  },
})

<section
  aria-label="Shared photos"
  data-dragging={dragging || undefined}
  className="flex flex-col gap-2 rounded-md border border-dashed border-surface-border-emphasized p-4 data-dragging:border-input-selected data-dragging:bg-action-ghost-background-hover"
  {...dropProps}
>
  <Text weight="semibold">Drop photos anywhere in here</Text>
  <Text size="sm" color="subtle">Nothing yet</Text>
</section>`

/** A file of a given size, without reading anything from disk, as the stories make them. */
const makeFile = (name: string, bytes: number, type: string) =>
  new File([new Uint8Array(bytes)], name, { type, lastModified: 1 })

/** The States example's chosen file, held as the story's `WithFiles` holds it. */
function Chosen() {
  const [files, setFiles] = useState(() => [
    makeFile('Ada Lovelace — Resume.pdf', 184_000, 'application/pdf'),
  ])
  return <FileInput value={files} onValueChange={setFiles} />
}

/** The Rejection story: a turned-away file's message lands in the Field's error. */
function Rejection() {
  const [error, setError] = useState<string>()
  return (
    <Field label="Avatar options" description="Up to three images, 1 MB each" error={error}>
      <FileInput
        mode="dropzone"
        multiple
        accept="image/*"
        maxSize={1_000_000}
        maxFiles={3}
        onValueChange={() => setError(undefined)}
        onFileReject={(rejections) => setError(rejections[0].message)}
      />
    </Field>
  )
}

/** The AnyRegion story: `useFileDrop` on a region that is not a form control. */
function SharedPhotos() {
  const [kept, setKept] = useState<File[]>([])
  const [refused, setRefused] = useState<FileRejection[]>([])
  const { dragging, dropProps } = useFileDrop({
    accept: 'image/*',
    onDrop: (accepted, rejected) => {
      setKept(accepted)
      setRefused(rejected)
    },
  })
  return (
    <section
      aria-label="Shared photos"
      data-dragging={dragging || undefined}
      className="flex w-96 flex-col gap-2 rounded-md border border-dashed border-surface-border-emphasized p-4 data-dragging:border-input-selected data-dragging:bg-action-ghost-background-hover"
      {...dropProps}
    >
      <Text weight="semibold">Drop photos anywhere in here</Text>
      <Text size="sm" color="subtle">
        {kept.length ? `Kept ${kept.map((f) => f.name).join(', ')}` : 'Nothing yet'}
      </Text>
      {refused.map((r) => (
        <Text key={r.file.name} size="sm" className="text-content-danger">
          {r.message}
        </Text>
      ))}
    </section>
  )
}

/** The tokens the box, the dropzone and the file rows paint with (`FileInput/styles.ts`). */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Placeholder',
    foreground: 'content-subtle',
    background: 'input-background',
    against: 'The italic “Choose file” on the field’s fill.',
  },
  {
    part: 'File names',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'The chosen names in the field, and the dropzone’s prompt, on the fill.',
  },
  {
    part: 'Upload icon',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'The field’s upload icon on the fill.',
    minimum: 3,
  },
  {
    part: 'Dropzone icon',
    foreground: 'content-subtle',
    background: 'input-background',
    against: 'The dropzone’s larger upload icon on the fill.',
    minimum: 3,
  },
  {
    part: 'File row',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'A chosen file’s name in the list under a dropzone.',
  },
  {
    part: 'File size',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against: 'Its size, beside the name.',
  },
  {
    part: 'Border on Canvas',
    foreground: 'input-border',
    background: 'surface-canvas',
    against: 'The box’s edge, solid or dashed, which identifies the control, on the page.',
    minimum: 3,
  },
  {
    part: 'Dragging border',
    foreground: 'input-selected',
    background: 'surface-canvas',
    against: 'The dropzone’s edge while a file is held over it.',
    minimum: 3,
  },
  {
    part: 'Invalid border',
    foreground: 'feedback-danger-highlight',
    background: 'surface-canvas',
    against: 'The invalid edge on the page.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'The outer ring on the page.',
    minimum: 3,
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-fileinput--input"
          code={heroCode}
          description="The compact field in a Field, whose sub-label states the limits before anyone picks a file."
          preview={
            <div className="w-80">
              <Field label="Resume" description="PDF or Word document, up to 5 MB">
                <FileInput accept=".pdf,.docx" maxSize={5_000_000} />
              </Field>
            </div>
          }
        />,
        <ComponentUsage key="usage" name="FileInput" registry="file-input">
          FileInput chooses a file from the person’s device, by browsing or by dropping it. Use the
          compact field when a file is one answer among many, and the dropzone when files are the
          main task. It is a real file input, so a form submits the files with no extra code. For a
          page region that takes dropped files but is not a form control, use{' '}
          <Code>useFileDrop</Code> from the same import. For typed text, use Input.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-dropzone"
              title="FileInput — Dropzone"
              subtitle="Drop or browse, with the files listed"
            >
              <ExampleCard
                storybook="components-fileinput--dropzone"
                code={dropzoneCode}
                description="A dashed area that also takes files dragged onto it. Each chosen file gets a row with its size and its own remove button."
                preview={
                  <div className="w-96">
                    <Field label="Photos" description="JPG or PNG, up to 10 MB each">
                      <FileInput mode="dropzone" multiple accept="image/*" maxSize={10_000_000} />
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-rejection"
              title="FileInput — Rejection"
              subtitle="Say which file and which limit"
            >
              <ExampleCard
                storybook="components-fileinput--rejection"
                code={rejectionCode}
                description={
                  <>
                    <Code>accept</Code>, <Code>maxSize</Code> and <Code>maxFiles</Code> turn files
                    away, and <Code>onFileReject</Code> hands each back with a message. Showing it
                    is the Field’s job: set its <Code>error</Code>, and clear it on the next choice.
                  </>
                }
                preview={
                  <div className="w-96">
                    <Rejection />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-states"
              title="FileInput — States"
              subtitle="Chosen, invalid and disabled"
            >
              <ExampleCard
                storybook="components-fileinput--states"
                code={statesCode}
                description="A chosen file shows its name and a button to clear it. Validity and disabled are set on the Field and reach the input."
                preview={
                  <div className="flex w-80 flex-col gap-6">
                    <Field label="Chosen">
                      <Chosen />
                    </Field>
                    <Field label="Invalid" error="Attach your signed contract.">
                      <FileInput />
                    </Field>
                    <Field label="Disabled" disabled>
                      <FileInput />
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-use-file-drop"
              title="useFileDrop — Any region"
              subtitle="A drop target that is not a form control"
            >
              <ExampleCard
                storybook="components-fileinput--any-region"
                code={regionCode}
                description="The dropzone’s drag half on its own, for an asset grid or a thread. It screens with the same rules and draws nothing: paint data-dragging with the dropzone’s pair. It is pointer only, so give the region a button that opens a picker too."
                preview={<SharedPhotos />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>Two more exports come with FileInput.</Text>
          <TwoColumns
            label="Parts"
            head={['Export', 'What it does']}
            first={180}
            rows={[
              [
                'useFileDrop',
                <>
                  Makes any element a drop target for files. Takes <Code>accept</Code>,{' '}
                  <Code>maxSize</Code>, <Code>maxFiles</Code>, <Code>multiple</Code> (true by
                  default here), <Code>disabled</Code> and <Code>onDrop(accepted, rejected)</Code>,
                  called on every drop. Returns <Code>dragging</Code> and <Code>dropProps</Code> to
                  spread on the element. Only drags carrying files count.
                </>,
              ],
              [
                'formatFileSize',
                <>
                  A size in bytes as the file rows write it, in decimal units: <Code>2.4 MB</Code>,{' '}
                  <Code>184 kB</Code>. For a sub-label that states a <Code>maxSize</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              [
                'Input',
                'The native file input, visually hidden but focusable and read by screen readers. A click anywhere on the box opens its picker.',
              ],
              [
                'Box',
                'Input’s box at 32px, with an upload icon, the placeholder or the chosen names, and a button to clear them.',
              ],
              [
                'Dropzone',
                'The same box, dashed and stacked, with a larger icon and a prompt. It takes dropped files and shows a drag state.',
              ],
              [
                'File row',
                'Under a dropzone, one per chosen file: an icon, the name, the size and a remove button.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/FileInput/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Set the accepted file types, so the picker only offers files that can be used.',
            },
            {
              kind: 'do',
              text: 'State the limits in the sub label (formats, size, how many) before anyone picks a file.',
            },
            {
              kind: 'do',
              text: 'Use the dropzone when files are the main task, and the compact field when a file is one answer among many.',
            },
            {
              kind: 'do',
              text: 'When a file is turned away, say which one and which limit it broke in the validation message.',
            },
            { kind: 'do', text: 'Let each chosen file be removed on its own.' },
            {
              kind: 'dont',
              text: 'Don’t hide the label. A file button with no name doesn’t tell a screen reader user what to choose.',
            },
            {
              kind: 'dont',
              text: 'Don’t drop a rejected file silently. A file that vanishes without a message reads as a broken control.',
            },
            {
              kind: 'dont',
              text: 'Don’t use it to choose a folder; only files are supported.',
            },
            {
              kind: 'dont',
              text: 'Don’t wrap a disabled File Input in a Tooltip to explain why. Disabled controls never get the hover, so say it in the sub label.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            The control is a native <Code>{'<input type="file">'}</Code>, so the browser handles its
            keys. Dropping is pointer only; the picker is the keyboard route to the same thing.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              [
                'Tab',
                'Moves focus to the input, which rings the box, then to each remove button. A disabled file input is skipped.',
              ],
              ['Enter or Space', 'On the input, opens the system file picker.'],
              [
                'Enter or Space on a button',
                'On a remove or clear button, removes the file and puts focus back on the input.',
              ],
            ]}
            first={180}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Role',
                'The browser’s own file button, with the file it holds or none. It is hidden only visually, never from assistive technology.',
              ],
              [
                'Name',
                <>
                  The Field’s label, through its <Code>htmlFor</Code>, or <Code>aria-label</Code>{' '}
                  when it stands alone.
                </>,
              ],
              [
                'Description',
                <>
                  A Field’s sub-label and validation message, including a rejection’s message once
                  you set it as the <Code>error</Code>, through <Code>aria-describedby</Code>.
                </>,
              ],
              [
                'Chosen files',
                <>
                  Under a dropzone, a list named “Chosen file” or “Chosen files”. Each remove button
                  is named “Remove” and the file’s name; the field’s clear button is “Clear files”
                  with <Code>multiple</Code>.
                </>,
              ],
              [
                'Invalid',
                <>
                  <Code>aria-invalid</Code>, from the <Code>invalid</Code> prop or from the Field
                  around it.
                </>,
              ],
              [
                'Disabled',
                <>
                  The native disabled attribute on the input, announced as unavailable and skipped
                  by Tab. The <Code>disabled</Code> prop disables the remove buttons too; a disabled
                  Field reaches the input only.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens the field, the dropzone and the file rows paint with, in
            both themes, at this page’s neutral ramp. Text needs 4.5:1; borders, icons and the focus
            ring need 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). Disabled fields are exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** FileInput and useFileDrop, one page, in the template of Button's three frames. */
export function FileInputPage() {
  return (
    <ComponentPage
      title="FileInput"
      source="src/components/FileInput"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <FileInputPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
