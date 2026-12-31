import { Link } from 'react-router-dom'

const rows = [
  ['Codebase', 'Two: usually Kotlin and Swift', 'Mostly shared'],
  ['Team', 'Android and iOS skills', 'One team, with some native knowledge'],
  ['Performance', 'The highest available', 'Good for most business apps'],
  ['New OS features', 'Available straight away', 'May need a native module or a wait'],
  ['Look and feel', 'Follows each platform by default', 'Consistent, with platform touches added'],
  ['Upkeep', 'Every change made twice', 'Most changes made once, plus framework upgrades'],
]

export default function Body() {
  return <>
    <p><strong>For most business apps, cross-platform development is the better starting point, because one team can serve Android and iOS from a shared codebase. Go native when performance, hardware access or platform-specific behaviour is the point of the app.</strong></p>

    <h2>What the terms mean</h2>
    <p>A <strong>native</strong> app is written separately for each platform with its own tools. A <strong>cross-platform</strong> app shares most of its code. With React Native, for example, the interface is written once in React and displayed using the platform’s own components.</p>

    <h2>How they compare</h2>
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Comparison table">
      <table>
        <thead><tr><th scope="col">Factor</th><th scope="col">Native</th><th scope="col">Cross-platform</th></tr></thead>
        <tbody>{rows.map(([a, b, c]) => <tr key={a}><td><strong>{a}</strong></td><td>{b}</td><td>{c}</td></tr>)}</tbody>
      </table>
    </div>
    <p>The line is not absolute. React Native apps can include native code where they need it, and Kotlin Multiplatform lets native teams share business logic while keeping separate interfaces.</p>

    <h2>Choose native if</h2>
    <ul>
      <li>the app is built around real-time graphics, audio or video processing;</li>
      <li>it relies on Bluetooth devices, background location or other deep hardware access;</li>
      <li>you only need one platform for the foreseeable future.</li>
    </ul>

    <h2>Choose cross-platform if</h2>
    <ul>
      <li>the app is mainly accounts, lists, forms, bookings, content or chat;</li>
      <li>Android and iOS users matter equally;</li>
      <li>your web team already works in React and could share knowledge.</li>
    </ul>

    <h2>Do you need an app?</h2>
    <p>Ask how often the same person will come back. If it is a few times a year, a fast mobile website serves them better: nothing to install, and people can find it through search. An app makes sense for frequent use, notifications, offline work or the camera.</p>

    <h2>Costs people forget</h2>
    <ul>
      <li><strong>Yearly updates.</strong> Google Play requires apps to target recent Android versions, and both stores revise their rules.</li>
      <li><strong>Store review.</strong> Apple’s guidelines cover privacy, payments and minimum functionality. Read them before design begins.</li>
      <li><strong>The server side.</strong> Accounts, notifications and an admin area are often half the work.</li>
    </ul>
    <p>Our <Link to="/services/mobile-app-development">mobile app development</Link> page describes how we test the need before building.</p>
  </>
}
export const sources = [
  ['React Native documentation: native platform', 'React Native', 'https://reactnative.dev/docs/native-platform'],
  ['Kotlin Multiplatform', 'Android Developers', 'https://developer.android.com/kotlin/multiplatform'],
  ['Target API level requirements for Google Play apps', 'Google Play', 'https://support.google.com/googleplay/android-developer/answer/11926878'],
  ['App Review Guidelines', 'Apple', 'https://developer.apple.com/app-store/review/guidelines/'],
]
