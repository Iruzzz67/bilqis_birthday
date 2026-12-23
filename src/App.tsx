import { Navigate, Route, Routes } from 'react-router'
import { AppShell } from './components/layout/AppShell'
import Cover from './pages/Cover'
import Finale from './pages/Finale'
import Greeting from './pages/Greeting'
import Letter from './pages/Letter'
import Story from './pages/Story'
import Wishes from './pages/Wishes'
import { pages } from './config/pages'

// Urutan route mengikuti config/pages.ts; komponen dipetakan per id.
const pageComponents = {
  cover: Cover,
  greeting: Greeting,
  story: Story,
  letter: Letter,
  wishes: Wishes,
  finale: Finale,
} as const

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        {pages.map(({ id, path }) => {
          const Page = pageComponents[id]
          return <Route key={id} path={path} element={<Page />} />
        })}
        {/* Route tidak dikenal kembali ke Cover. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
