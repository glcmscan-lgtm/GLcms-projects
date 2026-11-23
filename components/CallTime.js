'use client'

// "Good day or time to call" on the enquiry form (asked by Isabel, Nov 23, 2026).
// Optional. Families tick days and times, and can add a note.
// Field names are exact so each shows as its own line in the Web3Forms email,
// and the Zapier lead feed reads them into the tracker and Isabel's alert.
export const CALL_DAYS_FIELD = 'Good days to call'
export const CALL_TIMES_FIELD = 'Good times to call'
export const CALL_NOTE_FIELD = 'Call time note'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const TIMES = ['Morning', 'Afternoon', 'Evening']

// The Web3Forms payload lines. FormData keeps every ticked box, so read them with getAll.
export function callTimePayload(formData) {
  const days = formData.getAll(CALL_DAYS_FIELD).join(', ')
  const times = formData.getAll(CALL_TIMES_FIELD).join(', ')
  const note = String(formData.get(CALL_NOTE_FIELD) || '').trim()
  return {
    [CALL_DAYS_FIELD]: days || 'Not specified',
    [CALL_TIMES_FIELD]: times || 'Not specified',
    [CALL_NOTE_FIELD]: note || 'None',
  }
}

function Chip({ name, value }) {
  return (
    <label className="cursor-pointer">
      <input type="checkbox" name={name} value={value} className="peer sr-only" />
      <span className="inline-block rounded-full border border-ink/10 bg-white px-4 py-2 text-[0.88rem] text-ink transition peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-brand/12">
        {value}
      </span>
    </label>
  )
}

export default function CallTimeField({ fieldClass }) {
  return (
    <fieldset className="block sm:col-span-2">
      <legend className="mb-2 block text-[0.82rem] font-bold text-ink">
        Good day or time to call you? <span className="font-normal text-ink-400">(optional)</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {DAYS.map((d) => (
          <Chip key={d} name={CALL_DAYS_FIELD} value={d} />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {TIMES.map((t) => (
          <Chip key={t} name={CALL_TIMES_FIELD} value={t} />
        ))}
      </div>
      <input
        name={CALL_NOTE_FIELD}
        type="text"
        placeholder="Anything else? e.g. after 5:30 on weekdays"
        className={`${fieldClass} mt-3`}
      />
    </fieldset>
  )
}
