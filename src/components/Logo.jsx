import { Link } from 'react-router-dom'

/** Mark and wordmark side by side. The files are cut from the official logo (see scripts/images.mjs). */
export default function Logo() {
  return (
    <Link to="/" aria-label="Youpeak Tech home" className="inline-flex shrink-0 items-center gap-2.5">
      <img src="/brand/mark.webp" alt="" width="161" height="112" className="h-9 w-auto sm:h-10" />
      <img src="/brand/wordmark-dark.webp" alt="YouPeak Technologies" width="531" height="48" className="h-[15px] w-auto sm:h-[17px]" />
    </Link>
  )
}
