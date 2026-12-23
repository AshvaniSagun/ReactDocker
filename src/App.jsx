import { createElement, lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { MegaMenu } from 'primereact/megamenu'
import 'primereact/resources/themes/lara-light-indigo/theme.css'
import 'primereact/resources/primereact.min.css'
import './App.css'
import useTheme from './components/lightDarkMode/ThemeContext.jsx'

const conceptComponents = [
  { name: 'HolyGrail', path: '/holy-grail', component: lazy(() => import('./components/holyGrail/holyGrail.jsx')), group: 1 },
  { name: 'Form', path: '/form', component: lazy(() => import('./components/formToDoList/form.jsx')), group: 1 },
  { name: 'Accordion', path: '/accordion', component: lazy(() => import('./components/accordion/accordion.jsx')), group: 1 },
  { name: 'Custom Hook', path: '/custom-hook', component: lazy(() => import('./components/customHook/customHookComponent.jsx')), group: 1 },
  { name: 'Counter', path: '/counter', component: lazy(() => import('./components/counter/counter.jsx')), group: 1 },
  { name: 'Fetch Data', path: '/fetch-data', component: lazy(() => import('./components/fetchData/fetchData.jsx')), group: 1 },
  { name: 'DebounceSearch', path: '/debounce-search', component: lazy(() => import('./components/debouncing/debouncing.jsx')), group: 1 },
  { name: 'ParentChildRelation', path: '/parent-child-relationship', component: lazy(() => import('./components/parentChildRelationship/parent.jsx')), group: 1 },
  { name: 'ToggleUsingRef', path: '/toggle-using-ref', component: lazy(() => import('./components/toggleUsingRef/toggleUsingRef.jsx')), group: 1 },
  { name: 'TreeComponent', path: '/tree-component', component: lazy(() => import('./components/treeLikeStructure/TreeComponent.jsx')), group: 1 },
  { name: 'Storage', path: '/storage', component: lazy(() => import('./components/customHookStorage/storage.jsx')), group: 1 },
  { name: 'ReactPortals', path: '/react-portals', component: lazy(() => import('./components/reactPortals/reactPortals.jsx')), group: 1 },
  { name: 'URL State Persistence', path: '/url-state-persistence', component: lazy(() => import('./components/urlStatePersistence/urlStatePersistence.jsx')), group: 2 },
  { name: 'Custom History Manager', path: '/custom-history-manager', component: lazy(() => import('./components/customHistoryManager/customHistoryManager.jsx')), group: 2 },
  { name: 'Practice', path: '/practiceParent', component: lazy(() => import('./components/practice/practiceParent.jsx')) },
  { name: 'Memoization', path: '/parent', component: lazy(() => import('./components/memoization/parent.jsx')), group: 2}
]

function App() {
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const activeConcept = conceptComponents.find((concept) => concept.path === pathname)

  const makeMenuItems = (concepts) =>
    concepts.map(({ name, path }) => ({
      label: name,
      command: () => navigate(path),
    }))

  const items = [
    {
      label: 'Coding Excersise 1',
      icon: 'pi pi-code',
      items: [[{ label: 'Components', items: makeMenuItems(conceptComponents.filter((concept) => concept.group === 1)) }]],
    },
    {
      label: 'Coding Excersise 2',
      icon: 'pi pi-code',
      items: [[{ label: 'Components', items: makeMenuItems(conceptComponents.filter((concept) => concept.group === 2)) }]],
    },
    {
      label: 'Practice Playground',
      icon: 'pi pi-spin pi-cog',
      command: () => navigate('/practiceParent'),
    },
    {
      label: 'New in React 19',
      icon: 'pi pi-spin pi-cog',
      items: [[]],
    },
  ]

  const appStyles = {
    backgroundColor: theme === 'light' ? '#b87a7aff' : '#1f1919ff',
    color: theme === 'light' ? '#1f1919ff' : '#b87a7aff',
    padding: '9px',
  }

  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
  }

  return (
    <>
      <div style={appStyles}>
        <div style={headerStyle}>
          <button onClick={toggleTheme}>Toggle Theme</button>
          <h3 style={{ margin: 0 }}>🧩 {activeConcept?.name ?? 'Concepts'}</h3>
        </div>

        <div className="card" style={{ marginTop: '10px' }}>
          <MegaMenu model={items} breakpoint="500px" />
        </div>
      </div>

      <div style={{ padding: '10px' }}>
        <Suspense fallback={<p role="status">Loading concept...</p>}>
          <Routes>
            <Route path="/" element={<Navigate to="/holy-grail" replace />} />
            {conceptComponents.map(({ path, component }) => (
              <Route key={path} path={path} element={createElement(component)} />
            ))}
            <Route path="*" element={<Navigate to="/holy-grail" replace />} />
          </Routes>
        </Suspense>
      </div>
    </>
  )
}

export default App
