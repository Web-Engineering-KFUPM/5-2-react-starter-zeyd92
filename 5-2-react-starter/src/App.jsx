import './App.css'
import StudentCard from './components/StudentCard'

function App() {
  return (
    <div className="app">
      <header className="dashboard-header">
        <h1>Student Information Dashboard</h1>
        <p>View and manage student details</p>
      </header>

      <main className="dashboard-main">
        <div className="cards-container">
          {/* TODO: Import and render StudentCard components here */
      <div>
        <h1>Student Info</h1>
        <StudentCard name="Zayad Alghamdi" id="202269960" dept="CS" />
        <StudentCard name="Mohammed Alharbi" id="2024685977" dept="SWE" />
      </div>
}
        </div>
      </main>
    </div>
  )
}

export default App
